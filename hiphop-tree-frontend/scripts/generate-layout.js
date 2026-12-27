#!/usr/bin/env node
// npm run layout [-- --seeds 1,2,3] [-- --no-build]     generate candidate layouts
// npm run layout -- --use <seed>                         ship one: write src/layout-positions.json
// npm run layout -- --restamp                            GRAPH_CACHE_VERSION bumped for a change that keeps the
//                                                        layout (graph hash unchanged, e.g. era/bio edits): restamp
//
// Generate: builds the app (with REACT_APP_IGNORE_PRECOMPUTED_LAYOUT=true, so it runs Cola instead of
// loading the shipped layout), opens it in headless Chrome, clicks Enter and lets the normal "All"
// Cola layout run once per seed (Math.random is replaced by a seeded generator before any app code
// runs). Positions are read from Cytoscape right after the app's own layoutstop handler, so they
// include the producer-perimeter re-stamp exactly as a visitor would get it.
//
// Output, per seed, in layout-candidates/ (gitignored):
//   seed-<n>.json         positions plus the graph they were computed for
//   seed-<n>-full.png     whole graph at the fitted view
//   seed-<n>-tde.png      centred on Kendrick Lamar, TDE members ringed (screenshot only)
//
// The graph comes from ../hiphop-tree-backend/graph.json on disk (intercepted /api/graph), so the
// layout always matches the local data; images come from the live API purely for the screenshots.
// The layout stops at its 4 s cap, so a seed may not reproduce exactly on another machine; the
// committed file is what counts.

const fs = require('fs');
const path = require('path');
const http = require('http');
const { execSync } = require('child_process');
const lib = require('./layout-lib');

const ROOT = lib.ROOT;
const OUT = path.join(ROOT, 'layout-candidates');
const BUILD = path.join(OUT, '.build');
const LIVE_API = 'https://hiphop-tree.onrender.com/api';

const args = process.argv.slice(2);
const argValue = name => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const SEEDS = (argValue('--seeds') || '1,2,3').split(',').map(s => parseInt(s, 10)).filter(Number.isFinite);
const SKIP_BUILD = args.includes('--no-build');
const USE = argValue('--use');
const RESTAMP = args.includes('--restamp');

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ── --use <seed>: copy a candidate into src/layout-positions.json ─────────────
function useCandidate(seed) {
  const file = path.join(OUT, `seed-${seed}.json`);
  if (!fs.existsSync(file)) throw new Error(`${path.relative(ROOT, file)} not found; run npm run layout first`);
  const cand = JSON.parse(fs.readFileSync(file, 'utf8'));
  const graph = JSON.parse(fs.readFileSync(lib.GRAPH_PATH, 'utf8'));
  const hidden = lib.hiddenIds();
  const nowHash = lib.graphHash(graph, hidden);
  if (cand.graphHash !== nowHash) {
    throw new Error(`seed ${seed} was generated for a different graph.json or hidden list ` +
      `(${cand.graphHash} vs now ${nowHash}); run npm run layout again`);
  }
  const visible = lib.visibleIds(graph, hidden);
  const missing = visible.filter(id => !cand.positions[id]);
  if (missing.length) throw new Error(`seed ${seed} is missing positions for: ${missing.join(', ')}`);
  // Keep only drawn artists, in graph.json order, so diffs stay readable
  const positions = {};
  for (const id of visible) positions[id] = cand.positions[id];
  const version = lib.graphCacheVersion();
  const out = {
    graphCacheVersion: version, // stamped now, so bumping the version before or after generating both work
    seed: cand.seed,
    nodeCount: visible.length,
    nodeIdsHash: lib.nodeIdsHash(visible),
    graphHash: nowHash,
    hiddenIds: hidden,
    generatedAt: cand.generatedAt,
  };
  // One artist per line: small, readable diffs when the layout is regenerated
  const head = Object.entries(out).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n');
  const body = Object.entries(positions).map(([id, p]) => `    ${JSON.stringify(id)}: [${p[0]}, ${p[1]}]`).join(',\n');
  fs.writeFileSync(lib.LAYOUT_PATH, `{\n${head},\n  "positions": {\n${body}\n  }\n}\n`);
  console.log(`Wrote src/layout-positions.json from seed ${seed}: ${visible.length} artists, GRAPH_CACHE_VERSION '${version}'`);
}

// ── --restamp: the version moved but the layout still fits (same drawn artists, edges, collectives) ──
// Rewrites only the graphCacheVersion line; refuses when the graph hash or the artist set differ.
function restamp() {
  const raw = fs.readFileSync(lib.LAYOUT_PATH, 'utf8'); const layout = JSON.parse(raw);
  const graph = JSON.parse(fs.readFileSync(lib.GRAPH_PATH, 'utf8')); const hidden = lib.hiddenIds();
  const nowHash = lib.graphHash(graph, hidden); const visible = lib.visibleIds(graph, hidden);
  if (layout.graphHash !== nowHash) throw new Error(`layout-positions.json is for graph ${layout.graphHash}, graph.json is now ${nowHash}: the layout has to be regenerated (npm run layout)`);
  const missing = visible.filter(id => !layout.positions[id]);
  if (missing.length) throw new Error(`no stored position for: ${missing.join(', ')}; regenerate the layout`);
  const version = lib.graphCacheVersion();
  if (layout.graphCacheVersion === version) { console.log(`layout-positions.json is already stamped '${version}'`); return; }
  const line = `  "graphCacheVersion": ${JSON.stringify(layout.graphCacheVersion)},`;
  if (raw.split('\n').filter(l => l === line).length !== 1) throw new Error('unexpected file format; regenerate with --use');
  fs.writeFileSync(lib.LAYOUT_PATH, raw.replace(line, `  "graphCacheVersion": ${JSON.stringify(version)},`));
  console.log(`Restamped src/layout-positions.json '${layout.graphCacheVersion}' -> '${version}' (graph ${nowHash}, ${visible.length} artists, positions unchanged)`);
}

// ── Generate candidates ──────────────────────────────────────────────────────
function serveBuild() {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
    '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain' };
  const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent(req.url.split('?')[0]);
    let file = path.join(BUILD, urlPath);
    if (!file.startsWith(BUILD) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(BUILD, 'index.html');
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

// Seeded Math.random (mulberry32), installed before any page script runs
function seedScript(seed) {
  return `(() => { let a = ${seed >>> 0} || 1;
    Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; })();`;
}

// How tightly a group sits: mean distance to the group's centroid, as a % of the graph's half-diagonal
function clusterSpread(positions, ids) {
  const pts = Object.values(positions);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const halfDiag = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) / 2;
  const g = ids.map(id => positions[id]).filter(Boolean);
  const cx = g.reduce((s, p) => s + p[0], 0) / g.length, cy = g.reduce((s, p) => s + p[1], 0) / g.length;
  const meanD = g.reduce((s, p) => s + Math.hypot(p[0] - cx, p[1] - cy), 0) / g.length;
  const k = positions['kendrick-lamar'];
  const kMean = k ? g.reduce((s, p) => s + Math.hypot(p[0] - k[0], p[1] - k[1]), 0) / g.length : NaN;
  return `TDE spread ${(100 * meanD / halfDiag).toFixed(0)}% of half-diagonal (${g.length} members), Kendrick→TDE mean ${(100 * kMean / halfDiag).toFixed(0)}%`;
}

async function runSeed(browser, baseUrl, seed, graphJson, tdeIds) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
  await page.evaluateOnNewDocument(seedScript(seed));
  await page.evaluateOnNewDocument(`window.__tdeIds = ${JSON.stringify(tdeIds)};`);
  await page.setRequestInterception(true);
  page.on('request', req => {
    if (/\/api\/graph(\?|$)/.test(req.url())) {
      req.respond({ status: 200, contentType: 'application/json', headers: { 'Access-Control-Allow-Origin': '*' }, body: graphJson });
    } else if (/_vercel\/insights/.test(req.url())) {
      req.respond({ status: 204, body: '' });
    } else {
      req.continue();
    }
  });

  await page.goto(baseUrl, { waitUntil: 'load' });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(b => /enter the archive/i.test(b.innerText)), { timeout: 60000 });
  const t0 = Date.now();
  await page.evaluate(() => [...document.querySelectorAll('button')].find(b => /enter the archive/i.test(b.innerText)).click());

  // window.resetLayout is defined inside the app's layoutstop handler, after the perimeter re-stamp
  await page.waitForFunction(() => typeof window.resetLayout === 'function', { timeout: 60000, polling: 50 });
  const layoutMs = Date.now() - t0;
  const positions = await page.evaluate(() => {
    const out = {};
    document.getElementById('cy')._cyreg.cy.nodes().forEach(n => {
      const { x, y } = n.position();
      out[n.id()] = [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
    });
    return out;
  });
  if (layoutMs < 1500) {
    throw new Error(`layout finished in ${layoutMs} ms: the build loaded the stored layout instead of running Cola; run without --no-build`);
  }

  // Screenshots: wait for the overlay to leave and the photos to load
  await page.waitForFunction(() => !document.querySelector('.graph-loading-overlay, .splash-overlay'), { timeout: 30000 });
  // Photos: wait until no new image-proxy request has started for 3 s (the page never goes fully idle)
  await page.waitForFunction(() => {
    const n = performance.getEntriesByType('resource').filter(e => /proxy-image/.test(e.name)).length;
    const now = performance.now();
    if (n !== window.__imgN) { window.__imgN = n; window.__imgAt = now; }
    return n > 0 && now - window.__imgAt > 3000;
  }, { timeout: 90000, polling: 500 }).catch(() => console.warn(`  seed ${seed}: photos still loading after 90 s; screenshot anyway`));
  await sleep(1500);
  const full = path.join(OUT, `seed-${seed}-full.png`);
  await page.screenshot({ path: full });

  // Zoom: centred on Kendrick Lamar at a fixed zoom, TDE members ringed (screenshot only)
  await page.evaluate(() => {
    const cy = document.getElementById('cy')._cyreg.cy;
    const tde = cy.nodes().filter(n => window.__tdeIds.includes(n.id()));
    tde.style({ 'border-width': 60, 'border-color': '#ffffff', 'border-opacity': 1, 'text-opacity': 1, 'font-size': 220, color: '#ffffff' });
    cy.zoom({ level: cy.width() / 20000, position: cy.$id('kendrick-lamar').position() });
    cy.center(cy.$id('kendrick-lamar'));
  });
  await sleep(1500);
  const tde = path.join(OUT, `seed-${seed}-tde.png`);
  await page.screenshot({ path: tde });

  await page.close();
  return { seed, layoutMs, positions, full, tde };
}

async function generate() {
  const puppeteer = require('puppeteer-core');
  const { launch } = require('chrome-launcher');
  const graphJson = fs.readFileSync(lib.GRAPH_PATH, 'utf8');
  const graph = JSON.parse(graphJson);
  const hidden = lib.hiddenIds();
  const visible = lib.visibleIds(graph, hidden);
  const hash = lib.graphHash(graph, hidden);
  const tdeIds = (graph.collectives.find(c => c.id === 'tde') || { members: [] }).members;
  fs.mkdirSync(OUT, { recursive: true });

  if (!SKIP_BUILD) {
    console.log('Building the app into layout-candidates/.build …');
    execSync('npx react-scripts build', {
      cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'],
      env: { ...process.env, REACT_APP_API_URL: LIVE_API, REACT_APP_IGNORE_PRECOMPUTED_LAYOUT: 'true', BUILD_PATH: BUILD, GENERATE_SOURCEMAP: 'false' },
    });
  }

  const server = await serveBuild();
  const baseUrl = `http://127.0.0.1:${server.address().port}/`;
  const chrome = await launch({ chromeFlags: ['--headless=new', '--disable-gpu'] });
  const browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${chrome.port}`, defaultViewport: null });

  const results = [];
  try {
    for (const seed of SEEDS) {
      console.log(`Seed ${seed}: running layout …`);
      const r = await runSeed(browser, baseUrl, seed, graphJson, tdeIds);
      const missing = visible.filter(id => !(id in r.positions));
      const ids = Object.keys(r.positions);
      fs.writeFileSync(path.join(OUT, `seed-${seed}.json`), JSON.stringify({
        seed, nodeCount: ids.length, nodeIdsHash: lib.nodeIdsHash(ids), graphHash: hash, hiddenIds: hidden,
        generatedAt: new Date().toISOString(), positions: r.positions,
      }, null, 1) + '\n');
      console.log(`  ${ids.length} nodes, layout ${r.layoutMs} ms, drawn artists without a position: ${missing.join(', ') || 'none'}`);
      console.log(`  ${clusterSpread(r.positions, tdeIds)}`);
      results.push(r);
    }
  } finally {
    await browser.disconnect();
    await chrome.kill();
    server.close();
  }

  console.log(`\ngraph.json artists ${graph.artists.length}, hidden ${hidden.join(', ') || 'none'}, drawn ${visible.length}, graph hash ${hash}`);
  for (const r of results) console.log(`seed ${r.seed}: layout-candidates/seed-${r.seed}.json, ${path.relative(ROOT, r.full)}, ${path.relative(ROOT, r.tde)}`);
  console.log('\nPick one, then: npm run layout -- --use <seed>');
}

(async () => {
  if (RESTAMP || USE) {
    if (RESTAMP) restamp(); else useCandidate(parseInt(USE, 10));
    // Shipping a layout is a release: refresh the precomputed landing-page stats too
    execSync('node scripts/graph-stats.mjs', { cwd: ROOT, stdio: 'inherit' });
  } else await generate();
})().catch(err => { console.error(err.message || err); process.exit(1); });
