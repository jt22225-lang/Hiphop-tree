// Wikipedia access shared by server.js (GET /api/wiki-bio/:name) and agents/researcher.js.
// fetchWikiBio moved out of server.js unchanged in behaviour; fetchWikiSummary also returns the resolved
// title and article URL (the agent cites it as a source).
const axios = require('axios');
const { withRetry } = require('./upstream');

// Intro extract plus the title Wikipedia resolved to (after redirects), or null for a missing page / no intro.
// 429/5xx/timeouts are retried with Retry-After; still failing → UpstreamUnavailableError.
async function fetchWikiSummary(pageTitle) {
  const response = await withRetry('WIKI-BIO', () => axios.get('https://en.wikipedia.org/w/api.php', {
    params: {
      action:      'query',
      titles:      pageTitle,
      redirects:   1,
      prop:        'extracts|pageprops|info',
      inprop:      'url',
      exintro:     true,
      explaintext: true,
      format:      'json',
      origin:      '*',
    },
    headers: { 'User-Agent': 'HipHopTree/1.0 (https://hiphoptree.com) Node.js' },
    timeout: 10000,
  }));
  const pages = response.data?.query?.pages;
  const page  = pages ? Object.values(pages)[0] : null;
  if (!page?.extract) return null;
  return {
    title: page.title,
    url: page.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, '_'))}`,
    wikidataId: page.pageprops?.wikibase_item || null,
    disambiguation: !!(page.pageprops && 'disambiguation' in page.pageprops),
    // Strip any stray section headers and tidy whitespace
    extract: page.extract.replace(/==+[^=]+==/g, '').replace(/\n{3,}/g, '\n\n').trim(),
  };
}

// Reads only the stored article title, never a search substitute.
// Returns the extract, or null when the article genuinely has none (missing page or no intro).
async function fetchWikiBio(pageTitle) {
  const summary = await fetchWikiSummary(pageTitle);
  return summary ? summary.extract : null;
}

module.exports = { fetchWikiBio, fetchWikiSummary };
