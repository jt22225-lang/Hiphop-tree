// One artist_cache key per artist: the graph.json id.
// Every route and script that reads or writes the cache goes through cacheKeyFor, so image, bio and
// Wikidata fields for an artist land in the same row instead of "j-cole" and "j. cole".
const graphData = require('../graph.json');

// "J. Cole" → "j. cole", "  Kendrick   Lamar " → "kendrick lamar"
function normaliseName(name) {
  return String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

const idsByName = new Map();
const nameCollisions = [];
for (const artist of graphData.artists) {
  const key = normaliseName(artist.name);
  if (idsByName.has(key)) nameCollisions.push({ name: artist.name, ids: [idsByName.get(key), artist.id] });
  else idsByName.set(key, artist.id);
}
const graphIds = new Set(graphData.artists.map(a => a.id));

/**
 * Cache key for an artist: resolve the name through graph.json, then try the id (or the value itself
 * as an id), and only fall back to the normalised name for artists that are not in the graph.
 */
function cacheKeyFor(name, id) {
  const byName = idsByName.get(normaliseName(name));
  if (byName) return byName;
  if (id && graphIds.has(id)) return id;
  if (graphIds.has(String(name))) return String(name);
  return normaliseName(name);
}

const isGraphId = key => graphIds.has(key);

module.exports = { cacheKeyFor, normaliseName, isGraphId, nameCollisions };
