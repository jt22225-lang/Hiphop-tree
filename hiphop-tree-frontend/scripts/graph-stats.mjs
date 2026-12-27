// Landing-page stats (artists, relationships, Deep Cuts) precomputed from graph.json into
// src/graph-stats.json, so the landing numbers paint without waiting for /api/graph.
//   node scripts/graph-stats.mjs           write src/graph-stats.json (npm run layout --use / --restamp run this)
//   node scripts/graph-stats.mjs --check   warn if it is stale (prebuild); --strict: exit 1
// Counts match App.js: every artist in graph.json (hidden ones included), every relationship, and
// flagDeepCuts from src/deep-cuts.js with LEGEND_IDS from src/architect-ids.js.
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const GRAPH = path.join(ROOT, '../hiphop-tree-backend/graph.json');
const OUT = path.join(SRC, 'graph-stats.json');
const CHECK = process.argv.includes('--check');
const STRICT = process.argv.includes('--strict');

// Both source files have no imports, so .mjs copies load in plain Node
async function load(file) {
  const tmp = path.join(os.tmpdir(), `hht-${process.pid}-${file.replace('.js', '.mjs')}`);
  fs.copyFileSync(path.join(SRC, file), tmp);
  try { return await import(pathToFileURL(tmp).href); } finally { fs.unlinkSync(tmp); }
}

if (!fs.existsSync(GRAPH)) {
  console.log('[graph-stats] ../hiphop-tree-backend/graph.json not found here; stats check skipped');
  process.exit(0);
}
const graph = JSON.parse(fs.readFileSync(GRAPH, 'utf8'));
const { LEGEND_IDS } = await load('architect-ids.js');
const { flagDeepCuts } = await load('deep-cuts.js');
const stats = {
  artists: graph.artists.length,
  relationships: graph.relationships.length,
  deepCuts: flagDeepCuts(graph, LEGEND_IDS).size,
};
const text = JSON.stringify(stats, null, 2) + '\n';

if (CHECK) {
  const current = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (current === text) { console.log(`[graph-stats] OK: ${stats.artists} artists, ${stats.relationships} relationships, ${stats.deepCuts} Deep Cuts`); process.exit(0); }
  console.warn(`\n[graph-stats] WARNING: src/graph-stats.json is stale (graph.json gives ${JSON.stringify(stats)}).\n` +
    '  The landing page will show the old numbers until /api/graph loads. Fix: node scripts/graph-stats.mjs\n');
  process.exit(STRICT ? 1 : 0);
}
fs.writeFileSync(OUT, text);
console.log(`Wrote src/graph-stats.json: ${stats.artists} artists, ${stats.relationships} relationships, ${stats.deepCuts} Deep Cuts`);
