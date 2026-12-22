// MusicBrainz lookups for agents/researcher.js (new; the backend had no MusicBrainz code before).
// MusicBrainz asks for a descriptive User-Agent and at most one request per second:
// https://musicbrainz.org/doc/MusicBrainz_API/Rate_Limiting
const axios = require('axios');
const { withRetry } = require('./upstream');

const MB = 'https://musicbrainz.org/ws/2';
const HEADERS = { 'User-Agent': 'HipHopTree/1.0 ( https://hiphoptree.com )', Accept: 'application/json' };
let last = 0;

async function mbGet(path, params) {
  return withRetry('MB', async () => {
    const wait = 1100 - (Date.now() - last);
    if (wait > 0) await new Promise(r => setTimeout(r, wait));
    last = Date.now();
    const res = await axios.get(`${MB}${path}`, { params: { fmt: 'json', ...params }, headers: HEADERS, timeout: 12000 });
    return res.data;
  });
}

// Candidate artists for a name, then the artist-to-artist relationships of the best match
// (member of band, collaboration, etc.) with the other artist's name, MBID and years.
async function searchMusicBrainz(name, limit = 5) {
  const found = await mbGet('/artist', { query: `artist:"${name.replace(/"/g, '')}"`, limit });
  const candidates = (found.artists || []).map(a => ({
    mbid: a.id,
    name: a.name,
    type: a.type || null,                 // Person, Group, ...
    country: a.country || null,           // ISO code, e.g. US
    area: a.area?.name || null,
    beginArea: a['begin-area']?.name || null,
    begin: a['life-span']?.begin || null,
    disambiguation: a.disambiguation || null,
    score: a.score,
    url: `https://musicbrainz.org/artist/${a.id}`,
  }));
  if (!candidates.length) return { candidates, relations: [] };

  const best = candidates[0];
  const detail = await mbGet(`/artist/${best.mbid}`, { inc: 'artist-rels' });
  const relations = (detail.relations || [])
    .filter(r => r['target-type'] === 'artist' && r.artist)
    .map(r => ({
      type: r.type,                        // "member of band", "collaboration", "is person", ...
      direction: r.direction,              // forward: best → other; backward: other → best
      other: r.artist.name,
      otherMbid: r.artist.id,
      begin: r.begin || null,
      end: r.end || null,
      url: `https://musicbrainz.org/artist/${r.artist.id}`,
    }));
  return { best: best.mbid, candidates, relations };
}

module.exports = { searchMusicBrainz };
