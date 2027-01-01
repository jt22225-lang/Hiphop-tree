const crypto = require('crypto');
const axios = require('axios');

const UA = 'HipHopTree/1.0 (https://hiphoptree.com) Node.js image proxy';
const ALLOWED_HOSTS = new Set(['thumb.wikimedia.org', 'upload.wikimedia.org', 'commons.wikimedia.org']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

const MAX_CONCURRENT_UPSTREAM = 3;
const RETRYABLE_STATUSES = new Set([429, 503]);
const MAX_RETRIES = 2;
const MAX_RETRY_AFTER_MS = 10_000;
const NEGATIVE_CACHE_MS = 60_000;
const CACHE_MAX_BYTES = 100 * 1024 * 1024;
const BROWSER_MAX_AGE_S = 7 * 24 * 60 * 60;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

class ProxyError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const stats = { upstream: {}, peakUpstream: 0, cacheHits: 0, negativeHits: 0, coalesced: 0 };

// Byte-capped LRU: a Map iterates in insertion order, so the first key is least recently used.
class ByteLru {
  constructor(maxBytes) {
    this.maxBytes = maxBytes;
    this.bytes = 0;
    this.map = new Map();
  }
  get(key) {
    const entry = this.map.get(key);
    if (!entry) return undefined;
    this.map.delete(key);
    this.map.set(key, entry);
    return entry;
  }
  set(key, entry) {
    if (entry.buf.length > this.maxBytes) return;
    const existing = this.map.get(key);
    if (existing) {
      this.bytes -= existing.buf.length;
      this.map.delete(key);
    }
    this.map.set(key, entry);
    this.bytes += entry.buf.length;
    while (this.bytes > this.maxBytes) {
      const [oldestKey, oldest] = this.map.entries().next().value;
      this.map.delete(oldestKey);
      this.bytes -= oldest.buf.length;
    }
  }
}

const imageCache = new ByteLru(CACHE_MAX_BYTES);
const rateLimitedUntil = new Map();
const inFlight = new Map();

// Upstream slots: a finished request hands its slot straight to the next waiter.
let activeUpstream = 0;
const slotWaiters = [];

async function withUpstreamSlot(fn) {
  if (activeUpstream < MAX_CONCURRENT_UPSTREAM) {
    activeUpstream++;
  } else {
    await new Promise(resolve => slotWaiters.push(resolve));
  }
  stats.peakUpstream = Math.max(stats.peakUpstream, activeUpstream);
  try {
    return await fn();
  } finally {
    const next = slotWaiters.shift();
    if (next) next();
    else activeUpstream--;
  }
}

function isAllowedUrl(raw) {
  let url;
  try { url = new URL(raw); } catch { return false; }
  return url.protocol === 'https:'
    && ALLOWED_HOSTS.has(url.hostname)
    && (url.port === '' || url.port === '443')
    && !url.username && !url.password;
}

// ── Thumbnail width ─────────────────────────────────────────
// The largest regular display of an artist image is the 64 CSS px sidebar avatar (graph nodes are
// 3–14 CSS px at the fitted view), so 2× is 128 px. Wikimedia only renders its standard widths
// (120 works, 128 returns 400), so every image is fetched at 120 px: 330px thumbnails are re-sized
// and full-size originals become thumbnails. No re-encoding happens here.
const THUMB_WIDTH = 120;
const THUMB_PATH = /^(\/wikipedia\/[^/]+\/thumb\/[0-9a-f]\/[0-9a-f]{2}\/[^/]+)\/(\d+)px-([^/]+)$/;
const ORIGINAL_PATH = /^(\/wikipedia\/[^/]+)\/([0-9a-f])\/([0-9a-f]{2})\/([^/]+)$/;
const sizedFailed = new Set(); // sized URLs Wikimedia refused (e.g. original narrower than 120 px)

function sizedThumbnailUrl(raw) {
  const url = new URL(raw);
  if (url.hostname === 'commons.wikimedia.org' && url.searchParams.has('width')) {
    if (Number(url.searchParams.get('width')) <= THUMB_WIDTH) return raw;
    url.searchParams.set('width', String(THUMB_WIDTH));
    return url.toString();
  }
  if (url.hostname !== 'upload.wikimedia.org' && url.hostname !== 'thumb.wikimedia.org') return raw;
  const thumb = url.pathname.match(THUMB_PATH);
  if (thumb) {
    if (Number(thumb[2]) <= THUMB_WIDTH) return raw;
    return `https://${url.hostname}${thumb[1]}/${THUMB_WIDTH}px-${thumb[3]}`;
  }
  const original = url.pathname.match(ORIGINAL_PATH);
  if (original) {
    const [, base, a, ab, file] = original;
    // Wikimedia renders SVG thumbnails as PNG and TIFF thumbnails as JPEG
    const suffix = /\.svg$/i.test(file) ? '.png' : /\.tiff?$/i.test(file) ? '.jpg' : '';
    return `https://${url.hostname}${base}/thumb/${a}/${ab}/${file}/${THUMB_WIDTH}px-${file}${suffix}`;
  }
  return raw;
}

function retryAfterMs(header, attempt) {
  const seconds = Number(header);
  let ms;
  if (header && Number.isFinite(seconds)) ms = seconds * 1000;
  else if (header && !Number.isNaN(Date.parse(header))) ms = Date.parse(header) - Date.now();
  else ms = 1000 * 2 ** attempt;
  return Math.min(Math.max(ms, 0), MAX_RETRY_AFTER_MS);
}

// Follows redirects by hand so every hop is checked against the allowlist.
async function fetchUpstream(url) {
  let current = url;
  for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
    if (!isAllowedUrl(current)) throw new ProxyError(403, 'Redirected to a host that is not allowed');
    let res;
    try {
      res = await axios.get(current, {
        responseType: 'arraybuffer',
        maxRedirects: 0,
        maxContentLength: MAX_IMAGE_BYTES,
        timeout: 8000,
        headers: { 'User-Agent': UA, 'Accept': 'image/*' },
        validateStatus: () => true,
      });
    } catch (err) {
      if (/maxContentLength/i.test(err.message)) throw new ProxyError(502, 'Upstream image is too large');
      if (err.code === 'ECONNABORTED') throw new ProxyError(504, 'Upstream timed out');
      throw new ProxyError(502, 'Upstream request failed');
    }
    stats.upstream[res.status] = (stats.upstream[res.status] || 0) + 1;
    if (REDIRECT_STATUSES.has(res.status) && res.headers.location) {
      current = new URL(res.headers.location, current).toString();
      continue;
    }
    return res;
  }
  throw new ProxyError(502, 'Too many redirects');
}

// Holds its slot while waiting out Retry-After, so a rate-limited host sees less traffic, not more.
async function fetchWithRetry(url) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetchUpstream(url);
    if (!RETRYABLE_STATUSES.has(res.status)) return res;
    const waitMs = retryAfterMs(res.headers['retry-after'], attempt);
    if (attempt >= MAX_RETRIES) return { status: res.status, gaveUp: true, waitMs };
    await sleep(waitMs);
  }
}

async function loadImage(url) {
  const upstream = await withUpstreamSlot(() => fetchWithRetry(url));
  if (upstream.gaveUp) {
    if (upstream.status === 429) rateLimitedUntil.set(url, Date.now() + NEGATIVE_CACHE_MS);
    return { busyMs: upstream.status === 429 ? NEGATIVE_CACHE_MS : upstream.waitMs, status: upstream.status };
  }
  if (upstream.status !== 200) return { failStatus: upstream.status };
  const contentType = String(upstream.headers['content-type'] || '');
  if (!contentType.startsWith('image/')) throw new ProxyError(502, 'Upstream did not return an image');
  const buf = Buffer.from(upstream.data);
  const etag = upstream.headers.etag || `"${crypto.createHash('sha1').update(buf).digest('hex')}"`;
  const entry = { buf, contentType, etag };
  imageCache.set(url, entry);
  return { entry };
}

function sendImage(req, res, entry) {
  res.set('Content-Type', entry.contentType);
  res.set('Cache-Control', `public, max-age=${BROWSER_MAX_AGE_S}`);
  res.set('Access-Control-Allow-Origin', '*');
  res.set('ETag', entry.etag);
  if (req.headers['if-none-match'] === entry.etag) return res.status(304).end();
  return res.send(entry.buf);
}

function sendBusy(res, waitMs) {
  res.set('Retry-After', String(Math.max(1, Math.ceil(waitMs / 1000))));
  res.set('Cache-Control', 'no-store');
  return res.status(503).json({ error: 'Image host is rate limiting; retry later' });
}

// Cache hit, negative-cache hit or a (coalesced) upstream load for one upstream URL
async function getImage(url) {
  const cached = imageCache.get(url);
  if (cached) { stats.cacheHits++; return { entry: cached }; }

  const blockedUntil = rateLimitedUntil.get(url);
  if (blockedUntil > Date.now()) { stats.negativeHits++; return { busyMs: blockedUntil - Date.now(), status: 429 }; }
  rateLimitedUntil.delete(url);

  let pending = inFlight.get(url);
  if (pending) {
    stats.coalesced++;
  } else {
    pending = loadImage(url).finally(() => inFlight.delete(url));
    inFlight.set(url, pending);
  }
  return pending;
}

// The 120 px thumbnail; if Wikimedia refuses that size, the URL as given
async function getSizedImage(url) {
  const sized = sizedThumbnailUrl(url);
  const useSized = sized !== url && !sizedFailed.has(sized);
  const result = await getImage(useSized ? sized : url);
  if (!(useSized && result.failStatus >= 400 && result.failStatus < 500)) return result;
  if (sizedFailed.size >= 5000) sizedFailed.clear();
  sizedFailed.add(sized);
  return getImage(url);
}

async function handleProxyImage(req, res) {
  const { url } = req.query;
  if (typeof url !== 'string' || !url) return res.status(400).json({ error: 'No url provided' });
  if (!isAllowedUrl(url)) return res.status(403).json({ error: 'Host not allowed' });

  try {
    const result = await getSizedImage(url);
    if (result.entry) return sendImage(req, res, result.entry);
    if (result.busyMs !== undefined) {
      console.warn(`[PROXY-IMAGE] Upstream ${result.status} after retries for ${url}`);
      return sendBusy(res, result.busyMs);
    }
    console.error(`[PROXY-IMAGE] Upstream ${result.failStatus} for ${url}`);
    return res.status(result.failStatus === 404 ? 404 : 502).json({ error: `Upstream returned ${result.failStatus}` });
  } catch (err) {
    const status = err instanceof ProxyError ? err.status : 502;
    console.error(`[PROXY-IMAGE] ${status} for ${url}: ${err.message}`);
    return res.status(status).json({ error: err instanceof ProxyError ? err.message : 'Failed to fetch image' });
  }
}

function getProxyStats() {
  return { ...stats, upstream: { ...stats.upstream }, cachedBytes: imageCache.bytes, cachedImages: imageCache.map.size };
}

module.exports = { handleProxyImage, getSizedImage, isAllowedUrl, getProxyStats, sizedThumbnailUrl, THUMB_WIDTH };
