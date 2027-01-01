#!/usr/bin/env node
// Runs before every build (prebuild) and on its own: npm run check-legend
//
// Fails (exit 1) when the legend could say something the graph doesn't do:
//   - a legend entry (connection type, era, node kind, song-preview line, state) has no stylesheet rule
//     with the same value in cyStylesheet() (src/graph-styles.js)
//   - a fade rule sits above the rule it has to beat (the bug where lines never faded)
//   - GraphView styles nodes with node.style() bypasses for borders/photos (the bug that hid the
//     selected ring), or GraphLegend hard-codes a swatch colour instead of reading graph-styles.js
import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const GRAPH = process.env.LAYOUT_GRAPH_PATH || path.join(ROOT, '..', 'hiphop-tree-backend', 'graph.json');

// graph-styles.js has no imports, so a copy with an .mjs name loads in plain Node
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'check-legend-')), 'graph-styles.mjs');
fs.copyFileSync(path.join(SRC, 'graph-styles.js'), tmp);
const S = await import(pathToFileURL(tmp).href);
const sheet = S.cyStylesheet();

const problems = [];
const notes = [];
const fail = m => problems.push(m);
const idx = sel => sheet.findIndex(r => r.selector === sel);
const rule = sel => sheet.find(r => r.selector === sel)?.style;
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const expect = (sel, prop, want, what) => {
  const r = rule(sel);
  if (!r) return fail(`${what}: no stylesheet rule '${sel}'`);
  if (!same(r[prop], want)) fail(`${what}: '${sel}' ${prop} is ${JSON.stringify(r[prop])}, legend says ${JSON.stringify(want)}`);
};

// ── Connections ──
const types = S.CONNECTIONS.map(c => c.type).sort();
if (!same(types, Object.keys(S.TYPE_COLORS).sort())) fail(`legend connection types ${types} != TYPE_COLORS ${Object.keys(S.TYPE_COLORS)}`);
expect('edge', 'line-color', 'data(color)', 'connection colours');
expect('edge', 'opacity', S.EDGE.opacity, 'line opacity');
expect('edge', 'target-arrow-shape', S.EDGE.arrowShape, 'arrows');
expect('edge[?isMentorEdge]', 'line-style', 'dashed', 'mentorship dashes');
expect('edge[?isMentorEdge]', 'line-dash-pattern', S.EDGE.mentorDash, 'mentorship dashes');

// ── Song-preview lines ──
const A = S.AUDIO_EDGE;
expect('edge[?hasAudio]', 'opacity', A.opacity, 'song-preview lines');
if (A.width) expect('edge[?hasAudio]', 'width', A.width, 'song-preview lines');
if (!A.keepDashes) expect('edge[?hasAudio]', 'line-style', 'solid', 'song-preview lines');
else if (rule('edge[?hasAudio]')?.['line-style']) fail('song-preview lines: legend shows dashes kept but the rule forces a line-style');
if (A.mentorDash) expect('edge[?hasAudio][?isMentorEdge]', 'line-dash-pattern', A.mentorDash, 'song-preview mentorship dashes');
if (A.underlayOpacity) expect('edge[?hasAudio]', 'underlay-opacity', A.underlayOpacity, 'song-preview glow');

// ── Node kinds (bar + popover swatches) ──
for (const [name, k] of Object.entries(S.NODE_KINDS)) {
  expect(k.selector, 'border-color', k.ring, `node kind '${name}'`);
  // producers have no width of their own: they get the photo ring width
  expect(name === 'producer' ? S.PHOTO_OK : k.selector, 'border-width', k.ringWidth, `node kind '${name}'`);
  const style = rule(k.selector)?.['border-style'] || 'solid';
  if (k.ringStyle && style !== k.ringStyle) fail(`node kind '${name}': ring style is ${style}, legend says ${k.ringStyle}`);
  if (k.shape && (rule(k.selector)?.shape || 'ellipse') !== k.shape) fail(`node kind '${name}': shape differs from the legend`);
}
const archPhoto = `${S.PHOTO_OK}${S.NODE_KINDS.architect.selector.slice(4)}`;
expect(archPhoto, 'border-color', S.NODE_KINDS.architect.ring, 'Verified Architect with a photo');
expect(archPhoto, 'border-width', S.NODE_KINDS.architect.ringWidth, 'Verified Architect with a photo');

// A photo must not replace a hub's frame (the legend promises a thick gold frame)
if (!S.PHOTO_OK.includes('[!isHub]')) fail(`photo ring rule '${S.PHOTO_OK}' also matches hubs and would replace their gold frame`);

// Unknown era: no ring (the popover says so); a connection filter hides lines without moving anything
expect(S.ERA_UNKNOWN.selector, 'border-opacity', S.ERA_UNKNOWN.ringOpacity, 'unknown-era ring');
if (idx(S.ERA_UNKNOWN.selector) > idx(S.NODE_KINDS.selected.selector)) fail('the unknown-era rule comes after node:selected, so a selected unknown-era artist would get no ring');
expect('edge.filtered-out', 'display', 'none', 'connection filter');

// ── Ordering: later rules win in Cytoscape ──
const selected = idx(S.NODE_KINDS.selected.selector);
for (const sel of ['node[photo]', S.PHOTO_OK, archPhoto, S.NODE_KINDS.architect.selector, S.NODE_KINDS.deepCut.selector, S.NODE_KINDS.hub.selector]) {
  if (idx(sel) > selected) fail(`'${sel}' comes after '${S.NODE_KINDS.selected.selector}', so it would hide the selected ring`);
}
const kindsEnd = Math.max(idx('edge'), idx('edge[?hasAudio]'), idx('edge:selected'), idx('edge[?isMentorEdge]'));
for (const [sel, want] of [['.faded', S.STATE_OPACITY.faded], ['.hover-faded', S.STATE_OPACITY.hoverFaded],
  ['.collective-dim', S.STATE_OPACITY.collectiveDim], ['edge.year-faded', S.STATE_OPACITY.yearFaded]]) {
  expect(sel, 'opacity', want, `state '${sel}'`);
  if (idx(sel) < kindsEnd) fail(`state '${sel}' comes before the edge rules, so lines would never fade`);
}
for (const sel of ['.collective-glow', 'node[?isLegend].collective-glow', 'edge.collective-glow']) {
  if (idx(sel) < Math.max(idx('.faded'), idx('node.faded'))) fail(`'${sel}' comes before '.faded', so a crew spotlight would only light the open artist's connections`);
}
if (idx('edge.year-faded') !== sheet.length - 1) fail('the timeline ghost must be the last rule');

// ── Eras in the data ──
if (fs.existsSync(GRAPH)) {
  const graph = JSON.parse(fs.readFileSync(GRAPH, 'utf8'));
  const relTypes = [...new Set(graph.relationships.map(r => r.type))].sort();
  if (!same(relTypes, types)) fail(`graph.json relationship types ${relTypes} != legend ${types}`);
  const eras = [...new Set(graph.artists.map(a => a.era).filter(Boolean))].sort();
  const byColour = {};
  for (const e of eras) (byColour[S.eraColor(e)] ||= []).push(e);
  byColour[S.ERA_COLORS.default] = [...(byColour[S.ERA_COLORS.default] || []), 'unknown era'];
  for (const [c, list] of Object.entries(byColour)) if (list.length > 1) notes.push(`eras sharing ${c}: ${list.join(', ')}`);
} else {
  notes.push('graph.json not found here; era/type checks against the data skipped');
}

// ── Source guards ──
const gv = fs.readFileSync(path.join(SRC, 'GraphView.js'), 'utf8');
const bypass = gv.match(/\.style\(\s*['"](border-[a-z-]+|background-image|background-color)['"]/g);
if (bypass) fail(`GraphView.js sets ${[...new Set(bypass)].join(', ')} with node.style(): a bypass beats the stylesheet (selected ring, legend)`);
const gl = fs.readFileSync(path.join(SRC, 'GraphLegend.js'), 'utf8');
const ALLOWED = new Set(['#8b8f98']); // the silhouette stand-in for a photo
const hexes = [...new Set((gl.match(/#[0-9a-fA-F]{6}\b/g) || []).filter(h => !ALLOWED.has(h.toLowerCase())))];
if (hexes.length) fail(`GraphLegend.js hard-codes ${hexes.join(', ')}: swatch colours must come from graph-styles.js`);

const tag = "[check-legend]";
if (problems.length) {
  console.error(`\n${tag} FAILED: the legend no longer matches the graph's stylesheet`);
  problems.forEach(p => console.error(`  - ${p}`));
  console.error('  Fix src/graph-styles.js (one place) so the rule and the legend agree.\n');
  process.exit(1);
}
console.log(`${tag} OK: ${sheet.length} stylesheet rules back every legend entry; state rules after edge rules; no style bypasses`);
notes.forEach(n => console.log(`${tag} note: ${n}`));
