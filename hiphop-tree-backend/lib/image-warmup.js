// Loads every cached artist photo into the image proxy's memory after a start, so no visitor waits for
// them (the memory is empty after each restart or deploy). Best-connected artists first, as the site asks
// for them. Two at a time: the proxy has three upstream slots, so a visitor's request always gets one.
//
// A photo Wikimedia has deleted (404) is looked up again from the artist's stored article or Wikidata item,
// never by name, and the cached link is replaced. Artists without a cached photo are left to the batch route.
const graphData = require('../graph.json');
const { getCached, setCached } = require('../cache');
const { cacheKeyFor } = require('./cache-key');
const { fetchWikiImage } = require('./image-resolver');
const { getSizedImage, isAllowedUrl } = require('./image-proxy');

const CONCURRENCY = 2;

async function warmArtist(artist, counts) {
  const key = cacheKeyFor(artist.name, artist.id);
  const url = (await getCached(key, 'image_url'))?.image_url;
  if (!url || !isAllowedUrl(url)) { counts.noPhoto++; return true; }

  const result = await getSizedImage(url);
  if (result.entry) { counts.loaded++; return true; }
  if (result.failStatus !== 404) return false; // rate limited or an outage: worth one more try later

  const fresh = await fetchWikiImage({
    name: artist.name,
    wikipediaUrl: artist.metadata?.wikipediaUrl || null,
    wikidataId: artist.metadata?.wikidataId || null,
  });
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

  const counts = { loaded: 0, noPhoto: 0, replaced: [], gone: [] };
  let failed = await runPass(artists, counts);
  if (failed.length) {
    await new Promise(resolve => setTimeout(resolve, retryAfterMs));
    failed = await runPass(failed, counts);
  }
  console.log(`[WARMUP] ${counts.loaded} photos loaded in ${Math.round((Date.now() - started) / 1000)} s`
    + ` (${counts.noPhoto} artists without one, replaced: ${counts.replaced.join(', ') || 'none'},`
    + ` gone: ${counts.gone.join(', ') || 'none'}, failed: ${failed.length})`);
  return { ...counts, failed: failed.map(a => a.id) };
}

module.exports = { warmImages };
