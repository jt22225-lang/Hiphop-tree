// Shared by generate-layout.js (npm run layout) and check-layout.js (runs before every build).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
// LAYOUT_GRAPH_PATH: point the check at a copy of graph.json (used to test the warnings)
const GRAPH_PATH = process.env.LAYOUT_GRAPH_PATH || path.join(ROOT, '..', 'hiphop-tree-backend', 'graph.json');
const LAYOUT_PATH = path.join(ROOT, 'src', 'layout-positions.json');
const HIDDEN_PATH = path.join(ROOT, 'src', 'hidden-artist-ids.json');
const APP_PATH = path.join(ROOT, 'src', 'App.js');

function graphCacheVersion() {
  const m = fs.readFileSync(APP_PATH, 'utf8').match(/const GRAPH_CACHE_VERSION = '([^']+)'/);
  if (!m) throw new Error('GRAPH_CACHE_VERSION not found in src/App.js');
  return m[1];
}

function hiddenIds() {
  return JSON.parse(fs.readFileSync(HIDDEN_PATH, 'utf8'));
}

// The artists the graph actually draws: graph.json minus the hidden list
function visibleIds(graph, hidden = hiddenIds()) {
  const h = new Set(hidden);
  return graph.artists.map(a => a.id).filter(id => !h.has(id));
}

const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);

function nodeIdsHash(ids) {
  return sha([...ids].sort().join('\n'));
}

// Everything in graph.json that shapes the layout: drawn nodes, their edges (type and subtype set
// edge lengths) and the collectives (hub weights). Bios, sources, years etc. don't count.
function graphHash(graph, hidden = hiddenIds()) {
  const ids = visibleIds(graph, hidden);
  const shown = new Set(ids);
  const edges = graph.relationships
    .filter(r => shown.has(r.source) && shown.has(r.target))
    .map(r => [r.source, r.target, r.type, r.subtype || ''].join('|'))
    .sort();
  const collectives = (graph.collectives || []).map(c => `${c.id}:${[...(c.members || [])].sort().join(',')}`).sort();
  return sha(JSON.stringify({ ids: [...ids].sort(), edges, collectives }));
}

module.exports = {
  ROOT, GRAPH_PATH, LAYOUT_PATH, HIDDEN_PATH,
  graphCacheVersion, hiddenIds, visibleIds, nodeIdsHash, graphHash,
};
