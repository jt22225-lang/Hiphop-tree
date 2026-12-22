// Shared helpers for agents/researcher.js and agents/review.js: reading graph.json and the pending file,
// matching artist names, and the allowed values for proposals.
const fs = require('fs');
const path = require('path');

// Overridable for tests (e.g. review.js on a copy): GRAPH_PATH, PENDING_PATH
const GRAPH_PATH = process.env.GRAPH_PATH || path.join(__dirname, '..', 'graph.json');
const PENDING_PATH = process.env.PENDING_PATH || path.join(__dirname, 'pending-additions.json');
const LEGEND_FILE = path.join(__dirname, '..', '..', 'hiphop-tree-frontend', 'src', 'architect-ids.js');

// The four relationship types, with the subtypes a proposal may use (all already used in graph.json)
const ALLOWED_SUBTYPES = {
  collaborative: ['featured_on', 'produced_by', 'co_produced'],
  mentorship: ['signed_to', 'discovered_by', 'mentored_by', 'influenced'],
  collective: ['member_of', 'co_founded', 'former_member', 'signed_to'],
  familial: ['sibling', 'cousin', 'step_sibling'],
};
const ERAS = ['80s', '90s', '2000s', '2010s', '2020s'];
// US regions (validate-graph.js KNOWN_REGIONS; Toronto and Caribbean are left out on purpose: US only).
// Midwest is for Midwest artists outside the city regions (St. Louis, Kansas City, ...)
const REGIONS = ['East Coast', 'West Coast', 'South', 'Midwest', 'Atlanta', 'Houston', 'Florida', 'New Orleans', 'Chicago', 'Detroit', 'Cleveland', 'Ohio'];
const ROLES = ['rapper', 'producer', 'executive', 'group'];

// Read fresh every time: review.js writes graph.json while the process runs
const loadGraph = () => JSON.parse(fs.readFileSync(GRAPH_PATH, 'utf8'));
const loadPending = () => (fs.existsSync(PENDING_PATH) ? JSON.parse(fs.readFileSync(PENDING_PATH, 'utf8')) : { proposals: [] });
function savePending(data) {
  const tmp = `${PENDING_PATH}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(tmp, PENDING_PATH);
}

// "The Notorious B.I.G." ~ "notorious big"; "A$AP Rocky" ~ "asap rocky"
const normName = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
  .replace(/\$/g, 's').replace(/&/g, ' and ').replace(/^the\s+/, '').replace(/[^a-z0-9]+/g, ' ').trim();
const slugify = s => normName(s).replace(/\s+/g, '-');

function findArtist(graph, nameOrId) {
  const key = String(nameOrId || '').trim();
  return graph.artists.find(a => a.id === key) ||
    graph.artists.find(a => normName(a.name) === normName(key)) ||
    graph.artists.find(a => a.id === slugify(key)) || null;
}

// LEGEND_IDS from the frontend (the one list of Verified Architects), read as text
function legendIds() {
  try {
    const src = fs.readFileSync(LEGEND_FILE, 'utf8');
    const body = src.slice(src.indexOf('new Set(['), src.indexOf('])'));
    return new Set([...body.matchAll(/'([a-z0-9-]+)'/g)].map(m => m[1]));
  } catch { return new Set(); }
}

module.exports = { GRAPH_PATH, PENDING_PATH, ALLOWED_SUBTYPES, ERAS, REGIONS, ROLES, loadGraph, loadPending, savePending, normName, slugify, findArtist, legendIds };
