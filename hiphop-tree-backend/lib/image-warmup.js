// Loads every cached artist photo into the image proxy's memory after a start, so no visitor waits for
// them (the memory is empty after each restart or deploy). Best-connected artists first, as the site asks
// for them. Two at a time: the proxy has three upstream slots, so a visitor's request always gets one.
//
// A photo Wikimedia has deleted (404) is looked up again from the artist's stored article or Wikidata item,
// never by name, and the cached link is replaced. Artists without a cached photo are looked up afterwards,
// slowly (Wikipedia answers 429 above low concurrency), and "no photo" is remembered (lib/no-image.js).
const graphData = require('../graph.json');
const { getCached, setCached } = require('../cache');
const { cacheKeyFor } = require('./cache-key');
const { fetchWikiImage } = require('./image-resolver');
const { getSizedImage, isAllowedUrl } = require('./image-proxy');
const { hasNoImage, rememberNoImage } = require('./no-image');

const CONCURRENCY = 2;
const LOOKUP_GAP_MS = 500;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const identity = artist => ({
  name: artist.name,
  wikipediaUrl: artist.metadata?.wikipediaUrl || null,
  wikidataId: artist.metadata?.wikidataId || null,
});

async function warmArtist(artist, counts) {
  const key = cacheKeyFor(artist.name, artist.id);
  const url = (await getCached(key, 'image_url'))?.image_url;
  if (!url || !isAllowedUrl(url)) { counts.noPhoto.push(artist); return true; }

  const result = await getSizedImage(url);
  if (result.entry) { counts.loaded++; return true; }
  if (result.failStatus !== 404) return false; // rate limited or an outage: worth one more try later

  const fresh = await fetchWikiImage(identity(artist));
  if (fresh && fresh !== url && isAllowedUrl(fresh) && (await getSizedImage(fresh)).entry) {
    await setCached(key, artist.name, { image_url: fresh });
    counts.replaced.push(artist.id);
  } else {
    counts.gone.push(artist.id);
  }
  return true;
}

async function runPass(artists, counts) {
  const queue = [...artists];
  const retry = [];
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length) {
      const artist = queue.shift();
      const done = await warmArtist(artist, counts).catch(() => false);
      if (!done) retry.push(artist);
    }
  }));
  return retry;
}

async function warmImages({ retryAfterMs = 60_000 } = {}) {
  const started = Date.now();
  const degree = {};
  graphData.relationships.forEach(r => { for (const id of [r.source, r.target]) degree[id] = (degree[id] || 0) + 1; });
  const artists = [...graphData.artists].sort((a, b) => (degree[b.id] || 0) - (degree[a.id] || 0));

  const counts = { loaded: 0, noPhoto: [], replaced: [], gone: [] };
  let failed = await runPass(artists, counts);
  if (failed.length) {
    await sleep(retryAfterMs);
    failed = await runPass(failed, counts);
  }
  console.log(`[WARMUP] ${counts.loaded} photos loaded in ${Math.round((Date.now() - started) / 1000)} s`
    + ` (${counts.noPhoto.length} artists without one, replaced: ${counts.replaced.join(', ') || 'none'},`
    + ` gone: ${counts.gone.join(', ') || 'none'}, failed: ${failed.length})`);

  let found = 0, none = 0, unanswered = 0;
  for (const artist of counts.noPhoto) {
    const key = cacheKeyFor(artist.name, artist.id);
    if (hasNoImage(key)) { none++; continue; }   // a visitor's request just asked
    try {
      const url = await fetchWikiImage(identity(artist));
      if (url) { await setCached(key, artist.name, { image_url: url }); await getSizedImage(url); found++; }
      else { rememberNoImage(key); none++; }
    } catch { unanswered++; }
    await sleep(LOOKUP_GAP_MS);
  }
  console.log(`[WARMUP] artists without a photo checked: ${none} have none, ${found} new, ${unanswered} unanswered`);
  return { ...counts, failed: failed.map(a => a.id) };
}

module.exports = { warmImages };
