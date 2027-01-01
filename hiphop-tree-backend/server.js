// Updated KRS-One cultural impact section - trigger redeploy
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const graphData = require('./graph.json');
const { getCached, setCached, isStale, getTransient, setTransient } = require('./cache');
const { cacheKeyFor, isGraphId } = require('./lib/cache-key');
const { fetchWikiImage } = require('./lib/image-resolver');
const { handleProxyImage } = require('./lib/image-proxy');
const { warmImages } = require('./lib/image-warmup');
const { hasNoImage, rememberNoImage } = require('./lib/no-image');
const { findCollaborations, GeniusRateLimitError } = require('./lib/genius-results');
const { UpstreamUnavailableError } = require('./lib/upstream');
const { fetchWikidataArtistByQid } = require('./lib/wikidata');
const { fetchWikiBio } = require('./lib/wikipedia');

// 503 for a Wikipedia/Wikidata outage; the client should show "temporarily unavailable" and offer a retry
function sendUnavailable(res, err) {
  res.set('Retry-After', String(err.retryAfterSeconds));
  return res.status(503).json({
    status: 'unavailable',
    error: 'Temporarily unavailable, try again shortly',
    retryAfter: err.retryAfterSeconds,
  });
}
const { dijkstra } = require('./algorithms/dijkstra');

// /api/wiki-image-batch accepts at most this many entries: App.js prefetches in chunks of 50 (CHUNK),
// two requests at a time
const MAX_BATCH_SIZE = 50;

// Lookup routes only serve artists in graph.json: match ?artistId, then the path segment as an id or exact name
function findKnownArtist(nameOrId, artistId) {
  if (artistId) return graphData.artists.find(a => a.id === artistId) || null;
  const key = String(nameOrId).toLowerCase();
  return graphData.artists.find(a => a.id === key || a.name.toLowerCase() === key) || null;
}

// Stored identity only; null means no article or item was chosen on purpose, so nothing is looked up
function wikiTitleFor(artist) {
  const match = artist.metadata?.wikipediaUrl?.match(/\/wiki\/(.+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}
function wikidataIdFor(artist) {
  const qid = artist.metadata?.wikidataId;
  return /^Q\d+$/.test(qid || '') ? qid : null;
}

const notFound = (res, name) => res.status(404).json({ error: `Unknown artist "${name}"` });

const app = express();

// Express 4 ignores rejected promises from async handlers, which would crash Node;
// route them to the error handler below. app.get(setting) with one argument is untouched.
const catchAsync = handler => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
for (const method of ['get', 'post']) {
  const register = app[method].bind(app);
  app[method] = (path, ...handlers) =>
    handlers.length === 0 ? register(path) : register(path, ...handlers.map(catchAsync));
}
const PORT = process.env.PORT || 5001;

// ── Middleware ──────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Health Check ────────────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    artists: graphData.artists.length,
    relationships: graphData.relationships.length,
  });
});

// ── GET /api/graph ──────────────────────────────────────────
// Returns the full graph (all artists + relationships), minus stored bios for artists with a
// Wikipedia link: the sidebar fetches those from /api/wiki-bio and only shows artist.bio when
// metadata.wikipediaUrl is null. Halves the payload; graph.json itself is unchanged.
const graphPayload = JSON.stringify({
  ...graphData,
  artists: graphData.artists.map(a => {
    if (!a.metadata?.wikipediaUrl) return a;
    const { bio, ...rest } = a;
    return rest;
  }),
});
app.get('/api/graph', (req, res) => {
  res.type('application/json').send(graphPayload);
});

// ── GET /api/search?q=<query> ───────────────────────────────
// Search artists by name
app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  if (!q) return res.json([]);

  const results = graphData.artists.filter(a =>
    a.name.toLowerCase().includes(q) ||
    a.id.toLowerCase().includes(q)
  );
  res.json(results);
});

// ── GET /api/verify/genius?artist1=X&artist2=Y ──────────────
// Songs on Genius credited to both artists (see lib/genius-results.js)
app.get('/api/verify/genius', async (req, res) => {
  const { artist1, artist2 } = req.query;
  if (!artist1 || !artist2) {
    return res.status(400).json({ error: 'Provide artist1 and artist2 query params' });
  }

  const apiKey = process.env.GENIUS_API_KEY;
  if (!apiKey || apiKey === 'your_genius_access_token_here') {
    return res.status(503).json({ error: 'GENIUS_API_KEY not set' });
  }

  // Only graph artists (by id or stored name). Genius is searched with each artist's Genius name:
  // metadata.geniusName when Genius credits them under another name (DJ Dahi is "Dahi" there), else the stored name
  const a1 = findKnownArtist(artist1);
  if (!a1) return notFound(res, artist1);
  const a2 = findKnownArtist(artist2);
  if (!a2) return notFound(res, artist2);

  const geniusName = a => a.metadata?.geniusName || a.name;
  const query = `${geniusName(a1)} ${geniusName(a2)}`;
  try {
    const result = await findCollaborations(apiKey, geniusName(a1), geniusName(a2));
    res.json({ query, ...result });
  } catch (err) {
    if (err instanceof GeniusRateLimitError) {
      console.warn(`[GENIUS] rate limited after retries; Retry-After ${err.retryAfterSeconds}s`);
      res.set('Retry-After', String(err.retryAfterSeconds));
      return res.status(503).json({ error: 'Genius is rate-limiting requests; try again shortly', retryAfter: err.retryAfterSeconds });
    }
    // Status and Genius's own message only; never the request headers, which carry the token
    const status = err.response?.status;
    const body = err.response?.data;
    const detail = body?.meta?.message || body?.error_description || body?.error || err.message;
    console.error(`[GENIUS] verify failed: status ${status ?? 'none'}: ${detail}`);
    res.status(502).json({ error: 'Failed to reach Genius API', upstreamStatus: status ?? null });
  }
});

// ── POST /api/wiki-image-batch ──────────────────────────────
// Accepts { artists: [{ id?, name }] }, at most MAX_BATCH_SIZE entries (the frontend sends chunks of 50).
// Returns { results: { [id]: imageUrl }, count, fromCache, fetched, unknown, errors }.
// Graph artists are cached in memory and Supabase under their graph id, with their stored name and
// identity, so request input never reaches a row. Names outside graph.json are looked up the same way
// (the resolver never guesses, so they get no image) and cached in memory only: 1 hour, capped.
app.post('/api/wiki-image-batch', async (req, res) => {
  const artists = req.body?.artists;
  if (!Array.isArray(artists)) return res.status(400).json({ error: 'Expected { artists: [...] }' });
  if (artists.length > MAX_BATCH_SIZE) return res.status(400).json({ error: `At most ${MAX_BATCH_SIZE} artists per request` });

  // Resolve each entry once; duplicates in one request collapse to one lookup
  const entries = new Map(); // cache key → { ids: [response keys], artist | null, name }
  for (const entry of artists) {
    if (!entry || typeof entry.name !== 'string' || !entry.name.trim()) continue;
    const key = cacheKeyFor(entry.name, entry.id);
    const artist = isGraphId(key) ? graphData.artists.find(a => a.id === key) : null;
    const responseId = typeof entry.id === 'string' && entry.id ? entry.id : key;
    const existing = entries.get(key);
    if (existing) { if (!existing.ids.includes(responseId)) existing.ids.push(responseId); continue; }
    entries.set(key, { ids: [responseId], artist, name: artist ? artist.name : entry.name.trim() });
  }

  const results = {};
  const errors = [];
  const uncached = [];
  let fromCache = 0;
  const unknown = [...entries.values()].filter(e => !e.artist).length;

  // 1. Cache: graph artists from memory/Supabase, unknown names from the transient memory layer only
  await Promise.all([...entries].map(async ([key, entry]) => {
    const cached = entry.artist ? await getCached(key, 'image_url') : getTransient(key, 'image_url');
    if (cached?.image_url) {
      entry.ids.forEach(id => { results[id] = cached.image_url; });
      fromCache++;
    } else if (!(entry.artist && hasNoImage(key))) {
      uncached.push([key, entry]);
    }
  }));

  // 2. Fetch the rest; Wikipedia and Wikidata answer 429 above low concurrency
  const CONCURRENCY = 2;
  for (let i = 0; i < uncached.length; i += CONCURRENCY) {
    await Promise.all(uncached.slice(i, i + CONCURRENCY).map(async ([key, entry]) => {
      try {
        const img = await fetchWikiImage(entry.artist
          ? { name: entry.artist.name, wikipediaUrl: entry.artist.metadata?.wikipediaUrl || null, wikidataId: entry.artist.metadata?.wikidataId || null }
          : { name: entry.name, wikipediaUrl: null, wikidataId: null });
        if (!img) { if (entry.artist) rememberNoImage(key); return; }
        entry.ids.forEach(id => { results[id] = img; });
        if (entry.artist) setCached(key, entry.artist.name, { image_url: img }); // memory now, Supabase in background
        else setTransient(key, entry.name, { image_url: img });
      } catch (e) {
        console.warn(`[BATCH] Upstream error for "${entry.name}":`, e.message);
        errors.push(...entry.ids);
      }
    }));
  }

  const resolveCount = Object.keys(results).length;
  console.log(`[BATCH] Resolved ${resolveCount}/${artists.length} images (${fromCache} from cache, ${uncached.length} fetched, ${unknown} not in graph, ${errors.length} upstream errors)`);
  res.json({ results, count: resolveCount, fromCache, fetched: uncached.length, unknown, errors });
});

// ── GET /api/wikidata/artist/:name ──────────────────────────
// Returns family ties, influences, collective memberships, hometown for a graph artist
// (:name is an artist id or exact name; ?artistId wins). Unknown artists get 404; no stored ID gets an empty result.
app.get('/api/wikidata/artist/:name', async (req, res) => {
  const artist = findKnownArtist(req.params.name, req.query.artistId);
  if (!artist) return notFound(res, req.query.artistId || req.params.name);

  const name    = artist.name;
  const nameKey = cacheKeyFor(artist.name, artist.id); // graph id
  const qid     = wikidataIdFor(artist);

  if (!qid) {
    console.log(`[WD] No stored Wikidata ID for ${artist.id} — returning empty`);
    return res.json({
      name, qid: '', wikidataUrl: '', source: 'none',
      relative: [], child: [], father: [], mother: [], spouse: [],
      influenced_by: [], member_of: [], hometown: [], record_label: [], genre: [],
    });
  }

  const wikidataUrl = `https://www.wikidata.org/wiki/${qid}`;

  // 1. Cache (memory, then Supabase). Only successful answers are ever stored, including "no claims".
  const cached = await getCached(nameKey, 'wikidata');
  if (cached?.wikidata) {
    if (isStale(cached)) {
      setImmediate(async () => {
        try {
          const result = await fetchWikidataArtistByQid(qid);
          await setCached(nameKey, name, { wikidata: result.grouped, wikidata_id: result.qid });
        } catch (e) { console.warn('[WD] Background refresh failed (cache kept):', e.message); }
      });
    }
    return res.json({ name, qid, wikidataUrl, source: 'cache', cacheLayer: cached.layer, ...cached.wikidata });
  }

  // 2. Live fetch. An outage (after retries) is a 503, never an empty answer, and is not cached.
  try {
    const result = await fetchWikidataArtistByQid(qid);
    console.log(`[WD] ✅ Fresh fetch "${name}" (${qid}):`, Object.keys(result.grouped).join(', ') || 'no claims');
    setCached(nameKey, name, { wikidata: result.grouped, wikidata_id: result.qid }); // memory now, Supabase in background
    res.json({ name, qid, wikidataUrl, source: 'fresh', ...result.grouped });
  } catch (err) {
    if (err instanceof UpstreamUnavailableError) {
      console.warn(`[WD] Unavailable for "${name}" (${qid}): ${err.message}`);
      return sendUnavailable(res, err);
    }
    throw err; // unexpected → 500 JSON from the error handler
  }
});

// ── GET /api/proxy-image?url=<encoded> ─────────────────────
// Proxies allowlisted Wikimedia images so the graph canvas can draw them (see lib/image-proxy.js)
app.get('/api/proxy-image', handleProxyImage);

// ── GET /api/wiki-bio/:name ─────────────────────────────────
// Wikipedia intro extract for a graph artist's stored article
// (:name is an artist id or exact name; ?artistId wins). Unknown artists get 404; no stored URL gets about: null.
// A genuinely missing bio is cached as bio "" and answered 200 about: null; an outage answers the stored bio
// (source "stored"), or 503 when there is none, and is never cached.
app.get('/api/wiki-bio/:name', async (req, res) => {
  const artist = findKnownArtist(req.params.name, req.query.artistId);
  if (!artist) return notFound(res, req.query.artistId || req.params.name);

  const name      = artist.name;
  const nameKey   = cacheKeyFor(artist.name, artist.id); // graph id
  const pageTitle = wikiTitleFor(artist);
  const wikiUrl   = pageTitle ? artist.metadata.wikipediaUrl : null;

  if (!pageTitle) {
    return res.json({ name, about: null, wikiUrl: null, source: 'none' });
  }

  // 1. Cache (memory, then Supabase). bio "" means Wikipedia confirmed there is no intro.
  const cached = await getCached(nameKey, 'bio');
  if (typeof cached?.bio === 'string') {
    if (isStale(cached)) {
      setImmediate(async () => {
        try {
          const bio = await fetchWikiBio(pageTitle);
          await setCached(nameKey, name, { bio: bio || '' });
        } catch (e) { console.warn('[WIKI-BIO] Background refresh failed (cache kept):', e.message); }
      });
    }
    return res.json({ name, about: cached.bio || null, wikiUrl, source: 'cache', cacheLayer: cached.layer });
  }

  // 2. Live fetch
  try {
    const bio = await fetchWikiBio(pageTitle);
    setCached(nameKey, name, { bio: bio || '' }); // memory now, Supabase in background
    if (!bio) console.log(`[WIKI-BIO] No intro on Wikipedia for "${pageTitle}" (${artist.id})`);
    res.json({ name, about: bio, wikiUrl, source: bio ? 'fresh' : 'empty' });
  } catch (err) {
    if (err instanceof UpstreamUnavailableError) {
      console.warn(`[WIKI-BIO] Unavailable for "${pageTitle}": ${err.message}`);
      // Wikipedia rate-limited or down: answer with the bio stored in graph.json (never cached, so
      // the next request tries Wikipedia again). Only artists with no stored bio get the 503.
      if (artist.bio) return res.json({ name, about: artist.bio, wikiUrl, source: 'stored' });
      return sendUnavailable(res, err);
    }
    throw err; // unexpected → 500 JSON from the error handler
  }
});

// ── GET /api/dijkstra?from=X&to=Y&weighted=false ──────────────
// Find shortest path using Dijkstra's algorithm
// - unweighted (default): pure hop count
// - weighted: uses relationship strength (0-1) as inverse weights
app.get('/api/dijkstra', (req, res) => {
  const { from, to, weighted, maxYear } = req.query;
  if (!from || !to) {
    return res.status(400).json({ error: 'Provide from and to query params' });
  }

  const useWeights = weighted === 'true';
  const year = maxYear ? parseInt(maxYear, 10) : null;
  const result = dijkstra(graphData, from, to, useWeights, year);

  if (result.error) {
    return res.status(404).json({ error: result.error });
  }

  res.json(result);
});

// Unknown /api paths get JSON like every other API error instead of Express's HTML page
app.use('/api', (req, res) => {
  res.status(404).json({ error: `No route for ${req.method} /api${req.path}` });
});

// ── Start Server ────────────────────────────────────────────
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON body' });
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Request body too large' });
  console.error(`[ERROR] ${req.method} ${req.path}:`, err.message);
  return res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🎤 HipHopTree backend running on http://localhost:${PORT}`);
  console.log(`   Health:  http://localhost:${PORT}/health`);
  console.log(`   Graph:   http://localhost:${PORT}/api/graph`);
  console.log(`   Search:  http://localhost:${PORT}/api/search?q=kendrick\n`);
  // On Render only (it sets RENDER), or with WARM_IMAGES=true: nodemon restarts shouldn't refetch 400 photos
  if (process.env.RENDER || process.env.WARM_IMAGES === 'true') {
    warmImages().catch(err => console.warn('[WARMUP] stopped:', err.message));
  }
});
