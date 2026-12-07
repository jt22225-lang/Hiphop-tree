#!/usr/bin/env node
// Runs before every build (prebuild) and on its own: npm run check-layout [-- --strict]
//
// Warns when src/layout-positions.json no longer matches the graph, so the precomputed layout can't
// go stale silently. A stale file never breaks the site (the app falls back to the normal 4 s Cola
// layout), so this warns by default; --strict exits 1 instead.
const fs = require('fs');
const lib = require('./layout-lib');

const strict = process.argv.includes('--strict');
const FIX = 'Fix: npm run layout, look at layout-candidates/, then npm run layout -- --use <seed>';

function main() {
  if (!fs.existsSync(lib.GRAPH_PATH)) {
    console.log('[check-layout] ../hiphop-tree-backend/graph.json not found here; layout check skipped');
    return 0;
  }
  const graph = JSON.parse(fs.readFileSync(lib.GRAPH_PATH, 'utf8'));
  const hidden = lib.hiddenIds();
  const version = lib.graphCacheVersion();
  const visible = lib.visibleIds(graph, hidden);

  if (!fs.existsSync(lib.LAYOUT_PATH)) {
    return report([`src/layout-positions.json is missing: every first visit runs the 4 s Cola layout.`]);
  }
  let layout;
  try {
    layout = JSON.parse(fs.readFileSync(lib.LAYOUT_PATH, 'utf8'));
  } catch (e) {
    return report([`src/layout-positions.json is not valid JSON (${e.message}).`]);
  }
  const positions = layout.positions || {};
  const problems = [];
  const notes = [];

  if (layout.graphCacheVersion !== version) {
    problems.push(`layout-positions.json is for GRAPH_CACHE_VERSION '${layout.graphCacheVersion}' but App.js has '${version}': ` +
      'the app ignores it and every first visit runs the 4 s Cola layout.');
  }

  const valid = id => Array.isArray(positions[id]) && Number.isFinite(positions[id][0]) && Number.isFinite(positions[id][1]);
  const missing = visible.filter(id => !valid(id));
  const unhidden = missing.filter(id => (layout.hiddenIds || []).includes(id));
  const otherMissing = missing.filter(id => !unhidden.includes(id));
  for (const id of unhidden) {
    problems.push(`'${id}' is no longer in src/hidden-artist-ids.json but has no stored position ` +
      '(it was hidden when the layout was generated).');
  }
  if (otherMissing.length) {
    problems.push(`${otherMissing.length} artist(s) in graph.json have no stored position: ${otherMissing.join(', ')}.`);
  }
  if (missing.length) {
    problems.push('Any missing artist makes the app ignore the whole file and run the 4 s Cola layout.');
  }

  if (!missing.length && layout.graphHash && layout.graphHash !== lib.graphHash(graph, hidden)) {
    problems.push('graph.json relationships or collectives changed since the layout was generated ' +
      '(same artists, so it still loads, but the layout was computed for the old edges).');
  }

  const shown = new Set(visible);
  const extra = Object.keys(positions).filter(id => !shown.has(id));
  if (extra.length) notes.push(`positions stored for ${extra.length} artist(s) not drawn any more (harmless): ${extra.join(', ')}`);

  return report(problems, notes, { version, visible: visible.length, hidden });
}

function report(problems, notes = [], info) {
  if (!problems.length) {
    console.log(`[check-layout] OK: layout-positions.json covers all ${info.visible} drawn artists ` +
      `(graph.json minus hidden: ${info.hidden.join(', ') || 'none'}), GRAPH_CACHE_VERSION '${info.version}'`);
    notes.forEach(n => console.log(`[check-layout] note: ${n}`));
    return 0;
  }
  const bar = '!'.repeat(78);
  console.warn(`\n${bar}\n[check-layout] WARNING: the precomputed graph layout is stale\n`);
  problems.forEach(p => console.warn(`  - ${p}`));
  notes.forEach(n => console.warn(`  - note: ${n}`));
  console.warn(`\n  ${FIX}\n${bar}\n`);
  return strict ? 1 : 0;
}

process.exit(main());
