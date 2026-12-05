// Finds songs on Genius credited to both artists of a pair.
// Looks up one artist's Genius ID, pages through their songs by popularity and keeps the songs
// where the other artist is a primary or featured artist. Translation and romanization pages are dropped.
const axios = require('axios');

const GENIUS_API = 'https://api.genius.com';
const MAX_RESULTS = 5;
const SONGS_PER_PAGE = 50;
const MAX_PAGES = 4; // up to 200 songs per anchor artist
const TRANSLATION_WORDS = /translation|traduc|romaniz/i;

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

function geniusClient(apiKey) {
  return (path, params) => axios
    .get(`${GENIUS_API}${path}`, { params, headers: { Authorization: `Bearer ${apiKey}` }, timeout: 10000 })
    .then(r => r.data.response);
}

// The Genius artist whose name matches exactly after normalization; never the closest guess
async function findGeniusArtist(get, name) {
  const target = normalizeName(name);
  const { hits } = await get('/search', { q: name });
  for (const { result } of hits || []) {
    const match = creditedArtists(result).find(a => normalizeName(a.name) === target);
    if (match) return { id: match.id, name: match.name };
  }
  return null;
}

// An artist's Genius song list also holds songs they only wrote or produced, so both artists must be credited
async function songsWithBoth(get, anchor, otherName) {
  const wanted = [normalizeName(anchor.name), normalizeName(otherName)];
  const found = [];
  for (let page = 1; page && page <= MAX_PAGES && found.length < MAX_RESULTS; ) {
    const res = await get(`/artists/${anchor.id}/songs`, { sort: 'popularity', per_page: SONGS_PER_PAGE, page });
    for (const song of res.songs || []) {
      if (found.length >= MAX_RESULTS) break;
      if (isTranslationPage(song)) continue;
      const credited = new Set(creditedArtists(song).map(a => normalizeName(a.name)));
      if (wanted.every(name => credited.has(name))) found.push(song);
    }
    page = res.next_page;
  }
  return found;
}

// Returns { results: [{ title, url, thumbnail }], message? }
async function findCollaborations(apiKey, artist1, artist2) {
  const get = geniusClient(apiKey);
  // Search the first artist's catalog, then the second's if that finds nothing
  for (const [anchorName, otherName] of [[artist1, artist2], [artist2, artist1]]) {
    const anchor = await findGeniusArtist(get, anchorName);
    if (!anchor) continue;
    const songs = await songsWithBoth(get, anchor, otherName);
    if (songs.length > 0) {
      return {
        results: songs.map(song => ({
          title: song.full_title,
          url: song.url,
          thumbnail: song.song_art_image_thumbnail_url,
        })),
      };
    }
  }
  return { results: [], message: `No Genius songs found crediting both ${artist1} and ${artist2}` };
}

module.exports = { findCollaborations, normalizeName, isTranslationPage };
