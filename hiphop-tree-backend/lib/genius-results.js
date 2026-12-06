// Finds songs on Genius credited to both artists of a pair.
// Looks up both artists' Genius IDs, pages through one catalog by popularity and keeps songs crediting
// both as primary or featured artists, then tries the other catalog. Translation pages are dropped.
// Every request is capped at MAX_CALLS Genius calls (retries included); answers are cached in memory.
const axios = require('axios');

const GENIUS_API = 'https://api.genius.com';
const MAX_RESULTS = 5;
const SONGS_PER_PAGE = 50;
const MAX_PAGES = 4; // top 200 songs per artist
const MAX_CALLS = 10; // 2 artist lookups + 4 pages for each catalog
const MAX_RETRIES = 2;
const MAX_RETRY_WAIT_MS = 10000;
const CACHE_MAX_BYTES = 10 * 1024 * 1024;
const FOUND_TTL_MS = 24 * 60 * 60 * 1000;
// "Not found" and "no collaboration" answers can change as Genius adds pages, so they expire sooner
const EMPTY_TTL_MS = 60 * 60 * 1000;
const TRANSLATION_WORDS = /translation|traduc|romaniz/i;

class GeniusRateLimitError extends Error {
  constructor(retryAfterSeconds) {
    super('Genius rate limit');
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

// Least-recently-used cache bounded by the approximate size of the stored JSON; each entry has its own TTL
class JsonLru {
  constructor(maxBytes) {
    this.maxBytes = maxBytes;
    this.bytes = 0;
    this.map = new Map();
  }
  get(key) {
    const entry = this.map.get(key);
    if (!entry) return null;
    this.map.delete(key);
    if (Date.now() > entry.expiresAt) {
      this.bytes -= entry.size;
      return null;
    }
    this.map.set(key, entry);
    return entry.value;
  }
  set(key, value, ttlMs) {
    const size = Buffer.byteLength(JSON.stringify(value)) + key.length;
    if (size > this.maxBytes) return;
    const existing = this.map.get(key);
    if (existing) { this.bytes -= existing.size; this.map.delete(key); }
    this.map.set(key, { value, size, expiresAt: Date.now() + ttlMs });
    this.bytes += size;
    while (this.bytes > this.maxBytes) {
      const [oldestKey, oldest] = this.map.entries().next().value;
      this.map.delete(oldestKey);
      this.bytes -= oldest.size;
    }
  }
}

const cache = new JsonLru(CACHE_MAX_BYTES);

// "Dr. Dre" → "drdre", "Beyoncé" → "beyonce", "Lil' Wayne" → "lilwayne"
function normalizeName(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function isTranslationPage(song) {
  return (song.primary_artist?.name || '').startsWith('Genius')
    || TRANSLATION_WORDS.test(song.full_title || '')
    || TRANSLATION_WORDS.test(song.url || '');
}

function creditedArtists(song) {
  return [...(song.primary_artists || [song.primary_artist]), ...(song.featured_artists || [])].filter(Boolean);
}

function retryAfterSeconds(header) {
  const seconds = Number.parseInt(header, 10);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : 1;
}

// One request's Genius client: counts every call against the budget and retries 429s
function geniusClient(apiKey) {
  const client = { calls: 0, cutShort: false };
  client.canCall = () => client.calls < MAX_CALLS;
  client.get = async (path, params) => {
    for (let attempt = 0; ; attempt++) {
      if (!client.canCall()) { client.cutShort = true; return null; }
      client.calls++;
      try {
        const res = await axios.get(`${GENIUS_API}${path}`, {
          params, headers: { Authorization: `Bearer ${apiKey}` }, timeout: 10000,
        });
        return res.data.response;
      } catch (err) {
        if (err.response?.status !== 429) throw err;
        const waitSeconds = retryAfterSeconds(err.response.headers?.['retry-after']);
        if (attempt >= MAX_RETRIES || !client.canCall()) throw new GeniusRateLimitError(waitSeconds);
        await new Promise(r => setTimeout(r, Math.min(waitSeconds * 1000, MAX_RETRY_WAIT_MS)));
      }
    }
  };
  return client;
}

// The Genius artist whose name matches exactly after normalization; never the closest guess
async function findGeniusArtist(client, name) {
  const target = normalizeName(name);
  const res = await client.get('/search', { q: name });
  for (const { result } of res?.hits || []) {
    const match = creditedArtists(result).find(a => normalizeName(a.name) === target);
    if (match) return { id: match.id, name: match.name };
  }
  return null;
}

// An artist's Genius song list also holds songs they only wrote or produced, so both artists must be credited
async function songsWithBoth(client, anchor, otherName) {
  const wanted = [normalizeName(anchor.name), normalizeName(otherName)];
  const found = [];
  for (let page = 1; page && page <= MAX_PAGES && found.length < MAX_RESULTS; ) {
    const res = await client.get(`/artists/${anchor.id}/songs`, { sort: 'popularity', per_page: SONGS_PER_PAGE, page });
    if (!res) break; // call budget spent
    for (const song of res.songs || []) {
      if (found.length >= MAX_RESULTS) break;
      if (isTranslationPage(song)) continue;
      const credited = new Set(creditedArtists(song).map(a => normalizeName(a.name)));
      if (wanted.every(n => credited.has(n))) found.push(song);
    }
    page = res.next_page;
  }
  return found;
}

const toResult = song => ({ title: song.full_title, url: song.url, thumbnail: song.song_art_image_thumbnail_url });

async function searchGenius(apiKey, name1, name2) {
  const client = geniusClient(apiKey);
  const found1 = await findGeniusArtist(client, name1);
  const found2 = await findGeniusArtist(client, name2);
  const missing = [[name1, found1], [name2, found2]].filter(([, found]) => !found).map(([name]) => name);

  for (const [anchor, otherName] of [[found1, name2], [found2, name1]]) {
    if (!anchor) continue;
    const songs = await songsWithBoth(client, anchor, otherName);
    if (songs.length > 0) return { complete: true, calls: client.calls, body: { results: songs.map(toResult) } };
  }

  const complete = !client.cutShort;
  let reason;
  let message;
  if (!complete) {
    reason = 'call_limit';
    message = `Stopped after ${MAX_CALLS} Genius calls without finding a collaboration`;
  } else if (missing.length === 2) {
    reason = 'artist_not_found';
    message = `Neither ${name1} nor ${name2} was found on Genius`;
  } else if (missing.length === 1) {
    reason = 'artist_not_found';
    message = `${missing[0]} was not found on Genius`;
  } else {
    reason = 'no_collaboration';
    message = `No collaboration found in the top ${MAX_PAGES * SONGS_PER_PAGE} Genius songs of ${name1} or ${name2}`;
  }
  return { complete, calls: client.calls, body: { results: [], reason, message } };
}

// Returns { results, reason?, message?, source, geniusCalls }. Throws GeniusRateLimitError or upstream errors.
async function findCollaborations(apiKey, name1, name2) {
  const key = [normalizeName(name1), normalizeName(name2)].join('|');
  const cached = cache.get(key);
  if (cached) return { ...cached, source: 'cache', geniusCalls: 0 };

  const { complete, calls, body } = await searchGenius(apiKey, name1, name2);
  // Errors and 429s throw before this, and a run cut short by the call cap is not stored
  if (complete) cache.set(key, body, body.results.length > 0 ? FOUND_TTL_MS : EMPTY_TTL_MS);
  return { ...body, source: 'fresh', geniusCalls: calls };
}

module.exports = { findCollaborations, normalizeName, isTranslationPage, GeniusRateLimitError, MAX_CALLS };
