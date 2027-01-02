#!/usr/bin/env node

const https = require('https');
const path = require('path');
const fs = require('fs');

// Allow optional file path argument for testing
const graphPath = process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '../graph.json');
const graphData = JSON.parse(fs.readFileSync(graphPath, 'utf-8'));

const RATE_LIMIT_RETRIES = 3;
const MAX_RETRY_AFTER_S = 60;

async function fetchJson(url) {
  for (let attempt = 0; ; attempt++) {
    const result = await fetchJsonOnce(url);
    if (!result?.rateLimited) return result;
    if (attempt >= RATE_LIMIT_RETRIES) return null;
    const waitS = Math.min(result.retryAfter > 0 ? result.retryAfter : 5 * 2 ** attempt, MAX_RETRY_AFTER_S);
    console.warn(`[RATE LIMITED] waiting ${waitS}s before retry ${attempt + 1}/${RATE_LIMIT_RETRIES}`);
    await new Promise(resolve => setTimeout(resolve, waitS * 1000));
  }
}

function fetchJsonOnce(url) {
  return new Promise((resolve, reject) => {
    const urlObj = new URL(url);
    const options = {
      headers: {
        'User-Agent': 'HipHopTree-audit/1.0 (https://hiphoptree.com)'
      }
    };
    https.get(urlObj, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 429) {
          const retryAfter = Number(res.headers['retry-after']);
          console.warn(`[RATE LIMITED] Status 429, Retry-After: ${retryAfter || 'not specified'}`);
          resolve({ rateLimited: true, retryAfter });
          return;
        }

        if (res.statusCode !== 200) {
          console.error(`[ERROR] Status ${res.statusCode}: ${data.substring(0, 200)}`);
          resolve(null);
          return;
        }

        try {
          resolve(JSON.parse(data));
        } catch (e) {
          console.error(`[PARSE ERROR] ${e.message}`);
          resolve(null);
        }
      });
    }).on('error', reject);
  });
}

async function auditWikipedia() {
  console.log('🔍 Auditing Wikipedia metadata for all artists...\n');

  // Get all artists with stored wikipediaUrl
  const artistsWithWiki = graphData.artists.filter(a => a.metadata?.wikipediaUrl);
  console.log(`Total artists with metadata.wikipediaUrl: ${artistsWithWiki.length}\n`);

  const issues = [];

  // Process in batches of 50 titles per request (Wikipedia API limit)
  for (let i = 0; i < artistsWithWiki.length; i += 50) {
    const batch = artistsWithWiki.slice(i, i + 50);

    // Extract page titles from URLs (decoded)
    const titles = batch
      .map(a => {
        const match = a.metadata.wikipediaUrl.match(/\/wiki\/(.+)$/);
        return match ? decodeURIComponent(match[1]) : null;
      })
      .filter(Boolean);

    if (titles.length === 0) continue;

    console.log(`Checking batch ${Math.floor(i / 50) + 1} (${titles.length} pages)...`);

    // Query Wikipedia API with redirects
    const titlesParam = titles.join('|');
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(titlesParam)}&prop=pageprops&redirects=1&format=json`;

    const data = await fetchJson(url);

    if (!data?.query?.pages) {
      console.error('Failed to fetch Wikipedia data for batch');
      continue;
    }

    // Build a map of input titles to pages using normalized and redirects
    const normalized = {};
    const redirects = {};

    if (data.query.normalized) {
      data.query.normalized.forEach(n => {
        normalized[n.from] = n.to;
      });
    }

    if (data.query.redirects) {
      data.query.redirects.forEach(r => {
        redirects[r.from] = r.to;
      });
    }

    // Check each artist in batch
    for (const artist of batch) {
      const urlMatch = artist.metadata.wikipediaUrl.match(/\/wiki\/(.+)$/);
      const decodedTitle = urlMatch ? decodeURIComponent(urlMatch[1]) : null;

      if (!decodedTitle) continue;

      // Map the title through normalization and redirects
      let actualTitle = decodedTitle;
      if (normalized[actualTitle]) {
        actualTitle = normalized[actualTitle];
      }
      if (redirects[decodedTitle]) {
        actualTitle = redirects[decodedTitle];
      }

      // Find page using the mapped title
      const pages = data.query.pages;
      let page = null;

      for (const p of Object.values(pages)) {
        if (p.title === actualTitle) {
          page = p;
          break;
        }
      }

      // If not found, check for redirect targets
      if (!page) {
        for (const p of Object.values(pages)) {
          if (p.redirect && p.redirect.to === actualTitle) {
            page = p;
            break;
          }
        }
      }

      if (!page) {
        issues.push(`${artist.id} (${artist.name}): Page mapping failed - stored title: "${decodedTitle}"`);
        continue;
      }

      // Check for missing page
      if ('missing' in page) {
        issues.push(`${artist.id} (${artist.name}): Wikipedia page missing - URL: ${artist.metadata.wikipediaUrl}`);
        continue;
      }

      // Check for disambiguation page on FINAL page (after redirects)
      if ('disambiguation' in (page.pageprops || {})) {
        issues.push(`${artist.id} (${artist.name}): disambiguation - final page: "${page.title}"`);
        continue;
      }

      // Check for redirect
      if (page.redirect) {
        issues.push(`${artist.id} (${artist.name}): Page redirects to "${page.redirect.to}" - URL: ${artist.metadata.wikipediaUrl}`);
      }

      // Check wikibase_item mismatch (only if artist has a stored ID)
      const storedWikidataId = artist.metadata?.wikidataId;
      const actualWikidataId = page.pageprops?.wikibase_item;

      // Reviewed exception: asap-yams has no article of their own, so the URL is the group's (ASAP Mob)
      // while the stored ID is the person's own item.
      const ownItemOnGroupPage = artist.id === 'asap-yams' && storedWikidataId === 'Q18818796' && actualWikidataId === 'Q15052901';

      if (storedWikidataId && actualWikidataId && storedWikidataId !== actualWikidataId && !ownItemOnGroupPage) {
        issues.push(`${artist.id} (${artist.name}): Wikidata ID mismatch - stored: ${storedWikidataId}, actual: ${actualWikidataId}`);
      }

      if (storedWikidataId && !actualWikidataId) {
        issues.push(`${artist.id} (${artist.name}): stored wikidataId ${storedWikidataId} but Wikipedia page has no wikibase_item`);
      }
    }

    // Small delay between batches to avoid rate limiting
    if (i + 50 < artistsWithWiki.length) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  const artistsWithWikidata = graphData.artists.filter(a => a.metadata?.wikidataId);
  const DESCRIPTION_KEYWORDS = /\b(rapper|singer|musician|producer|DJ|group|duo|label|record|executive|songwriter|band|collective|recording artist|hip[- ]hop|musical artist|production team)s?\b/i;
  // Items whose instance of (P31) is a group class or a subclass of one are bands, not labels or
  // companies, and pass the description checks below. Group classes: musical group (Q215380: hip hop
  // group, musical duo, ...), musical ensemble (Q2088357, e.g. KMD, The Click) and hip-hop collective
  // (Q19464251), which are not subclasses of musical group on Wikidata. Record labels reach none of them.
  // Reviewed exceptions the P31 check can't settle: slim-williams is a Cash Money co-founder whose
  // description says "businessman"; roc-a-fella and griselda are label/collective nodes whose
  // Wikidata items are record labels, which is what those nodes stand for; evidence is a person (P31 human)
  // whose description says "member of the rap group Dilated Peoples"; karriem-riggins is a person
  // (P31 human, enwiki "Karriem Riggins") whose description is only "American drummer"
  const REVIEWED_DESCRIPTION_EXCEPTIONS = new Set(['slim-williams', 'roc-a-fella', 'griselda', 'evidence', 'karriem-riggins']);
  const ORGANISATION_DESCRIPTION = /record label|company|group/i;

  // P31 values per item, then which of those classes are a group class or a subclass of one
  const instanceOf = {};
  for (let i = 0; i < artistsWithWikidata.length; i += 50) {
    const ids = artistsWithWikidata.slice(i, i + 50).map(a => a.metadata.wikidataId).join('|');
    const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids}&props=claims&format=json`);
    if (!data?.entities) { issues.push(`Wikidata P31 lookup failed for batch starting at ${artistsWithWikidata[i].id}`); continue; }
    for (const [id, entity] of Object.entries(data.entities)) {
      instanceOf[id] = (entity.claims?.P31 || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
    }
  }
  const groupClasses = await groupSubclasses(new Set(Object.values(instanceOf).flat()), issues);
  const isGroup = id => (instanceOf[id] || []).some(c => groupClasses.has(c));

  for (let i = 0; i < artistsWithWikidata.length; i += 50) {
    const batch = artistsWithWikidata.slice(i, i + 50);
    const ids = batch.map(a => a.metadata.wikidataId).join('|');
    const url = `https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids}&props=labels|descriptions&languages=en&format=json`;
    const data = await fetchJson(url);

    if (!data?.entities) {
      issues.push(`Wikidata wbgetentities failed for batch starting at ${batch[0].id}`);
      continue;
    }

    for (const artist of batch) {
      const id = artist.metadata.wikidataId;
      const entity = data.entities[id];

      if (!entity || entity.missing !== undefined) {
        issues.push(`${artist.id} (${artist.name}): wikidataId ${id} does not exist on Wikidata`);
        continue;
      }

      const description = entity.descriptions?.en?.value || '';
      if (isGroup(id)) continue;
      if (ORGANISATION_DESCRIPTION.test(description) && !REVIEWED_DESCRIPTION_EXCEPTIONS.has(artist.id)) {
        issues.push(`${artist.id} (${artist.name}, role ${artist.role || 'none'}): wikidataId ${id} describes an organisation - review: "${description}"`);
      }
      if (!DESCRIPTION_KEYWORDS.test(description) && !REVIEWED_DESCRIPTION_EXCEPTIONS.has(artist.id)) {
        issues.push(`${artist.id} (${artist.name}): wikidataId ${id} ("${entity.labels?.en?.value || 'no label'}") description has no music keyword: "${description || 'none'}"`);
      }
    }

    if (i + 50 < artistsWithWikidata.length) {
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  }

  // Report results
  if (issues.length === 0) {
    console.log('\n✅ All Wikipedia metadata is valid!');
  } else {
    console.log(`\n⚠️  Found ${issues.length} issue(s):\n`);
    issues.forEach(issue => console.log(`  ${issue}`));
  }

  process.exit(issues.length > 0 ? 1 : 0);
}

// Of the given Wikidata classes, the ones that are a group class or reach one through subclass of
// (P279), walking up at most MAX_DEPTH levels
const GROUP_CLASSES = new Set([
  'Q215380',    // musical group
  'Q2088357',   // musical ensemble
  'Q19464251',  // hip-hop collective
]);
async function groupSubclasses(classes, issues) {
  const MAX_DEPTH = 5;
  const parents = {};          // class -> its P279 parents
  let frontier = [...classes];
  for (let depth = 0; depth < MAX_DEPTH && frontier.length; depth++) {
    const next = new Set();
    for (let i = 0; i < frontier.length; i += 50) {
      const ids = frontier.slice(i, i + 50).join('|');
      const data = await fetchJson(`https://www.wikidata.org/w/api.php?action=wbgetentities&ids=${ids}&props=claims&format=json`);
      if (!data?.entities) { issues.push(`Wikidata P279 lookup failed for ${ids}`); continue; }
      for (const [id, entity] of Object.entries(data.entities)) {
        parents[id] = (entity.claims?.P279 || []).map(c => c.mainsnak?.datavalue?.value?.id).filter(Boolean);
        parents[id].forEach(p => { if (!(p in parents)) next.add(p); });
      }
    }
    frontier = [...next].filter(p => !GROUP_CLASSES.has(p));
  }
  const memo = {};
  const reaches = (c, seen = new Set()) => {
    if (GROUP_CLASSES.has(c)) return true;
    if (c in memo) return memo[c];
    if (seen.has(c)) return false;
    seen.add(c);
    return (memo[c] = (parents[c] || []).some(p => reaches(p, seen)));
  };
  return new Set([...classes].filter(c => reaches(c)));
}

auditWikipedia().catch(err => {
  console.error('Audit failed:', err.message);
  process.exit(1);
});
