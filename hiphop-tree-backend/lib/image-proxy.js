const crypto = require('crypto');
const axios = require('axios');

const UA = 'HipHopTree/1.0 (https://hiphoptree.com) Node.js image proxy';
const ALLOWED_HOSTS = new Set(['thumb.wikimedia.org', 'upload.wikimedia.org', 'commons.wikimedia.org']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const MAX_REDIRECTS = 5;
const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

class ProxyError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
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
    if (REDIRECT_STATUSES.has(res.status) && res.headers.location) {
      current = new URL(res.headers.location, current).toString();
      continue;
    }
    return res;
  }
  throw new ProxyError(502, 'Too many redirects');
}

function sendImage(req, res, entry) {
  res.set('Content-Type', entry.contentType);
  res.set('Cache-Control', 'public, max-age=86400');
  res.set('Access-Control-Allow-Origin', '*');
  res.set('ETag', entry.etag);
  if (req.headers['if-none-match'] === entry.etag) return res.status(304).end();
  return res.send(entry.buf);
}

async function handleProxyImage(req, res) {
  const { url } = req.query;
  if (typeof url !== 'string' || !url) return res.status(400).json({ error: 'No url provided' });
  if (!isAllowedUrl(url)) return res.status(403).json({ error: 'Host not allowed' });

  try {
    const upstream = await fetchUpstream(url);
    if (upstream.status !== 200) {
      console.error(`[PROXY-IMAGE] Upstream ${upstream.status} for ${url}`);
      return res.status(upstream.status === 404 ? 404 : 502).json({ error: `Upstream returned ${upstream.status}` });
    }
    const contentType = String(upstream.headers['content-type'] || '');
    if (!contentType.startsWith('image/')) return res.status(502).json({ error: 'Upstream did not return an image' });
    const buf = Buffer.from(upstream.data);
    const etag = upstream.headers.etag || `"${crypto.createHash('sha1').update(buf).digest('hex')}"`;
    return sendImage(req, res, { buf, contentType, etag });
  } catch (err) {
    const status = err instanceof ProxyError ? err.status : 502;
    console.error(`[PROXY-IMAGE] ${status} for ${url}: ${err.message}`);
    return res.status(status).json({ error: err instanceof ProxyError ? err.message : 'Failed to fetch image' });
  }
}

module.exports = { handleProxyImage, isAllowedUrl };
