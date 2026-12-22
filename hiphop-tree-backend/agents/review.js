#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Review the Artist Research Agent's proposals, one at a time, in the terminal.
//
//   node agents/review.js            y = approve, n = reject, s = skip (stays pending), q = stop asking
//   node agents/review.js --dry-run  same questions, but nothing is written
//
// Three kinds of proposal: a new artist, a new relationship, and a crew membership (an artist added to the
// members of an existing crew/label in "collectives"; the last old member gains a comma, see CLAUDE.md).
//
// Only approved proposals are merged into graph.json, in its usual format, by textual insertion before
// each array's closing bracket (re-serialising the whole file would reformat it; see CLAUDE.md).
// New artists get isLegend only if their id is already in LEGEND_IDS (hiphop-tree-frontend/src/architect-ids.js):
// this script never creates a Verified Architect.
// ─────────────────────────────────────────────────────────────────────────────
const fs = require('fs');
const readline = require('readline');
const { GRAPH_PATH, loadGraph, loadPending, savePending, findArtist, normName, legendIds, ALLOWED_SUBTYPES } = require('./graph-utils');

const DRY = process.argv.includes('--dry-run');
const bold = s => `\x1b[1m${s}\x1b[0m`, dim = s => `\x1b[2m${s}\x1b[0m`;

// Relationship strength by subtype (the scale graph.json uses: structural bonds high, influence lower)
const STRENGTH = { member_of: 0.95, co_founded: 0.95, signed_to: 0.9, former_member: 0.85, sibling: 0.9, cousin: 0.9, step_sibling: 0.9,
  featured_on: 0.8, produced_by: 0.8, co_produced: 0.8, discovered_by: 0.85, mentored_by: 0.75, influenced: 0.65 };

function card(p, i, n) {
  console.log(`\n${bold(`[${i}/${n}] ${p.kind.toUpperCase()}`)}  ${dim(`${p.id} · researched "${p.researched}" · confidence ${p.confidence}`)}`);
  if (p.kind === 'artist') {
    console.log(`  ${bold(p.name)}  (id ${p.suggestedId})  ${p.era} · ${p.region} · ${p.role}`);
    console.log(`  bio: ${p.bio}`);
    console.log(`  wikipedia: ${p.wikipediaUrl || '—'}   wikidata: ${p.wikidataId || '—'}   musicbrainz: ${p.musicbrainzId || '—'}`);
  } else if (p.kind === 'crew_membership') {
    console.log(`  ${bold(`${p.member} joins ${p.crew}`)}  (crew id ${p.crewId})`);
  } else {
    console.log(`  ${bold(`${p.source_artist} → ${p.target_artist}`)}  ${p.type}/${p.subtype}${p.year ? `, ${p.year}` : ', no year'}`);
    if (p.label) console.log(`  label: ${p.label}`);
    if (p.type === 'mentorship') console.log(dim('  check: mentorship must run from the older/established artist to the newer one'));
  }
  console.log(`  evidence: ${p.evidence}`);
  p.sources.forEach(s => console.log(`  source: ${s}`));
}

// Append member ids to a crew's "members" array in "collectives", keeping the file's formatting
function appendCrewMembers(text, crewId, memberIds) {
  const col = text.indexOf('"collectives": [');
  const at = text.indexOf(`"id": "${crewId}"`, col);
  if (col < 0 || at < 0) throw new Error(`crew "${crewId}" not found in graph.json`);
  const open = text.indexOf('"members": [', at);
  const close = text.indexOf(']', open); // member ids contain no brackets
  const lastQuote = text.lastIndexOf('"', close);
  const indent = (text.slice(open, close).match(/\n(\s+)"/) || [, '        '])[1];
  const added = memberIds.map(id => `,\n${indent}${JSON.stringify(id)}`).join('');
  return `${text.slice(0, lastQuote + 1)}${added}${text.slice(lastQuote + 1)}`;
}

// Insert objects at the end of a top-level array ("artists", "relationships"), keeping the file's formatting
function insertIntoArray(text, key, objs) {
  if (!objs.length) return text;
  const start = text.indexOf(`"${key}": [`);
  if (start < 0) throw new Error(`"${key}" array not found in graph.json`);
  const close = text.indexOf('\n  ]', start); // the array's own closing bracket (nested ones are indented deeper)
  const chunk = objs.map(o => JSON.stringify(o, null, 2).split('\n').map(l => '    ' + l).join('\n')).join(',\n');
  return `${text.slice(0, close)},\n${chunk}${text.slice(close)}`;
}

async function main() {
  const pending = loadPending();
  const todo = pending.proposals.filter(p => p.status === 'pending');
  const legends = legendIds();
  const graph = loadGraph();

  // LEGEND_IDS vs isLegend in graph.json: report only (existing data is not changed here)
  const flagged = new Set(graph.artists.filter(a => a.isLegend).map(a => a.id));
  const notFlagged = [...legends].filter(id => !flagged.has(id));
  const notListed = [...flagged].filter(id => !legends.has(id));
  if (notFlagged.length || notListed.length) {
    console.log(dim(`Note: LEGEND_IDS and isLegend differ for existing artists (not changed here): ${[...notFlagged.map(i => `${i} (in LEGEND_IDS, no isLegend)`), ...notListed.map(i => `${i} (isLegend, not in LEGEND_IDS)`)].join(', ')}`));
  }
  if (!todo.length) { console.log('No pending proposals.'); return; }
  console.log(`${todo.length} pending proposal(s)${DRY ? ' (dry run: nothing will be written)' : ''}. Artists first, then relationships.`);

  // 1. Ask about each one (artists first, so a relationship can use an artist approved a moment ago)
  const order = { artist: 0, relationship: 1, crew_membership: 2 };
  todo.sort((a, b) => order[a.kind] - order[b.kind]);
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const lines = rl[Symbol.asyncIterator]();
  const ask = async q => { process.stdout.write(q); const r = await lines.next(); if (r.done) return 'q'; if (!process.stdin.isTTY) process.stdout.write(`${r.value}\n`); return r.value.trim().toLowerCase(); };
  const decisions = new Map();
  for (let i = 0; i < todo.length; i++) {
    card(todo[i], i + 1, todo.length);
    let a = '';
    while (!['y', 'n', 's', 'q'].includes(a)) a = (await ask('  approve? [y]es / [n]o / [s]kip / [q]uit: '))[0] || '';
    if (a === 'q') break;
    decisions.set(todo[i].id, a);
  }
  rl.close();

  // 2. Build graph.json entries for the approved ones, re-checking duplicates against the current graph
  const fresh = loadGraph();
  const collectiveIds = new Set((fresh.collectives || []).map(c => c.id));
  const newArtists = [], newRels = [], notes = [];
  const approvedArtists = todo.filter(p => p.kind === 'artist' && decisions.get(p.id) === 'y');
  for (const p of approvedArtists) {
    const id = p.suggestedId;
    if (findArtist(fresh, p.name) || fresh.artists.some(a => a.id === id) || newArtists.some(a => a.id === id)) { notes.push([p, 'pending', `"${p.name}" is already in the graph`]); continue; }
    if (collectiveIds.has(id)) { notes.push([p, 'pending', `id "${id}" equals a collective id (it would become a hub plate): add by hand`]); continue; }
    const artist = { id, name: p.name, era: p.era, region: p.region };
    if (p.role && p.role !== 'group') artist.role = p.role;
    if (legends.has(id)) artist.isLegend = true; // consistent with LEGEND_IDS; never added otherwise
    artist.weight = 1; // batch convention: new artists start at 1 (see CLAUDE.md "weight")
    artist.metadata = { wikidataId: p.wikidataId || null, wikipediaUrl: p.wikipediaUrl || null };
    artist.bio = p.bio;
    newArtists.push(artist);
    notes.push([p, 'merged', id]);
  }
  const withNew = { ...fresh, artists: [...fresh.artists, ...newArtists] };
  let next = Math.max(0, ...fresh.relationships.map(r => +((r.id.match(/^rel_(\d+)$/) || [])[1] || 0))) + 1;
  for (const p of todo.filter(x => x.kind === 'relationship' && decisions.get(x.id) === 'y')) {
    const s = findArtist(withNew, p.source_artist), t = findArtist(withNew, p.target_artist);
    if (!s || !t) { notes.push([p, 'pending', `${!s ? p.source_artist : p.target_artist} is not in the graph (approve that artist first)`]); continue; }
    if (!(ALLOWED_SUBTYPES[p.type] || []).includes(p.subtype)) { notes.push([p, 'pending', `subtype ${p.subtype} not allowed for ${p.type}`]); continue; }
    const dup = [...fresh.relationships, ...newRels].some(r => r.type === p.type && ((r.source === s.id && r.target === t.id) || (r.source === t.id && r.target === s.id)));
    if (dup) { notes.push([p, 'rejected', 'the graph already has this relationship']); continue; }
    const rel = { id: `rel_${next++}`, source: s.id, target: t.id, type: p.type, subtype: p.subtype, strength: STRENGTH[p.subtype] ?? 0.75, verified: true };
    if (p.year) rel.year = p.year;
    rel.label = p.label || `${p.subtype.replace(/_/g, ' ')}`;
    rel.sources = p.sources;
    newRels.push(rel);
    notes.push([p, 'merged', rel.id]);
  }

  // Crew memberships: the member must be in the graph by now (possibly an artist approved above)
  const crewAdds = new Map(); // crew id → member ids
  for (const p of todo.filter(x => x.kind === 'crew_membership' && decisions.get(x.id) === 'y')) {
    const crew = (fresh.collectives || []).find(c => c.id === p.crewId);
    const m = findArtist(withNew, p.member);
    if (!crew) { notes.push([p, 'pending', `crew ${p.crewId} is no longer in the graph`]); continue; }
    if (!m) { notes.push([p, 'pending', `${p.member} is not in the graph (approve that artist first)`]); continue; }
    if (crew.members.includes(m.id) || (crewAdds.get(crew.id) || []).includes(m.id)) { notes.push([p, 'rejected', `${m.id} is already a member of ${crew.name}`]); continue; }
    crewAdds.set(crew.id, [...(crewAdds.get(crew.id) || []), m.id]);
    notes.push([p, 'merged', `${crew.id}.members += ${m.id}`]);
  }
  const memberCount = g => (g.collectives || []).reduce((n, c) => n + c.members.length, 0);
  const addedMembers = [...crewAdds.values()].flat().length;

  // 3. Write graph.json (textual insertion), then record every decision in the pending file
  if (!DRY && (newArtists.length || newRels.length || addedMembers)) {
    let text = fs.readFileSync(GRAPH_PATH, 'utf8');
    text = insertIntoArray(text, 'artists', newArtists);
    text = insertIntoArray(text, 'relationships', newRels);
    for (const [crewId, ids] of crewAdds) text = appendCrewMembers(text, crewId, ids);
    const check = JSON.parse(text); // never write a file that doesn't parse
    if (check.artists.length !== fresh.artists.length + newArtists.length || check.relationships.length !== fresh.relationships.length + newRels.length ||
        memberCount(check) !== memberCount(fresh) + addedMembers) throw new Error('count check failed; graph.json not written');
    fs.writeFileSync(`${GRAPH_PATH}.tmp`, text);
    fs.renameSync(`${GRAPH_PATH}.tmp`, GRAPH_PATH);
  }
  const now = new Date().toISOString();
  for (const p of todo) {
    const d = decisions.get(p.id);
    const note = notes.find(([q]) => q === p);
    if (d === 'n') Object.assign(p, { status: 'rejected', decidedAt: now });
    else if (d === 'y' && note) Object.assign(p, note[1] === 'merged' ? { status: 'merged', mergedAs: note[2], decidedAt: now } : { status: note[1], note: note[2], decidedAt: now });
  }
  if (!DRY) savePending(pending);

  // 4. Report
  console.log(`\n${bold('Summary')}${DRY ? ' (dry run)' : ''}`);
  newArtists.forEach(a => console.log(`  + artist ${a.id}${a.isLegend ? ' (Verified Architect: in LEGEND_IDS)' : ''}`));
  newRels.forEach(r => console.log(`  + ${r.id}: ${r.source} → ${r.target} ${r.type}/${r.subtype}`));
  for (const [crewId, ids] of crewAdds) console.log(`  + ${crewId} members: ${ids.join(', ')}`);
  notes.filter(([, st]) => st !== 'merged').forEach(([p, st, why]) => console.log(`  · ${p.id} left ${st}: ${why}`));
  const rejected = [...decisions.values()].filter(d => d === 'n').length, skipped = [...decisions.values()].filter(d => d === 's').length;
  console.log(`  ${newArtists.length} artist(s), ${newRels.length} relationship(s) and ${addedMembers} crew member(s) ${DRY ? 'would be merged' : 'merged'}; ${rejected} rejected; ${skipped} skipped${todo.length > decisions.size ? `; ${todo.length - decisions.size} not reviewed` : ''}.`);
  if (!DRY && (newArtists.length || newRels.length || addedMembers)) {
    console.log(`\nNext (CLAUDE.md "Adding Data"): npm run validate, node scripts/audit-wikipedia.js, then in hiphop-tree-frontend`);
    console.log('npm run layout → --use <seed>, bump GRAPH_CACHE_VERSION in App.js, --use again, npm run check-layout. Check with git diff --diff-algorithm=patience.');
  }
}

main().catch(err => { console.error(err.message); process.exit(1); });
