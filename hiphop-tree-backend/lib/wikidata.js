// Wikidata access shared by server.js (GET /api/wikidata/artist/:name) and agents/researcher.js.
// Moved out of server.js unchanged, plus searchWikidata (name → candidate items), which the agent needs
// because a new artist has no stored QID yet.
const axios = require('axios');
const { withRetry } = require('./upstream');

// ── Request Throttle for Wikidata ──────────────────────────
// Limits concurrent requests to 1 per 500ms to avoid rate limiting
class RequestThrottle {
  constructor(minIntervalMs = 500) {
    this.minIntervalMs = minIntervalMs;
    this.lastRequestTime = 0;
  }

  async throttle() {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    if (timeSinceLastRequest < this.minIntervalMs) {
      const delay = this.minIntervalMs - timeSinceLastRequest;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
    this.lastRequestTime = Date.now();
  }
}

const wdThrottle = new RequestThrottle(2000); // One request every 2 seconds (Wikidata is strict)

// ── Wikidata helpers ────────────────────────────────────────
const SPARQL = 'https://query.wikidata.org/sparql';
const WD_HEADERS = {
  'User-Agent':      'HipHopTree/1.0 (https://hiphoptree.com) Node.js',
  'Accept':          'application/sparql-results+json',
  'Accept-Language': 'en-US,en;q=0.9',
  'Cache-Control':   'no-cache',
  'Pragma':          'no-cache',
};

// 429/5xx/timeouts are retried with Retry-After; still failing → UpstreamUnavailableError, never empty results
async function sparqlQuery(query) {
  return withRetry('WD', async () => {
    await wdThrottle.throttle();
    const res = await axios.get(SPARQL, {
      params: { query, format:'json' },
      headers: WD_HEADERS,
      timeout: 12000,
    });
    return res.data.results.bindings;
  });
}

// ── Wikidata artist fetcher (used by endpoint + background refresh) ─
const WD_PROPS = [
  { claim: 'P1038', key: 'relative'     },
  { claim: 'P40',   key: 'child'        },
  { claim: 'P22',   key: 'father'       },
  { claim: 'P25',   key: 'mother'       },
  { claim: 'P26',   key: 'spouse'       },
  { claim: 'P737',  key: 'influenced_by'},
  { claim: 'P463',  key: 'member_of'    },
  { claim: 'P19',   key: 'hometown'     },
  { claim: 'P264',  key: 'record_label' },
  { claim: 'P136',  key: 'genre'        },
];

// ── Fetch Wikidata using direct QID ──────────────────────
async function fetchWikidataArtistByQid(qid) {
  if (!qid) {
    console.log('[WD] ⚠️  No QID provided to fetchWikidataArtistByQid');
    return null;
  }

  try {
    // Build property list for VALUES clause
    const propList = WD_PROPS.map(p => `wdt:${p.claim}`).join(' ');

    const query = `
      SELECT ?pred ?value ?valueLabel WHERE {
        VALUES ?pred { ${propList} }
        wd:${qid} ?pred ?value .
        SERVICE wikibase:label {
          bd:serviceParam wikibase:language "en" .
          ?value rdfs:label ?valueLabel .
        }
      }
      LIMIT 500
    `;

    console.log(`[WD] Querying SPARQL for QID ${qid}...`);
    const bindings = await sparqlQuery(query);
    console.log(`[WD] SPARQL returned ${bindings.length} bindings for QID ${qid}`);

    // Map predicate URIs to keys
    const predToKey = {};
    WD_PROPS.forEach(p => {
      predToKey[`http://www.wikidata.org/prop/direct/${p.claim}`] = p.key;
    });

    const grouped = {};
    bindings.forEach(b => {
      const predUri = b.pred.value;
      const key = predToKey[predUri];
      if (!key) return;

      const val = b.valueLabel?.value || b.value.value;
      const uri = b.value.value;

      // Skip if value is just a QID number (not resolved to a label)
      if (val.startsWith('Q') && /^Q\d+$/.test(val)) return;

      if (!grouped[key]) grouped[key] = [];
      if (!grouped[key].find(x => x.name === val)) grouped[key].push({ name: val, uri });
    });

    const totalItems = Object.values(grouped).reduce((sum, arr) => sum + arr.length, 0);
    console.log(`[WD] Grouped into ${Object.keys(grouped).length} categories with ${totalItems} total items for QID ${qid}`);

    return { qid, grouped };
  } catch (err) {
    console.error(`[WD] Error fetching data for QID ${qid}:`, err.message);
    throw err;
  }
}

// ── Search by name (agent only) ─────────────────────────────
// wbsearchentities finds candidate items by label; wbgetentities then gives each one's description,
// instance of (P31), occupation (P106) and country of citizenship (P27) labels so a person or group can
// be told apart from a namesake. Uses the same throttle and retry as the SPARQL calls.
const WD_API = 'https://www.wikidata.org/w/api.php';
const API_HEADERS = { 'User-Agent': WD_HEADERS['User-Agent'] };

async function wdApi(params) {
  return withRetry('WD', async () => {
    await wdThrottle.throttle();
    const res = await axios.get(WD_API, { params: { format: 'json', ...params }, headers: API_HEADERS, timeout: 12000 });
    return res.data;
  });
}

async function searchWikidata(name, limit = 5) {
  const found = await wdApi({ action: 'wbsearchentities', search: name, language: 'en', type: 'item', limit });
  return describeWikidata((found.search || []).map(r => r.id));
}

// Label, description, instance of, occupations, countries and English Wikipedia title for known item ids
async function describeWikidata(ids) {
  if (!ids.length) return [];
  const ents = (await wdApi({ action: 'wbgetentities', ids: ids.join('|'), props: 'labels|descriptions|claims|sitelinks', languages: 'en' })).entities || {};
  const claimIds = (e, p) => (e.claims?.[p] || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
  const wanted = [...new Set(Object.values(ents).flatMap(e => ['P31', 'P106', 'P27', 'P495'].flatMap(p => claimIds(e, p))))];
  const labels = {};
  for (let i = 0; i < wanted.length; i += 50) {
    const r = await wdApi({ action: 'wbgetentities', ids: wanted.slice(i, i + 50).join('|'), props: 'labels', languages: 'en' });
    Object.values(r.entities || {}).forEach(e => { labels[e.id] = e.labels?.en?.value || e.id; });
  }
  const named = (e, p) => claimIds(e, p).map(id => labels[id] || id);
  return ids.map(id => {
    const e = ents[id] || {};
    const enwiki = e.sitelinks?.enwiki?.title;
    return {
      qid: id,
      label: e.labels?.en?.value || null,
      description: e.descriptions?.en?.value || null,
      instanceOf: named(e, 'P31'),
      occupations: named(e, 'P106').slice(0, 6),
      countries: [...named(e, 'P27'), ...named(e, 'P495')],
      wikipediaTitle: enwiki || null,
      url: `https://www.wikidata.org/wiki/${id}`,
    };
  });
}

module.exports = { fetchWikidataArtistByQid, searchWikidata, describeWikidata, sparqlQuery, WD_PROPS };
