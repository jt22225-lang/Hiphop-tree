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

async function handleProxyImage(req, res) {
  const { url } = req.query;
  if (typeof url !== 'string' || !url) return res.status(400).json({ error: 'No url provided' });
  if (!isAllowedUrl(url)) return res.status(403).json({ error: 'Host not allowed' });

  const cached = imageCache.get(url);
  if (cached) {
    stats.cacheHits++;
    return sendImage(req, res, cached);
  }

  const blockedUntil = rateLimitedUntil.get(url);
  if (blockedUntil > Date.now()) {
    stats.negativeHits++;
    return sendBusy(res, blockedUntil - Date.now());
  }
  rateLimitedUntil.delete(url);

  let pending = inFlight.get(url);
  if (pending) {
    stats.coalesced++;
  } else {
    pending = loadImage(url).finally(() => inFlight.delete(url));
    inFlight.set(url, pending);
  }

  try {
    const result = await pending;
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

module.exports = { handleProxyImage, isAllowedUrl, getProxyStats };
