#!/usr/bin/env node
// ─────────────────────────────────────────────────────────────────────────────
// Artist Research Agent
//
//   node agents/researcher.js "Artist Name"
//
// Researches one hip-hop artist with Claude and records proposed new artists and
// relationships in agents/pending-additions.json. It never edits graph.json:
// agents/review.js is the only thing that merges, and only what you approve.
//
// How it works, in one picture (the "agent loop", written by hand below):
//
//   1. We send Claude the task, the rules and a list of tools it may use.
//   2. Claude answers. Either it is done (stop_reason "end_turn"), or it asks
//      us to run one or more tools (stop_reason "tool_use").
//   3. We run those tools ourselves, here in Node (Claude can't reach your
//      files or the internet on its own; it only asks).
//   4. We send the results back as the next message, and go to step 2.
//
// The loop stops when Claude says it is done, or after 15 tool calls.
// ─────────────────────────────────────────────────────────────────────────────
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const Anthropic = require('@anthropic-ai/sdk');
const { searchWikidata, describeWikidata, fetchWikidataArtistByQid } = require('../lib/wikidata');
const { searchMusicBrainz } = require('../lib/musicbrainz');
const { fetchWikiSummary } = require('../lib/wikipedia');
const { loadGraph, loadPending, savePending, findArtist, normName, slugify, ALLOWED_SUBTYPES, REGIONS, ERAS, ROLES } = require('./graph-utils');

const MODEL = 'claude-sonnet-5-5'; // the current Sonnet
const MAX_TOOL_CALLS = 15;

// ── Logging: a short, readable trace of what the agent is doing ──────────────
const dim = s => `\x1b[2m${s}\x1b[0m`;
const log = {
  step: (n, s) => console.log(`\n\x1b[1m[turn ${n}]\x1b[0m ${s}`),
  think: s => console.log(`  🧠 ${dim(s.replace(/\s+/g, ' ').slice(0, 300))}`),
  say: s => console.log(`  💬 ${s.replace(/\s+/g, ' ').slice(0, 400)}`),
  tool: (name, input) => console.log(`  🔧 ${name}(${JSON.stringify(input).slice(0, 160)})`),
  result: s => console.log(`     ${dim('→ ' + s)}`),
  warn: s => console.log(`  ⚠️  ${s}`),
};

// ── The rules Claude follows (the system prompt) ─────────────────────────────
const SYSTEM = `You research hip-hop artists for HipHopTree, a graph of artists and the relationships between them.
Your job: research the artist you are given and propose NEW artists and relationships that the graph does not have yet.

Rules (they are checked in code too; a proposal that breaks one is rejected and you will be told why):
- US artists only. Propose an artist only if a Wikidata item (country of citizenship or origin: United States of America) or a MusicBrainz entry (country US) that you looked up this run shows it.
- Skip duplicates. Call read_graph before proposing anything: for an artist, check that it is not already in the graph; for a relationship, check both artists and whether they are already connected.
- Every proposal needs at least one source URL, and it must be a URL returned by one of your tools in this run (a Wikipedia article, a Wikidata item, a MusicBrainz page). Never invent or reconstruct a URL.
- No guessing. Propose only what a source you fetched actually states. Give a year only when a source states it; otherwise leave it out. If you are unsure, don't propose.
- Relationship types: collaborative (worked on music together: featured_on, produced_by, co_produced), mentorship (signed_to, discovered_by, mentored_by, influenced; source = the established/older artist, target = the protégé), collective (member_of, co_founded, former_member, signed_to; source = the group or label, target = the member), familial (sibling, cousin, step_sibling).
- A relationship must connect two artists that are in the graph or that you have proposed in this run.
- confidence (0 to 1): how clearly the source states it. 0.9+ explicit statement; 0.7 clear but indirect; below 0.6, don't propose.
- Crews and labels (graph.json "collectives", e.g. G-Unit, TDE, Wu-Tang Clan) are not artists. read_graph tells you when a name is a crew and lists its members. To add an artist to an existing crew, propose kind "crew_membership" (crew + member). A new crew can't be proposed.
- You have ${MAX_TOOL_CALLS} tool calls. Use most of them: don't stop before about ${MAX_TOOL_CALLS - 3} calls unless every lead is checked. Do run search_musicbrainz (it lists members and collaborators), and follow up candidates you come across (producers, collaborators, crews, labels, protégés) with read_graph and a lookup. Several calls can go in one turn.
- Plan: read_graph for the artist, get_wikipedia_summary, search_wikidata with its qid, search_musicbrainz, then read_graph and a source lookup for each candidate, then propose_addition for each one that passes the rules. Every proposal still needs its own source; using the budget never justifies a weak proposal.
- Finish with a short plain-text summary: what you proposed, and what you found but left out (and why).`;

// ── Tool definitions: what Claude sees (name, description, input schema) ─────
const TOOLS = [
  {
    name: 'read_graph',
    description: 'Look up an artist in HipHopTree (graph.json and the pending proposals). With "other", also says whether the two artists are already connected and how. Use it before proposing anything.',
    input_schema: {
      type: 'object',
      properties: {
        artist: { type: 'string', description: 'Artist name or graph id' },
        other: { type: 'string', description: 'Optional second artist, to check for an existing relationship' },
      },
      required: ['artist'],
      additionalProperties: false,
    },
  },
  {
    name: 'search_wikidata',
    description: 'Wikidata. With "name": candidate items (description, instance of, occupations, countries, English Wikipedia title). With "qid" (e.g. from get_wikipedia_summary): that item\'s description and countries plus its relationships (member of, record label, influenced by, relatives, spouse, hometown). Names with namesakes (e.g. "Prodigy") are easier by qid.',
    input_schema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Name to search for' },
        qid: { type: 'string', description: 'A Wikidata item id like Q194220, to list its relationships' },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'search_musicbrainz',
    description: 'MusicBrainz: candidate artists for a name (type, country, area, begin date) and the artist relationships of the best match (member of band, collaboration, ...).',
    input_schema: {
      type: 'object',
      properties: { name: { type: 'string' } },
      required: ['name'],
      additionalProperties: false,
    },
  },
  {
    name: 'get_wikipedia_summary',
    description: 'The intro of an English Wikipedia article (redirects followed), with its URL and Wikidata id.',
    input_schema: {
      type: 'object',
      properties: { title: { type: 'string', description: 'Article title, e.g. "Mobb Deep"' } },
      required: ['title'],
      additionalProperties: false,
    },
  },
  {
    name: 'propose_addition',
    description: 'Record ONE proposed new artist, relationship, or crew membership (an artist joining an existing crew/label) for human review. It is checked against the rules and written to the pending file; graph.json is never touched.',
    input_schema: {
      type: 'object',
      properties: {
        kind: { type: 'string', enum: ['artist', 'relationship', 'crew_membership'] },
        // crew_membership fields
        crew: { type: 'string', description: 'crew_membership: an existing crew/label in the graph (name or id)' },
        member: { type: 'string', description: 'crew_membership: the artist joining it (in the graph or a pending artist proposal)' },
        // artist fields
        name: { type: 'string', description: 'artist: display name' },
        era: { type: 'string', enum: ERAS, description: 'artist: decade they broke through' },
        region: { type: 'string', enum: REGIONS },
        role: { type: 'string', enum: ROLES },
        bio: { type: 'string', description: 'artist: one or two sentences taken from the Wikipedia intro' },
        wikipedia_url: { type: 'string' },
        wikidata_id: { type: 'string' },
        musicbrainz_id: { type: 'string' },
        // relationship fields
        source_artist: { type: 'string', description: 'relationship: source artist (name or id)' },
        target_artist: { type: 'string', description: 'relationship: target artist (name or id)' },
        type: { type: 'string', enum: Object.keys(ALLOWED_SUBTYPES) },
        subtype: { type: 'string', enum: [...new Set(Object.values(ALLOWED_SUBTYPES).flat())] },
        year: { type: 'integer', description: 'relationship: only if a source states it' },
        label: { type: 'string', description: 'relationship: short caption, e.g. "Member of Mobb Deep (1991)"' },
        // both
        sources: { type: 'array', items: { type: 'string' }, description: 'URLs returned by your tools this run' },
        confidence: { type: 'number' },
        evidence: { type: 'string', description: 'What the source says, briefly (quote or paraphrase)' },
      },
      required: ['kind', 'sources', 'confidence', 'evidence'],
      additionalProperties: false,
    },
  },
];

// ── Tool implementations: what actually runs when Claude asks ────────────────
// Everything a tool returns is remembered here, so propose_addition can check that sources and
// "US" evidence really came from this run (the "no guessing" rule, enforced in code).
const seenUrls = new Set();
const usEvidence = new Set(); // wikidata qids / musicbrainz ids shown to be US
const seeUrl = u => { if (u) seenUrls.add(u.replace(/^http:\/\/www\.wikidata\.org\/entity\//, 'https://www.wikidata.org/wiki/')); };

function makeTools(researched) {
  return {
    async read_graph({ artist, other }) {
      const graph = loadGraph(), pending = loadPending();
      const a = findArtist(graph, artist);
      const pendingArtist = pending.proposals.find(p => p.kind === 'artist' && p.status === 'pending' && normName(p.name) === normName(artist));
      const out = { artist, inGraph: !!a, pendingProposal: pendingArtist ? pendingArtist.id : null };
      // Crews and labels (graph.json "collectives") are not artists: report a name match and memberships
      const crew = (graph.collectives || []).find(c => c.id === slugify(artist) || normName(c.name) === normName(artist));
      if (crew) out.collective = { id: crew.id, name: crew.name, members: crew.members, note: 'a crew/label in the graph, not an artist node' };
      if (a) {
        out.id = a.id; out.name = a.name; out.era = a.era; out.region = a.region;
        const rels = graph.relationships.filter(r => r.source === a.id || r.target === a.id);
        out.connections = rels.slice(0, 60).map(r => `${r.source === a.id ? '→' : '←'} ${r.source === a.id ? r.target : r.source} (${r.type}/${r.subtype})`);
        out.connectionCount = rels.length;
        out.memberOfCollectives = (graph.collectives || []).filter(c => c.members.includes(a.id)).map(c => c.name);
      }
      if (other) {
        const b = findArtist(graph, other);
        out.other = { name: other, inGraph: !!b, id: b?.id || null };
        if (a && b) out.existingRelationships = graph.relationships.filter(r => (r.source === a.id && r.target === b.id) || (r.source === b.id && r.target === a.id)).map(r => `${r.id}: ${r.source} → ${r.target} ${r.type}/${r.subtype}`);
        out.pendingRelationships = pending.proposals.filter(p => p.kind === 'relationship' && p.status === 'pending' &&
          [normName(p.source_artist), normName(p.target_artist)].sort().join('|') === [normName(artist), normName(other)].sort().join('|')).map(p => p.id);
      }
      return out;
    },

    async search_wikidata({ name, qid }) {
      if (qid) {
        if (!/^Q\d+$/.test(qid)) throw new Error('qid must look like Q12345');
        const [item] = await describeWikidata([qid]);
        const r = await fetchWikidataArtistByQid(qid);
        seeUrl(`https://www.wikidata.org/wiki/${qid}`);
        if (item?.countries.some(c => /United States/.test(c))) usEvidence.add(qid);
        Object.values(r?.grouped || {}).flat().forEach(v => seeUrl(v.uri));
        return { item, relationships: r?.grouped || {} };
      }
      if (!name) throw new Error('give a name or a qid');
      const items = await searchWikidata(name);
      items.forEach(i => { seeUrl(i.url); if (i.countries.some(c => /United States/.test(c))) usEvidence.add(i.qid); });
      return { name, candidates: items };
    },

    async search_musicbrainz({ name }) {
      const r = await searchMusicBrainz(name);
      r.candidates.forEach(c => { seeUrl(c.url); if (c.country === 'US') usEvidence.add(c.mbid); });
      r.relations.forEach(x => seeUrl(x.url));
      return { name, candidates: r.candidates, relationsOfBestMatch: r.relations.slice(0, 40) };
    },

    async get_wikipedia_summary({ title }) {
      const s = await fetchWikiSummary(title);
      if (!s) return { title, found: false };
      seeUrl(s.url);
      return { found: true, title: s.title, url: s.url, wikidataId: s.wikidataId, disambiguation: s.disambiguation, extract: s.extract.slice(0, 3500) };
    },

    async propose_addition(p) {
      const graph = loadGraph(), pending = loadPending();
      const problems = [];
      const sources = (p.sources || []).filter(u => /^https?:\/\//.test(u));
      if (!sources.length) problems.push('needs at least one source URL');
      const unseen = sources.filter(u => !seenUrls.has(u));
      if (unseen.length) problems.push(`these sources were not returned by any tool this run: ${unseen.join(', ')}`);
      if (typeof p.confidence !== 'number' || p.confidence < 0.6 || p.confidence > 1) problems.push('confidence must be between 0.6 and 1');

      let record;
      if (p.kind === 'artist') {
        if (!p.name) problems.push('artist needs a name');
        if (p.name && findArtist(graph, p.name)) problems.push(`"${p.name}" is already in the graph`);
        if (p.name && pending.proposals.some(x => x.kind === 'artist' && x.status === 'pending' && normName(x.name) === normName(p.name))) problems.push(`"${p.name}" is already a pending proposal`);
        if (!(usEvidence.has(p.wikidata_id) || usEvidence.has(p.musicbrainz_id))) problems.push('no US evidence: give the wikidata_id or musicbrainz_id of a lookup this run that showed the United States');
        for (const f of ['era', 'region', 'role', 'bio']) if (!p[f]) problems.push(`artist needs ${f}`);
        record = { kind: 'artist', name: p.name, suggestedId: slugify(p.name || ''), era: p.era, region: p.region, role: p.role, bio: p.bio,
          wikipediaUrl: p.wikipedia_url || null, wikidataId: p.wikidata_id || null, musicbrainzId: p.musicbrainz_id || null };
      } else if (p.kind === 'relationship') {
        const allowed = ALLOWED_SUBTYPES[p.type];
        if (!allowed) problems.push('type must be collaborative, mentorship, collective or familial');
        else if (!allowed.includes(p.subtype)) problems.push(`subtype for ${p.type} must be one of: ${allowed.join(', ')}`);
        const known = n => findArtist(graph, n) || pending.proposals.find(x => x.kind === 'artist' && x.status === 'pending' && normName(x.name) === normName(n));
        for (const side of ['source_artist', 'target_artist']) if (!p[side] || !known(p[side])) problems.push(`${side} "${p[side]}" is neither in the graph nor a pending artist proposal`);
        const a = findArtist(graph, p.source_artist || ''), b = findArtist(graph, p.target_artist || '');
        if (a && b && graph.relationships.some(r => r.type === p.type && ((r.source === a.id && r.target === b.id) || (r.source === b.id && r.target === a.id)))) problems.push('the graph already has this relationship type between these two');
        const key = [normName(p.source_artist), normName(p.target_artist)].sort().join('|');
        if (pending.proposals.some(x => x.kind === 'relationship' && x.status === 'pending' && x.type === p.type && [normName(x.source_artist), normName(x.target_artist)].sort().join('|') === key)) problems.push('already a pending proposal');
        if (p.year != null && (p.year < 1970 || p.year > new Date().getFullYear())) problems.push('year out of range');
        record = { kind: 'relationship', source_artist: p.source_artist, target_artist: p.target_artist, type: p.type, subtype: p.subtype,
          year: p.year ?? null, label: p.label || null };
      } else if (p.kind === 'crew_membership') {
        const crew = (graph.collectives || []).find(c => c.id === p.crew || c.id === slugify(p.crew || '') || normName(c.name) === normName(p.crew));
        const member = findArtist(graph, p.member || '');
        const pendingMember = !member && pending.proposals.find(x => x.kind === 'artist' && x.status === 'pending' && normName(x.name) === normName(p.member));
        if (!crew) problems.push(`"${p.crew}" is not a crew/label in the graph (new crews can't be proposed)`);
        if (!member && !pendingMember) problems.push(`member "${p.member}" is neither in the graph nor a pending artist proposal`);
        if (crew && member && crew.members.includes(member.id)) problems.push(`${member.id} is already a member of ${crew.name}`);
        if (crew && pending.proposals.some(x => x.kind === 'crew_membership' && x.status === 'pending' && x.crewId === crew.id && normName(x.member) === normName(p.member))) problems.push('already a pending proposal');
        record = { kind: 'crew_membership', crewId: crew?.id || null, crew: crew?.name || p.crew, member: member ? member.id : p.member };
      } else problems.push('kind must be artist, relationship or crew_membership');

      if (problems.length) { const e = new Error(`Rejected: ${problems.join('; ')}`); e.rejected = true; throw e; }
      const proposal = { id: `p_${Date.now().toString(36)}_${pending.proposals.length + 1}`, status: 'pending', researched: researched,
        proposedAt: new Date().toISOString(), model: MODEL, ...record, sources, confidence: p.confidence, evidence: p.evidence };
      pending.proposals.push(proposal);
      savePending(pending);
      return { recorded: proposal.id };
    },
  };
}

// ── The agent loop ───────────────────────────────────────────────────────────
async function main() {
  const artist = process.argv.slice(2).join(' ').trim();
  if (!artist) { console.error('Usage: node agents/researcher.js "Artist Name"'); process.exit(1); }

  const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment (.env loaded above)
  const tools = makeTools(artist);

  // The conversation so far. The API keeps no memory between requests, so we resend all of it every time.
  const messages = [{ role: 'user', content: `Research this artist and propose additions: ${artist}` }];
  let toolCalls = 0, turn = 0;
  const before = loadPending().proposals.length;
  console.log(`🎤 Researching "${artist}" with ${MODEL} (max ${MAX_TOOL_CALLS} tool calls)`);

  while (true) {
    turn++;
    const outOfBudget = toolCalls >= MAX_TOOL_CALLS;

    // STEP 1 — send the whole conversation, the rules and the tool list to Claude.
    const response = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      system: SYSTEM,
      tools: TOOLS,
      // Once the budget is spent, "none" lets Claude answer only in words: it must wrap up.
      tool_choice: outOfBudget ? { type: 'none' } : { type: 'auto' },
      // Thinking is on by default; "summarized" returns a short summary of it so the log can show it.
      thinking: { type: 'adaptive', display: 'summarized' },
      output_config: { effort: 'medium' }, // a good level for multistep tool use
      // If a safety check declines the request, the API retries it on a fallback model in the same call
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      messages,
    });

    // STEP 2 — look at what came back: Claude's thoughts, words, and any tool requests.
    log.step(turn, `stop_reason: ${response.stop_reason}`);
    for (const block of response.content) {
      if (block.type === 'thinking' && block.thinking) log.think(block.thinking);
      if (block.type === 'text' && block.text.trim()) {
        if (response.stop_reason === 'tool_use') log.say(block.text);
        else console.log(`\n${block.text.trim()}`); // the final summary, in full
      }
      if (block.type === 'fallback') log.warn(`${block.from.model} declined; ${block.to.model} continued`);
    }

    // Keep Claude's reply in the conversation exactly as it came (thinking blocks included).
    messages.push({ role: 'assistant', content: response.content });

    if (response.stop_reason === 'refusal') { log.warn(`refused: ${response.stop_details?.explanation || 'no details'}`); break; }
    if (response.stop_reason === 'max_tokens') { log.warn('reply hit max_tokens; stopping'); break; }
    // Done: Claude answered without asking for a tool.
    if (response.stop_reason !== 'tool_use') break;

    // STEP 3 — run every tool Claude asked for, here in Node.
    const results = [];
    for (const call of response.content.filter(b => b.type === 'tool_use')) {
      log.tool(call.name, call.input);
      if (toolCalls >= MAX_TOOL_CALLS) {
        results.push({ type: 'tool_result', tool_use_id: call.id, is_error: true, content: 'Tool budget exhausted: no more tool calls. Write your final summary.' });
        log.result('skipped: budget exhausted');
        continue;
      }
      toolCalls++;
      try {
        const output = await tools[call.name](call.input);
        const text = JSON.stringify(output);
        log.result(text.slice(0, 140) + (text.length > 140 ? '…' : ''));
        results.push({ type: 'tool_result', tool_use_id: call.id, content: `${text}\n(tool calls used: ${toolCalls}/${MAX_TOOL_CALLS})` });
      } catch (err) {
        // A failed tool is reported back to Claude (is_error), so it can adjust instead of crashing the run.
        log.result(`error: ${err.message}`);
        results.push({ type: 'tool_result', tool_use_id: call.id, is_error: true, content: `${err.message}\n(tool calls used: ${toolCalls}/${MAX_TOOL_CALLS})` });
      }
    }

    // STEP 4 — send all the results back in ONE user message, then loop to step 1.
    messages.push({ role: 'user', content: results });
  }

  const added = loadPending().proposals.slice(before);
  console.log(`\n✅ Done: ${turn} turns, ${toolCalls} tool calls, ${added.length} new proposal(s) in agents/pending-additions.json`);
  const describe = p => p.kind === 'artist' ? `artist: ${p.name}` : p.kind === 'crew_membership' ? `crew: ${p.member} joins ${p.crew}`
    : `${p.source_artist} → ${p.target_artist} (${p.type}/${p.subtype}${p.year ? ', ' + p.year : ''})`;
  added.forEach(p => console.log(`   ${p.id}  ${describe(p)}  conf ${p.confidence}`));
  console.log('   Review with: node agents/review.js');
}

main().catch(err => {
  if (err instanceof Anthropic.AuthenticationError) console.error('Authentication failed: set ANTHROPIC_API_KEY in hiphop-tree-backend/.env');
  else if (err instanceof Anthropic.RateLimitError) console.error('Rate limited by the Anthropic API; try again in a minute');
  else if (err instanceof Anthropic.APIError) console.error(`Anthropic API error ${err.status}: ${err.message}`);
  else console.error(err);
  process.exit(1);
});
