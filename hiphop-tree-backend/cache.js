/**
 * cache.js — two-layer stale-while-revalidate cache
 *
 * Layer 1: in-process memory (Map, 7-day TTL, LRU size cap). Always on, so a Supabase outage
 *          degrades to memory instead of no cache at all.
 * Layer 2: Supabase artist_cache table (see supabase-schema.sql). Survives restarts and deploys.
 *          Disabled when SUPABASE_URL / SUPABASE_ANON_KEY are absent.
 *
 * Keys: artist id for bio/Wikidata rows, lowercased name for image rows.
 * stale_at (7 days) marks when a row should be refreshed in the background; the row is still served.
 * Callers must only store successful upstream answers, never failures.
 */

const { createClient } = require('@supabase/supabase-js');

const STALE_DAYS = 7;
const MEMORY_TTL_MS = STALE_DAYS * 86_400 * 1000;
const MEMORY_MAX_ENTRIES = 2000; // one row per graph artist (237), with headroom
const ERROR_LOG_INTERVAL_MS = 60 * 1000;
// Lookups for names outside graph.json: memory only, short-lived and capped, so arbitrary request
// input can neither reach Supabase nor push real artists out of the main memory layer
const TRANSIENT_TTL_MS = 60 * 60 * 1000;
const TRANSIENT_MAX_ENTRIES = 500;

// ── Layer 1: memory ─────────────────────────────────────────
const memory = new Map(); // key → { row, expiresAt }; Map order doubles as LRU order

function memoryGet(key) {
  const entry = memory.get(key);
  if (!entry) return null;
  memory.delete(key);
  if (Date.now() > entry.expiresAt) return null;
  memory.set(key, entry); // most recently used goes last
  return entry.row;
}

function memorySet(key, row) {
  memory.delete(key);
  memory.set(key, { row, expiresAt: Date.now() + MEMORY_TTL_MS });
  while (memory.size > MEMORY_MAX_ENTRIES) memory.delete(memory.keys().next().value);
}

// ── Transient layer: names that are not graph artists ───────
const transient = new Map(); // key → { row, expiresAt }; LRU order, hard cap TRANSIENT_MAX_ENTRIES

function getTransient(key, field) {
  const entry = transient.get(key);
  if (!entry) return null;
  transient.delete(key);
  if (Date.now() > entry.expiresAt) return null;
  transient.set(key, entry);
  return field && entry.row[field] == null ? null : withLayer(entry.row, 'transient');
}

function setTransient(key, name, fields) {
  const previous = transient.get(key)?.row || {};
  transient.delete(key);
  transient.set(key, { row: { ...previous, id: key, name, ...fields }, expiresAt: Date.now() + TRANSIENT_TTL_MS });
  while (transient.size > TRANSIENT_MAX_ENTRIES) transient.delete(transient.keys().next().value);
}

const cacheSizes = () => ({ memory: memory.size, transient: transient.size });

// ── Rate-limited Supabase error logging ─────────────────────
// One line per minute per kind, with a count of what was suppressed in between
const errorLog = {};
function logSupabaseError(kind, message) {
  const now = Date.now();
  const state = errorLog[kind] || (errorLog[kind] = { lastAt: 0, suppressed: 0 });
  if (now - state.lastAt < ERROR_LOG_INTERVAL_MS) { state.suppressed++; return; }
  const extra = state.suppressed ? ` (${state.suppressed} more since last report)` : '';
  console.warn(`[CACHE] Supabase ${kind} error: ${message}${extra}`);
  state.lastAt = now;
  state.suppressed = 0;
}

// ── Layer 2: Supabase ───────────────────────────────────────
let _supabase = null;
function getClient() {
  if (_supabase) return _supabase;

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key || url === 'your_supabase_project_url_here' || key === 'your_supabase_anon_key_here') {
    return null; // Supabase layer off; memory layer still works
  }

  try {
    _supabase = createClient(url, key);
    console.log('[CACHE] ✅ Supabase connected');
  } catch (e) {
    logSupabaseError('init', e.message);
    return null;
  }
  return _supabase;
}

/**
 * Read a cached row. Returns the row (with a non-enumerable `layer` of 'memory' or 'supabase'),
 * or null on a miss.
 * @param {string} nameKey — cache key (graph artist id; see lib/cache-key.js)
 * @param {string} [field] — the column the caller needs. A memory row written by another route may
 *   lack it, so in that case Supabase is asked and the two rows are merged.
 */
async function getCached(nameKey, field) {
  const fromMemory = memoryGet(nameKey);
  if (fromMemory && (!field || fromMemory[field] != null)) return withLayer(fromMemory, 'memory');

  const sb = getClient();
  if (!sb) return fromMemory ? withLayer(fromMemory, 'memory') : null;
  try {
    const { data, error } = await sb.from('artist_cache').select('*').eq('id', nameKey).maybeSingle();
    if (error) { logSupabaseError('read', error.message); return fromMemory ? withLayer(fromMemory, 'memory') : null; }
    if (!data) return fromMemory ? withLayer(fromMemory, 'memory') : null;
    // Supabase has every column; memory may hold newer values whose Supabase write is still in flight
    const merged = { ...data, ...definedFields(fromMemory) };
    memorySet(nameKey, merged);
    return withLayer(merged, 'supabase');
  } catch (e) {
    logSupabaseError('read', e.message);
    return fromMemory ? withLayer(fromMemory, 'memory') : null;
  }
}

function definedFields(row) {
  return Object.fromEntries(Object.entries(row || {}).filter(([, value]) => value != null));
}

function withLayer(row, layer) {
  const copy = { ...row };
  Object.defineProperty(copy, 'layer', { value: layer, enumerable: false });
  return copy;
}

/**
 * Write / update a cached row: memory immediately, Supabase in the same call.
 * @param {string} nameKey — cache key
 * @param {string} name    — display name
 * @param {object} fields  — any of: { image_url, bio, wikidata, wikidata_id }
 */
async function setCached(nameKey, name, fields) {
  const updated_at = new Date().toISOString();
  const stale_at = new Date(Date.now() + MEMORY_TTL_MS).toISOString();
  const previous = memory.get(nameKey)?.row || {};
  memorySet(nameKey, { ...previous, id: nameKey, name, updated_at, stale_at, ...fields });

  const sb = getClient();
  if (!sb) return;
  try {
    const { error } = await sb
      .from('artist_cache')
      .upsert({ id: nameKey, name, updated_at, stale_at, ...fields }, { onConflict: 'id' });
    if (error) logSupabaseError('write', error.message);
  } catch (e) {
    logSupabaseError('write', e.message);
  }
}

/**
 * Returns true if the cached row has passed stale_at and should be refreshed in the background.
 */
function isStale(row) {
  if (!row || !row.stale_at) return true;
  return new Date(row.stale_at) < new Date();
}

module.exports = { getCached, setCached, isStale, getTransient, setTransient, cacheSizes, TRANSIENT_MAX_ENTRIES };
