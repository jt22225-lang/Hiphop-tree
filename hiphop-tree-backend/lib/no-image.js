// Artists whose stored article and Wikidata item have no free photo, remembered for a week. Without this,
// every visitor's photo requests asked Wikipedia about all of them again (85 lookups, ~20 s, longer when
// rate limited). Memory only; callers record a definite "no photo", never a failed lookup.
const TTL_MS = 7 * 24 * 60 * 60 * 1000;   // as long as a cached photo (cache.js); a restart asks again
const until = new Map(); // graph artist id → expiry (at most one entry per graph artist)

const hasNoImage = id => until.get(id) > Date.now();
const rememberNoImage = id => { until.set(id, Date.now() + TTL_MS); };

module.exports = { hasNoImage, rememberNoImage };
