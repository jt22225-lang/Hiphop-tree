import React, { useEffect, useRef, useState } from 'react';
import cytoscape from 'cytoscape';
// Precomputed "All" layout (npm run layout, then npm run layout -- --use <seed>)
import DEFAULT_LAYOUT from './layout-positions.json';
// Hidden artists: shared with scripts/check-layout.js, which checks the layout covers every visible artist
import HIDDEN_IDS from './hidden-artist-ids.json';
// Verified Architects: one list shared with App.js (Deep Cut detection) and Sidebar.js
import { LEGEND_IDS } from './architect-ids';
// Outer-ring producers: one list shared with any script that needs it
import { PRODUCER_PERIMETER_IDS } from './producer-ids';
// Colours, widths and sizes shared with the legend bar and popover (GraphLegend.js)
import {
  LEGEND_GOLD, PRODUCER_COLOR, DEEP_CUT_COLOR, FALLBACK_EDGE_COLOR, TYPE_COLORS, ERA_COLORS, NODE_SIZE,
  NODE_KINDS, PULSE, OVERLAY, OVERVIEW, EDGE, LABELS, edgeWidth, cyStylesheet,
} from './graph-styles';

// An artist plus the lines on screen and the artists at their other ends (a connection filter hides the
// other types; those don't count as neighbours)
const visibleNeighbourhood = node => {
  const lines = node.connectedEdges().not('.filtered-out');
  return node.union(lines).union(lines.connectedNodes());
};

// Faded nodes (selection, hover, collective focus) lose their glow: the Architect pulse is an animated
// override, so stop it and drop it on those nodes; the stylesheet then keeps their overlay at 0
const FADED = '.faded, .hover-faded, .collective-dim';
const quietFadedGlows = cy => {
  if (!OVERLAY.quietWhenFaded) return;
  // only the Architects that are faded AND still carry the animated glow: touching the rest on every
  // hover cost a style pass for nothing
  const glowing = cy.nodes('[?isLegend]').filter(FADED).filter(n => n.animated() || n.numericStyle('overlay-opacity') > 0);
  if (glowing.length) glowing.stop(true).removeStyle('overlay-opacity');
};

// Cola (the physics layout) is only needed when the shipped positions can't be used, so it is its own
// chunk, downloaded then. Registered once: cytoscape throws if the same extension is registered twice.
let colaPromise = null;
const loadCola = () => {
  if (!colaPromise) {
    colaPromise = import('cytoscape-cola').then(m => { try { cytoscape.use(m.default); } catch { /* already registered */ } });
    colaPromise.catch(() => { colaPromise = null; });
  }
  return colaPromise;
};

// ── Legend / Verified Architects ────────────────────────────
// LEGEND_IDS (src/architect-ids.js): gravity wells in the simulation — all edges connecting to them
// are shorter, pulling collaborators into orbit.

// Run fn in a new task, after anything waiting (input, paint). A message, not setTimeout(0): nested timeouts
// wait at least 4 ms each, which adds up over ~100 slices.
const yieldChannel = typeof MessageChannel !== 'undefined' ? new MessageChannel() : null;
const yieldQueue = [];
if (yieldChannel) yieldChannel.port1.onmessage = () => { const fn = yieldQueue.shift(); if (fn) fn(); };
const yieldThen = fn => {
  if (!yieldChannel) { setTimeout(fn, 0); return; }
  yieldQueue.push(fn);
  yieldChannel.port2.postMessage(0);
};

// On-screen arrowheads: model size of a collaboration line's arrowhead (Cytoscape's formula, width 8)
const ARROW_MODEL_PX = Math.max(Math.pow(8 * 13.37, 0.9), 29) * EDGE.arrowScale;

const MIN_SIZE     = NODE_SIZE.min;
const LEGEND_BOOST = NODE_SIZE.legendBoost;

// ── Producer Perimeter ───────────────────────────────────────
// PRODUCER_PERIMETER_IDS (src/producer-ids.js): Architects + producers, pinned on the outer ring as
// gravity wells around the rappers. All nodes stay draggable.


// ── Hidden Artists ───────────────────────────────────────────
// Temporary exclusions — artists not yet ready for display, listed in src/hidden-artist-ids.json
// (nines and knucks: UK artists, pending the UK expansion). Un-hiding one needs a new layout:
// npm run layout, then npm run layout -- --use <seed> (the build warns until then).
const HIDDEN_ARTIST_IDS = new Set(HIDDEN_IDS);

// ── Radial Timeline — Epoch System ──────────────────────────
// Each era maps to a target radius band in model space.
// Pre-positioning artists here gives Cola a timeline-aware
// starting state; physics still runs to optimize clustering.
//
//   Genesis        0–800   (1979–89)
//   Golden Era   801–1800  (1990–99)
//   Blog Era    1801–2800  (2000–09)
//   Streaming   2801–4500  (2010–)
//
const EPOCH_RADII = {
  '80s':   500,
  '90s':   1300,
  '2000s': 2300,
  '2010s': 3600,
  '2020s': 3600,
  default: 2300,
};

// Ring boundaries drawn as concentric dashed lines on the background canvas
const EPOCH_RING_DEFS = [
  { boundary: 800,  color: ERA_COLORS['80s'], label: 'The Genesis',    years: '1979–89' },
  { boundary: 1800, color: ERA_COLORS['90s'], label: 'The Golden Era', years: '1990–99' },
  { boundary: 2800, color: ERA_COLORS['2000s'], label: 'The Blog Era',   years: '2000–09' },
  { boundary: 4500, color: ERA_COLORS['2010s'], label: 'Streaming Era',  years: '2010–' },
];

// ── Precomputed layout ───────────────────────────────────────
// The "All" graph starts from positions computed once by npm run layout and shipped in the bundle,
// so no visitor waits for the ~4 s WebCoLa run. Used only when the file is for this graph cache
// version and has a finite position for every node; otherwise Cola runs exactly as before.
// The old per-browser saved layout (localStorage) is gone; its leftover entry is removed once.
const OLD_POSITIONS_KEY = 'hiphoptree-layout-positions';
try { localStorage.removeItem(OLD_POSITIONS_KEY); } catch { /* storage blocked */ }

function precomputedPositions(version, nodeIds) {
  // The layout generator builds with this flag so it gets a real Cola run, not the stored layout
  if (process.env.REACT_APP_IGNORE_PRECOMPUTED_LAYOUT === 'true') return null;
  const layout = DEFAULT_LAYOUT;
  if (!layout || layout.graphCacheVersion !== version || !layout.positions) return null;
  for (const id of nodeIds) {
    const p = layout.positions[id];
    if (!Array.isArray(p) || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
  }
  return layout.positions;
}

// The graph itself mounts at once with the shipped positions; without them, once Cola has loaded
export default function GraphView(props) {
  const { data, layoutVersion } = props;
  const shipped = !!precomputedPositions(layoutVersion, data.artists.map(a => a.id).filter(id => !HIDDEN_ARTIST_IDS.has(id)));
  const [colaReady, setColaReady] = useState(false);
  useEffect(() => {
    if (shipped || colaReady) return undefined;
    let cancelled = false;
    loadCola().catch(() => loadCola()).then(() => { if (!cancelled) setColaReady(true); })
      .catch(e => console.error('Could not load the layout engine', e));
    return () => { cancelled = true; };
  }, [shipped, colaReady]);
  return shipped || colaReady ? <GraphCanvas {...props} /> : null;
}

function GraphCanvas({
  data,
  filter,
  artistImages,
  onNodeSelect,
  cyRef,
  activeYear,          // ← History Slider year
  deepCutIds,          // ← Set<string> of "Deep Cut" artist IDs
  focusedCollective,   // ← collective ID string | null  (Label Focus mode)
  onCollectiveReset,   // ← called when user taps the background to exit focus
  onLinkAudio,         // ← (audioMeta | null) => void — Sonic Link callback
  onLayoutComplete,    // ← callback when Cola layout finishes
  layoutVersion,       // ← graph cache version; the precomputed layout is used only for the same one
}) {
  const containerRef         = useRef(null);
  const cyInstance           = useRef(null);
  const artistImagesRef      = useRef(artistImages); // latest images, re-applied after a rebuild
  const firstLayoutDoneRef   = useRef(false);        // first layout settled → images may be applied
  const pulseRef             = useRef(null);
  const mentorFlowRef        = useRef(null);   // rAF handle for marching ants
  const dashOffsetRef        = useRef(0);       // persists offset across restarts
  const activeMentorEdgesRef = useRef(null);
  const hoverClearRef        = useRef(null);    // deferred hover clear (see the hover handlers)
  const moveStopRef          = useRef(null);    // pending "view stopped moving" timer (photos back)
  const photoQueueRef        = useRef(null);    // the photo queue of the current Cytoscape instance (applyImages)
  const updateLabelsRef      = useRef(null);    // re-run the label collision pass (the filter changes neighbourhoods)

  // ── Colored-initial canvas avatar ────────────────────────
  // Like a 45rpm label with the artist initial stamped on it —
  // rendered in the era/role color so the fallback still carries
  // visual meaning. Used by both the onError handler and as the
  // default for any node that never gets a real photo.
  const makeInitialAvatar = (label, color, size = 120) => {
    const canvas  = document.createElement('canvas');
    canvas.width  = size;
    canvas.height = size;
    const ctx     = canvas.getContext('2d');

    // Background circle
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();

    // Dark inner ring (subtle depth)
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth   = size * 0.04;
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2 - 4, 0, Math.PI * 2);
    ctx.stroke();

    // Initial letter
    const initial  = (label || '?').charAt(0).toUpperCase();
    const fontSize = Math.round(size * 0.45);
    ctx.fillStyle  = 'rgba(255,255,255,0.92)';
    ctx.font       = `700 ${fontSize}px "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign  = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor  = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur   = size * 0.08;
    ctx.fillText(initial, size / 2, size / 2);

    return canvas.toDataURL('image/png');
  };

  // ── Image application ────────────────────────────────────
  // Probe each cached URL with a real Image() object.
  // On success → apply as Cytoscape background-image.
  // On failure → generate a role-colored initial avatar via canvas
  //              so no node ever shows a broken state.
  // Images go on once the first layout has settled (the graph is invisible before that, so styling
  // them earlier only slows the layout), and again after every rebuild (filter change), which
  // creates fresh nodes that would otherwise fall back to the grey placeholder.
  const applyImages = (cy, images) => {
    if (!cy || cy.destroyed()) return;
    // Photos arrive one by one; each application restyles the photographed nodes and redraws the whole
    // graph, so they go on at most every OVERVIEW.photoEveryMs, up to OVERVIEW.photosPerFlush at a time.
    // One queue per Cytoscape instance, and each photo is loaded and applied once: App passes every
    // image so far on each batch response, and re-applying them all (each call with its own timer) meant
    // ~17 full redraws at 500 artists.
    let q = photoQueueRef.current;
    if (!q || q.cy !== cy) q = photoQueueRef.current = { cy, seen: new Map(), pending: [], timer: null, last: 0 };
    const flush = () => {
      q.timer = null;
      if (cy.destroyed()) { q.pending = []; return; }
      // Staged start still measuring (drawing paused): keep its first frame lean, apply after it
      if (cy.batching()) { q.timer = setTimeout(() => requestAnimationFrame(flush), 100); return; }
      q.last = performance.now();
      const batch = q.pending.splice(0, OVERVIEW.photosPerFlush);
      if (batch.length) cy.batch(() => batch.forEach(([node, d]) => node.data(d)));
      if (q.pending.length) q.timer = setTimeout(() => requestAnimationFrame(flush), OVERVIEW.photoEveryMs);
    };
    const queue = (node, d) => {
      q.pending.push([node, d]);
      if (!q.timer) q.timer = setTimeout(() => requestAnimationFrame(flush), Math.max(0, OVERVIEW.photoEveryMs - (performance.now() - q.last)));
    };
    Object.entries(images).forEach(([id, url]) => {
      if (!url || q.seen.get(id) === url) return;
      q.seen.set(id, url);
      const node = cy.$(`#${id}`);
      if (!node.length) return;

      const img = new window.Image();
      img.crossOrigin = 'anonymous';

      // Photos go on as data, read by the stylesheet (node[photo], node[?photoOk]). Never node.style():
      // a bypass beats every stylesheet rule, which hid the selected ring on every photo node.
      img.onload = () => {
        if (cy.destroyed()) return; // a rebuild replaced this instance while the image loaded
        queue(node, { photo: url, photoOk: true });
      };

      img.onerror = () => {
        if (cy.destroyed()) return;
        // Bulletproof fallback: stamp the initial onto a role-colored disc
        queue(node, { photo: makeInitialAvatar(node.data('label'), node.data('color')) });
      };

      img.src = url;
    });
  };

  useEffect(() => {
    artistImagesRef.current = artistImages;
    if (firstLayoutDoneRef.current) applyImages(cyInstance.current, artistImages);
  }, [artistImages]); // eslint-disable-line

  // ── Marching Ants helper ─────────────────────────────────
  // Extracted so both the main rebuild and the collective-focus
  // effect can (re)start the animation on any subset of edges.
  // dashOffsetRef persists offset across calls so there's no jump.
  const startMarchingAnts = (edges) => {
    if (mentorFlowRef.current) { cancelAnimationFrame(mentorFlowRef.current); mentorFlowRef.current = null; }
    if (!edges || !edges.length) return;
    activeMentorEdgesRef.current = edges;
    let lastDashTime = 0;
    const DASH_MS    = 1000 / 18;  // ~18fps — gentle on CPU
    // Every step restyles these lines and redraws the whole graph, so step only when it can be seen:
    // a dash at least OVERVIEW.antsMinDashPx long on screen (at the fitted overview it is ~0.2px), the tab
    // visible, and no reduced-motion preference (the dashes stay, still)
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const visible = () => {
      const cy = edges.cy();
      // (not while drawing is paused for the staged start: nothing would show, the restyle still cost)
      return !cy.destroyed() && !cy.batching() && !document.hidden && !reducedMotion?.matches
        && cy.zoom() * EDGE.mentorDash[0] >= OVERVIEW.antsMinDashPx;
    };
    const animateDash = (timestamp) => {
      if (!mentorFlowRef.current) return;
      if (timestamp - lastDashTime >= DASH_MS && visible()) {
        dashOffsetRef.current -= 2;
        lastDashTime = timestamp;
        activeMentorEdgesRef.current?.style('line-dash-offset', dashOffsetRef.current);
      }
      mentorFlowRef.current = requestAnimationFrame(animateDash);
    };
    mentorFlowRef.current = requestAnimationFrame(animateDash);
  };

  // ── Year-based edge fading (no graph rebuild required) ───
  // Like a time-lapse of the tree: edges outside the active
  // year window fade to near-invisible, keeping the layout
  // stable while showing who was connected at a given moment.
  useEffect(() => {
    const cy = cyInstance.current;
    if (!cy || activeYear == null) return;

    // Only the lines whose state changes, in one batch: a slider step usually changes a few dozen of ~1,400
    const toFade = [], toShow = [];
    cy.edges().forEach(edge => {
      const year = edge.data('year');
      if (!year) return;
      const fade = year > activeYear;
      if (fade !== edge.hasClass('year-faded')) (fade ? toFade : toShow).push(edge);
    });
    if (!toFade.length && !toShow.length) return;
    cy.batch(() => {
      cy.collection(toFade).addClass('year-faded');
      cy.collection(toShow).removeClass('year-faded');
    });
  }, [activeYear]);

  // ── Deep Cut node purple ring (no graph rebuild) ─────────
  // When deepCutIds changes, update node border colors live.
  useEffect(() => {
    const cy = cyInstance.current;
    if (!cy || !deepCutIds) return;

    cy.nodes().forEach(node => {
      const id = node.id();
      if (deepCutIds.has(id)) {
        node.addClass('deep-cut');
      } else {
        node.removeClass('deep-cut');
      }
    });
  }, [deepCutIds]);

  // ── Collective / Label Focus ─────────────────────────────
  // When the user clicks a collective badge in the Sidebar:
  //   • All non-member nodes/edges → 0.07 opacity (dim)
  //   • Member nodes → glow pulse + orange overlay
  //   • Member edges → full opacity (incl. marching ants)
  //   • Camera → animate-fit to frame the collective
  // Reset: tap background or same badge again → clear all classes.
  //
  // Think of it like a label showcase at a record fair:
  // the spotlight hits only the table you clicked; everything
  // else fades to background noise.
  useEffect(() => {
    const cy = cyInstance.current;
    if (!cy || !data) return;

    // ── Reset ───────────────────────────────────────────────
    if (!focusedCollective) {
      cy.batch(() => cy.elements().removeClass('collective-dim collective-glow'));
      // Restore full mentor-edge marching ants
      startMarchingAnts(cy.edges('[?isMentorEdge]').not('.filtered-out'));
      return;
    }

    // ── Find the collective ─────────────────────────────────
    const collective = data.collectives?.find(c => c.id === focusedCollective);
    if (!collective) return;
    const memberIds = new Set(collective.members || []);

    // ── Dim / glow, one batched pass over collections ───────
    // Nodes: members glow, the rest dim. Edges: "in the collective" if at least one endpoint is a
    // member, so you see the label's outward connections in context (one hop beyond).
    const members = cy.nodes().filter(n => memberIds.has(n.id()));
    const memberEdges = members.connectedEdges();
    const inside = members.union(memberEdges);
    cy.batch(() => {
      inside.removeClass('collective-dim').addClass('collective-glow');
      cy.elements().not(inside).removeClass('collective-glow').addClass('collective-dim');
    });
    quietFadedGlows(cy);

    // ── Selective marching ants — only within the collective ─
    const collectiveMentorEdges = memberEdges.filter('[?isMentorEdge]').not('.filtered-out');
    if (collectiveMentorEdges.length > 0) startMarchingAnts(collectiveMentorEdges);

    // ── Frame the collective ─────────────────────────────────
    // Zoom out just enough to see all members + a comfortable
    // 80px margin so nothing gets clipped at the screen edge.
    if (members.length > 0) {
      cy.animate(
        { fit: { eles: members, padding: 80 } },
        { duration: 750, easing: 'ease-in-out' },
      );
    }
  }, [focusedCollective, data]); // eslint-disable-line

  // ── Full rebuild when the data changes (a connection filter no longer rebuilds: see below) ──
  useEffect(() => {
    if (!data || !containerRef.current) return;

    // Stop all running animations before rebuilding
    if (pulseRef.current)      { clearInterval(pulseRef.current);           pulseRef.current      = null; }
    if (mentorFlowRef.current) { cancelAnimationFrame(mentorFlowRef.current); mentorFlowRef.current = null; }

    // ── Degree centrality ──────────────────────────────────
    const degrees = {};
    data.artists.forEach(a => { degrees[a.id] = 0; });
    data.relationships.forEach(r => {
      degrees[r.source] = (degrees[r.source] || 0) + 1;
      degrees[r.target] = (degrees[r.target] || 0) + 1;
    });
    const maxDeg = Math.max(...Object.values(degrees), 1);

    // ── Collective hub identification ───────────────────────
    // Any artist whose ID matches a collective ID is a hub node
    // (e.g. 'griselda', 'tde', 'roc-a-fella') — rendered at 120px
    // so the label cluster is instantly legible at any zoom level.
    const collectiveIds = new Set((data.collectives || []).map(c => c.id));

    const getSize = id => {
      if (collectiveIds.has(id)) return NODE_SIZE.hub;   // collective hub: 80px fixed plate
      // No MAX_SIZE cap — high-degree nodes breathe freely up to 40px above base
      const base = Math.round(MIN_SIZE + ((degrees[id] || 0) / maxDeg) * NODE_SIZE.degreeRange);
      return LEGEND_IDS.has(id) ? base + LEGEND_BOOST : base;
    };

    // ── Build elements ─────────────────────────────────────
    const elements = [];

    data.artists.forEach(a => {
      // Skip hidden artists (e.g., pending UK expansion)
      if (HIDDEN_ARTIST_IDS.has(a.id)) return;

      const size       = getSize(a.id);
      const isLegend   = a.isLegend === true || LEGEND_IDS.has(a.id);
      const isDeepCut  = deepCutIds?.has(a.id) || false;
      const isProducer = PRODUCER_PERIMETER_IDS.has(a.id);
      const isHub      = collectiveIds.has(a.id);
      const weight     = a.weight ?? 1;
      elements.push({
        data: {
          id:         a.id,
          label:      a.name,
          // Shown under the node; Verified Architects get a glyph when the design uses one
          displayLabel: isLegend && NODE_KINDS.architect.glyph ? `${NODE_KINDS.architect.glyph} ${a.name}` : a.name,
          era:        a.era,
          region:     a.region,
          color:      isLegend
                        ? LEGEND_GOLD
                        : isProducer
                          ? PRODUCER_COLOR
                          : isDeepCut
                            ? DEEP_CUT_COLOR
                            : (ERA_COLORS[a.era] || ERA_COLORS.default),
          size,
          isLegend,
          isDeepCut,
          isProducer,
          isHub,
          weight,
          role:       a.role || 'artist',
          // Font size scales with node weight so high-importance labels
          // stay readable even when the graph is zoomed out far.
          fontSize:   isHub ? 14 : isLegend ? 15 : Math.max(9, 9 + Math.round((weight / 10) * 4)),
        }
      });
    });

    data.relationships.forEach(r => {
      // Skip relationships involving hidden artists
      if (HIDDEN_ARTIST_IDS.has(r.source) || HIDDEN_ARTIST_IDS.has(r.target)) return;
      const isLegendEdge    = LEGEND_IDS.has(r.source) || LEGEND_IDS.has(r.target);
      const isMentorEdge    = r.type === 'mentorship';
      // Year-based visibility on initial render
      const withinYear      = activeYear == null || !r.year || r.year <= activeYear;

      // ── Phase 9: type-based edge widths ──────────────────
      // member_of/mentorship: 10px — structural bonds, heavy rope
      // collaborative: 8px — creative links, still prominent
      // collective/familial: scaled by strength, min 4px
      const width = edgeWidth(r, isLegendEdge);

      // Edge label: use explicit label field if present, otherwise derive from subtype
      const edgeLabel = r.label || r.subtype?.replace(/_/g, ' ');

      elements.push({
        data: {
          id:            r.id,
          source:        r.source,
          target:        r.target,
          type:          r.type,
          subtype:       r.subtype || null,
          year:          r.year || null,
          label:         edgeLabel,
          color:         TYPE_COLORS[r.type] || FALLBACK_EDGE_COLOR,
          width,
          isLegendEdge,
          isMentorEdge,
          // Sonic Link: forward audio_metadata so tap handler can read it
          audioMeta:     r.audio_metadata || null,
          hasAudio:      !!(r.audio_metadata?.preview_url_us || r.audio_metadata?.preview_url_gb),
        },
        classes: withinYear ? '' : 'year-faded',
      });
    });

    if (cyInstance.current) {
      cyInstance.current.destroy();
      cyInstance.current = null;
    }

    // ── Pre-compute Producer Perimeter positions ───────────
    // Positions are in Cytoscape MODEL space (not screen pixels).
    // A large fixed radius keeps producers well outside the artist
    // cluster regardless of viewport size. Cola's fit:true will
    // zoom the camera out to show the full ring — so the bigger
    // this number, the more the outer ring dominates the view.
    //
    // ── Phase 18: Perfect Circular Ring ──────────────────────
    // Full circle at radius 4500 — every producer gets a unique angle
    // based on its index so they form a continuous, evenly-spaced ring
    // with no stacking.
    //
    //   angle = (i / n) * 2π
    //   x = 4500 · cos(angle)
    //   y = 4500 · sin(angle)

    const perimeterIds  = elements
      .filter(el => el.data?.isProducer && !el.data?.source)
      .map(el => el.data.id);
    const perimeterSet   = new Set(perimeterIds);
    const perimeterCount = perimeterIds.length;

    const perimeterPositions = {};
    perimeterIds.forEach((id, i) => {
      const angle = (i / perimeterCount) * 2 * Math.PI;
      perimeterPositions[id] = {
        x: 12000 * Math.cos(angle),  // Larger radius to ensure complete perimeter around all nodes
        y: 12000 * Math.sin(angle),
      };
    });

    // ── Phase 20: Epoch pre-positioning ────────────────────────
    // Group non-producer, non-edge elements by their era and place
    // each group at the corresponding epoch radius so Cola starts
    // from a timeline-aware initial state.  Artists are spread at
    // equal angles within their ring, starting from the 12 o'clock
    // position (angle = –π/2).
    //
    // Cola physics still runs on top of these positions — it handles
    // collision resolution and edge-spring optimisation within each
    // epoch band rather than fighting a random starting scatter.
    const epochGroups = {};
    elements
      .filter(el => !el.data?.source && !perimeterSet.has(el.data?.id))
      .forEach(el => {
        const era = el.data?.era || 'default';
        if (!epochGroups[era]) epochGroups[era] = [];
        epochGroups[era].push(el.data.id);
      });

    const epochPositions = {};
    Object.entries(epochGroups).forEach(([era, ids]) => {
      if (!ids.length) return;
      const r = EPOCH_RADII[era] ?? EPOCH_RADII.default;
      ids.forEach((id, i) => {
        const angle = (i / ids.length) * 2 * Math.PI - Math.PI / 2; // 12 o'clock
        epochPositions[id] = {
          x: r * Math.cos(angle),
          y: r * Math.sin(angle),
        };
      });
    });

    // Shipped positions for this graph (null: Cola runs below). Known before Cytoscape exists, so the
    // nodes are created where they will stay.
    const presetPositions = precomputedPositions(layoutVersion, elements.filter(el => !el.data.source).map(el => el.data.id));

    const cy = cytoscape({
      container: containerRef.current,
      elements,
      // Built in graph-styles.js (shared with the legend); see the ordering notes there
      style: cyStylesheet(),

      // Initial placement: the shipped positions, or epoch positions that seed Cola. No fit here: the
      // fit after the layout is the one that counts, and fitting now made Cytoscape measure every node,
      // line and label for positions about to be replaced (the longest task after Enter).
      layout: {
        name: 'preset', fit: false,
        positions: presetPositions
          ? node => ({ x: presetPositions[node.id()][0], y: presetPositions[node.id()][1] })
          : epochPositions,
      },

      // ── Zoom range for the "Galaxy" scale ─────────────────
      // Phase 27: extreme zoom extents for dramatically spread 571 artists
      // minZoom 0.001 allows seeing the full extreme-spacing constellation
      minZoom: 0.001,
      maxZoom: 10,

      userZoomingEnabled: true,
      userPanningEnabled: true,

      // wheelSensitivity intentionally omitted — our capture-phase handleWheel
      // owns all wheel events and calls stopPropagation(), so Cytoscape's built-in
      // wheel handler never fires. Setting wheelSensitivity here would be dead config.

      // Single-click selection — prevents ring proximity from triggering box-select
      selectionType:        'single',
      // Phase 23: keep all 240 nodes fully interactive after layout runs
      autoungrabify:        false,
      autounselectify:      false,
      // Phase 27-28 performance optimizations:
      boxSelectionEnabled:  false,  // eliminates click-vs-drag-select disambiguation lag
      pixelRatio:           'auto', // auto-scale for device (better quality than fixed 1.0, still optimized)
      hideEdgesOnViewport:  true,   // hide 571 edges while panning/zooming → buttery scroll
      // Render quality reduction during interaction
      textureOnViewport:    true,   // use lower-quality textures while viewport is moving
      motionBlur:           false,  // disable motion blur for performance
      styleEnabled:         true,   // keep styling but optimize parsing
    });

    // ── Staged start (shipped positions) ─────────────────────
    // Cytoscape measures every node, line and label before its first frame; done in one go that was the
    // longest task after Enter. With the shipped layout, drawing is paused (a batch: the render loop skips
    // frames while batching) and the measuring runs in slices of a few ms, each its own short task; the
    // graph is drawn once, with everything measured. While `starting`, the viewport handlers below stay
    // out of it (the fit must not turn every node into a moving dot) and the graph is revealed at the end.
    // Arrowheads under OVERVIEW.arrowMinPx on screen are not drawn (edge.no-arrow): at the fitted overview
    // they are ~1 px and were a third of every redraw. Switched only when the view stops, never per frame.
    let arrowsHidden = false;
    const updateArrows = () => {
      if (cy.destroyed()) return;
      const hide = cy.zoom() * ARROW_MODEL_PX < OVERVIEW.arrowMinPx;
      if (hide === arrowsHidden) return;
      arrowsHidden = hide;
      cy.batch(() => (hide ? cy.edges().addClass('no-arrow') : cy.edges().removeClass('no-arrow')));
    };

    const staged = !!presetPositions;
    let starting = staged;
    if (staged) cy.startBatch();
    const measureInSlices = (eles, done) => {
      let i = 0;
      const step = () => {
        if (cy.destroyed()) return;
        const t = performance.now();
        while (i < eles.length && performance.now() - t < 12) { eles.slice(i, i + 5).boundingBox(); i += 5; }
        if (i < eles.length) yieldThen(step); else done();
      };
      yieldThen(step);
    };

    // ── Phase 12: Producer Perimeter Prison — initial stamp ──
    // lock()      → Cola physics cannot move these nodes.
    // Position perimeter nodes for initial layout visualization.
    // Nodes remain draggable via dragstart handler (line 845) which unlocks
    // when user initiates drag, allowing free repositioning while maintaining
    // ring topology during layout computation.
    if (perimeterCount > 0) {
      cy.nodes().forEach(node => {
        const id = node.id();
        if (perimeterSet.has(id) && perimeterPositions[id]) {
          node.position(perimeterPositions[id]);
          node.lock();  // Lock producers in place so Cola can't pull them to center
        }
      });
    }

    // ── Drag-start handler for all nodes ────
    // When user starts dragging a node, clear any residual fx/fy Cola
    // data so it moves freely without snapping to a cached simulation position.
    // This applies to all nodes — artists, producers, and collectives.
    cy.on('dragstart', 'node', evt => {
      const node = evt.target;
      if (node.locked()) node.unlock();
      node.removeData('fx');
      node.removeData('fy');
    });

    // ── Epoch Rings — native canvas injection (Phase 23/24) ──
    // Rings are drawn directly onto Cytoscape's own canvas[0]
    // (lowest-z-index layer, visually behind drag/node canvases).
    // No separate DOM element → zero event-blocking risk.
    //
    // Phase 24 throttle: cache the last rendered zoom + pan and
    // skip the draw entirely when the viewport hasn't moved.  The
    // render event fires on EVERY Cytoscape repaint (including node
    // drags and layout ticks), so this prevents wasting CPU on 60
    // identical ring draws per second while the map is idle.
    // requestAnimationFrame batching: coalesce multiple render events into 1 frame draw
    let lastRingZoom = null;
    let lastRingPanX = null;
    let lastRingPanY = null;
    let ringRedrawScheduled = false;
    let currentZoom = null;

    const drawEpochRings = () => {
      ringRedrawScheduled = false;
      const container = cy.container();
      if (!container) return;
      const canvases = container.querySelectorAll('canvas');
      if (canvases.length < 1) return;

      // canvas[0] = lowest Cytoscape layer — rings sit behind all nodes/edges
      const ctx = canvases[0].getContext('2d');
      if (!ctx) return;
      if (typeof cy.modelToRenderedPosition !== 'function') return;

      const center = cy.modelToRenderedPosition({ x: 0, y: 0 });

      ctx.save();
      EPOCH_RING_DEFS.forEach(ring => {
        const screenR = ring.boundary * currentZoom;
        if (screenR < 4) return;

        // Dashed ring stroke at opacity 0.2
        ctx.beginPath();
        ctx.arc(center.x, center.y, screenR, 0, Math.PI * 2);
        ctx.strokeStyle = ring.color;
        ctx.globalAlpha = 0.2;
        ctx.lineWidth   = 1.5;
        ctx.setLineDash([8, 6]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Era label floats at top of ring once it is large enough to read
        if (screenR > 60) {
          ctx.globalAlpha = 0.35;
          ctx.fillStyle   = ring.color;
          const fontSize  = Math.max(10, Math.min(13, 11 * currentZoom));
          ctx.font        = `600 ${fontSize}px 'Segoe UI', system-ui, sans-serif`;
          ctx.textAlign   = 'center';
          ctx.fillText(`${ring.label}  ${ring.years}`, center.x, center.y - screenR + 16);
        }

        ctx.globalAlpha = 1;
      });
      ctx.restore();
    };

    cy.on('render', () => {
      const zoom = cy.zoom();
      const pan  = cy.pan();

      // Viewport unchanged → nothing to redraw
      if (zoom === lastRingZoom && pan.x === lastRingPanX && pan.y === lastRingPanY) return;
      lastRingZoom = zoom;
      lastRingPanX = pan.x;
      lastRingPanY = pan.y;
      currentZoom = zoom;

      // Schedule redraw in next frame if not already scheduled
      if (!ringRedrawScheduled) {
        ringRedrawScheduled = true;
        requestAnimationFrame(drawEpochRings);
      }
    });

    // ── Layout: precomputed positions, or Cola physics ───────
    // The graph uses the shipped positions (same graph cache version, every node present): no WebCoLa
    // run and no settling animation. Another version or any missing node runs Cola as before.
    let layoutFinished = false; // layoutstop handled; later stop() calls must do nothing
    let imagesApplied = false; // once per Cytoscape instance
    const applyImagesOnce = () => {
      if (imagesApplied) return;
      imagesApplied = true;
      applyImages(cy, artistImagesRef.current);
    };
    const layout = presetPositions ? cy.layout({
      name:    'preset',
      positions: node => ({ x: presetPositions[node.id()][0], y: presetPositions[node.id()][1] }),
      fit:     false,   // fit() runs on layoutstop, as for Cola
      animate: false,
    }) : cy.layout({
      name:              'cola',
      // animate:true runs each physics iteration via requestAnimationFrame,
      // keeping the main thread free. animate:false blocked for up to 10s.
      animate:              true,
      animationDuration:    0,        // no per-step CSS transition — instant snapping
      refresh:              1,
      infinite:             false,
      maxSimulationTime:    4000,     // 4s cap; layout fires layoutstop even if not converged
      convergenceThreshold: 0.001,    // relaxed — good enough layout, faster stop
      fit:                  false,    // we call fit() manually on layoutstop
      padding:              600,      // increased from 400 for more canvas area
      nodeSpacing:          1000,     // reduced from 1400 for tighter clustering, faster convergence
      gravity:              60,       // reduced from 80 for faster convergence (still tight central clustering)
      linkDistance:         2.0,
      edgeLength: edge => {
        const src = edge.source().id();
        const tgt = edge.target().id();
        if (PRODUCER_PERIMETER_IDS.has(src) || PRODUCER_PERIMETER_IDS.has(tgt)) return 12000;  // Match perimeter radius
        if (edge.data('subtype') === 'member_of') return 55;
        if (edge.data('type') === 'collective') return 70;
        return 200;
      },
      nodeWeight: node => {
        const id = node.id();
        if (PRODUCER_PERIMETER_IDS.has(id)) return 100;  // Increased to 100 for stronger perimeter resistance
        if (collectiveIds.has(id)) return 20;
        return 1;
      },
      randomize:            true,
      maxIterations:        90,       // reduced from 100 for faster convergence with tighter spacing
      unconstrainedIterations: 10,
      avoidOverlap:         true,
      avoidOverlapPadding:  300,      // increased padding distance between overlapping nodes
      handleDisconnected:   true,
      centerGraph:          false,
      damping:              0.15,
    });

    // ── Collect TDE member IDs for cluster-fit helper ────────
    const tdeMemberIds = new Set(
      (data.collectives?.find(c => c.id === 'tde')?.members) || []
    );

    // ── Phase 12: Prison Hard-Lock — second enforcement pass ─
    // Re-stamp position + re-lock after Cola settles.
    // Two-pass guarantee: before layout (engine can't move them) +
    // after layout (camera-fit state confirmed, no animation drift).
    // Producers stay locked until user drags them (dragstart handler unlocks).
    layout.on('layoutstop', () => {
      // Once per layout: a preset layout emits layoutstop again on every stop() call, and the fit()
      // below fires 'viewport' → stopCurrentLayout() → stop(), which would loop forever
      if (cy.destroyed() || layoutFinished) return;
      layoutFinished = true;
      if (perimeterCount > 0) {
        cy.nodes().forEach(node => {
          const id = node.id();
          if (perimeterSet.has(id) && perimeterPositions[id]) {
            node.position(perimeterPositions[id]);
            node.lock();  // Re-lock producers to maintain ring topology
          }
        });
      }

      // First settled layout: put the images on now that the graph is about to be shown
      if (!firstLayoutDoneRef.current) {
        firstLayoutDoneRef.current = true;
        applyImagesOnce();
      }

      // Re-measure container (position:absolute children can miss the initial
      // paint — resize() forces Cytoscape to re-read the actual pixel dimensions)
      cy.resize();
      // Phase 28: Fit with moderate padding for readable initial size
      // Use 80px (not 300px) so graph isn't zoomed out to tiny
      // Fit only nodes (exclude edges) to avoid bounding box calculation issues
      try {
        cy.fit(cy.nodes(), 80);
      } catch (e) {
        // Fallback: fit all elements if nodes-only fit fails
        console.warn('Node fit failed, attempting full fit:', e);
        cy.fit(undefined, 80);
      }
      // Phones: fitting ~500 artists into a phone draws them at ~1px, so open zoomed in until a typical
      // node is OVERVIEW.phoneStartNodePx (zoomed out, nodes draw at 8x their base size), centred on the
      // best-connected Verified Architect
      if (cy.width() < OVERVIEW.narrowPx) {
        const bases = cy.nodes().map(n => n.data('size')).sort((a, b) => a - b);
        const level = OVERVIEW.phoneStartNodePx / (8 * bases[Math.floor(bases.length / 2)]);
        const anchor = cy.nodes('[?isLegend]').max(n => n.degree(false)).ele;
        if (level > cy.zoom() && anchor) {
          const p = anchor.position();
          cy.viewport({ zoom: level, pan: { x: cy.width() / 2 - p.x * level, y: cy.height() / 2 - p.y * level } });
        }
      }

      // Unlock the viewport — both zoom and pan must be explicitly re-enabled
      cy.autolock(false);
      cy.userZoomingEnabled(true);
      cy.userPanningEnabled(true);

      // Signal that layout is complete for loading screen
      // (a staged start reveals the graph itself, once it is measured)
      if (onLayoutComplete && !starting) {
        onLayoutComplete();
      }

      // ── Console helpers ─────────────────────────────────────
      // window.resetLayout() — re-run cola from current positions with extreme spacing
      window.resetLayout = async () => {
        await loadCola();
        if (cy.destroyed()) return;
        // Re-arm zoom/pan in case anything disabled them
        cy.zoomingEnabled(true);
        cy.userZoomingEnabled(true);
        cy.userPanningEnabled(true);
        cy.layout({
          name: 'cola', animate: true, animationDuration: 0,
          fit: false, padding: 600, nodeSpacing: 1400, gravity: 10, linkDistance: 2.0,
          infinite: false, maxSimulationTime: 4000, maxIterations: 100,
          avoidOverlap: true, avoidOverlapPadding: 300, randomize: true, centerGraph: false,
          edgeLength: e => {
            const s = e.source().id(), t = e.target().id();
            if (PRODUCER_PERIMETER_IDS.has(s) || PRODUCER_PERIMETER_IDS.has(t)) return 6000;
            if (e.data('subtype') === 'member_of') return 55;
            if (e.data('type') === 'collective') return 70;
            return 200;
          },
        }).run();
        setTimeout(() => {
          try {
            cy.fit(cy.nodes(), 80);
          } catch (e) {
            console.warn('Reset layout fit failed:', e);
            cy.fit(undefined, 80);
          }
        }, 3000);
      };

      window.fitTDE = () => {
        const tdeNodes = cy.nodes().filter(n => tdeMemberIds.has(n.id()));
        if (tdeNodes.length > 0) {
          cy.animate(
            { fit: { eles: tdeNodes, padding: 80 } },
            { duration: 800, easing: 'ease-in-out' }
          );
        }
      };
    });

    // Expose layout.stop() on window so the search handler (App.js) can
    // terminate an in-flight Cola simulation before animating the camera.
    // Calling stop() after layoutstop is a harmless no-op.
    window.stopCurrentLayout = () => {
      if (layoutFinished) return; // nothing running; stop() on a finished preset layout re-emits layoutstop
      layout.stop();
    };

    // Force Cytoscape to re-measure the container dimensions before layout runs.
    // Without this, if the DOM hasn't fully painted (common on first mount with
    // position:absolute children), cy records a 0×0 canvas and fit() produces
    // an invisible viewport.
    cy.resize();
    if (!staged) layout.run();
    else {
      // 1. measure the nodes (sizes and labels) → 2. fit them, size nodes for that zoom → 3. measure
      // everything again with those sizes (lines last: they need their end nodes) → 4. draw, reveal
      measureInSlices(cy.nodes(), () => {
        layout.run();               // preset: synchronous; layoutstop fits the measured nodes
        applyZoomSizing();
        updateArrows();
        if (zoomRaf) { cancelAnimationFrame(zoomRaf); zoomRaf = null; }   // the fit's zoom: sized just now
        cy.endBatch();              // apply the new sizes now…
        cy.startBatch();            // …and keep drawing paused while they are measured
        measureInSlices(cy.nodes().union(cy.edges()), () => {
          starting = false;
          updateLabels();           // with everything measured; its classes go on with the first frame
          // Cytoscape draws its whole-graph layer images synchronously on the very first frame (~250 ms at
          // 4x CPU on the real graph) and lazily, a few ms per frame, after that: start with the lazy way,
          // the first frame then draws the elements directly. (Internal field; harmless if it's gone.)
          // Likewise its first frame recomputes every node and line it was told about since the start, though
          // the slices above just measured them all with the final positions and sizes: mark the measurements
          // current for that one pass. (Internal fields too; without them it simply recomputes.)
          try {
            const r = cy.renderer();
            const ltc = r?.data?.lyrTxrCache; if (ltc && 'firstGet' in ltc) ltc.firstGet = false;
            const recalc = r?.recalculateRenderedStyle;
            if (typeof recalc === 'function') {
              cy.nodes().forEach(n => { if (n._private?.rstyle) n._private.rstyle.cleanConnected = true; });
              r.recalculateRenderedStyle = function (eles) { r.recalculateRenderedStyle = recalc; return recalc.call(this, eles, true); };
            }
          } catch { /* other Cytoscape version */ }
          cy.endBatch();
          if (onLayoutComplete) onLayoutComplete();
        });
      });
    }

    // ── Gold Pulse Animation (Legend nodes) ───────────────
    let pulseExpanding = true;
    const legendNodes  = cy.nodes('[?isLegend]');

    const runPulse = () => {
      const targetOpacity = pulseExpanding ? PULSE.legendOpacity : 0;
      (OVERLAY.quietWhenFaded ? legendNodes.not(FADED) : legendNodes).animate(
        { style: { 'overlay-opacity': targetOpacity } },
        { duration: 950, easing: 'ease-in-out', complete: () => { pulseExpanding = !pulseExpanding; } }
      );
    };
    // Static glow (OVERLAY.legendGlowStatic): no timers, nothing restyled while the map sits idle
    const firstPulseTimeout = OVERLAY.legendGlowStatic ? null : setTimeout(runPulse, 1800);
    if (!OVERLAY.legendGlowStatic) pulseRef.current = setInterval(runPulse, 1000);

    // ── Deep Cut Purple Pulse Animation ───────────────────
    // Slower, subtler than the legend pulse — like a vinyl
    // record spinning at 33rpm next to a gold-plated turntable.
    let dcPulseExpanding = true;
    const deepCutNodes = cy.nodes('[?isDeepCut]');

    if (deepCutNodes.length > 0 && !OVERLAY.deepCutTintStatic) {
      const runDcPulse = () => {
        const targetOpacity = dcPulseExpanding ? PULSE.deepCutOpacity : 0;
        deepCutNodes.animate(
          { style: { 'overlay-opacity': targetOpacity } },
          { duration: 1400, easing: 'ease-in-out', complete: () => { dcPulseExpanding = !dcPulseExpanding; } }
        );
      };
      setTimeout(runDcPulse, 2400);
      // Use the same pulseRef interval — fires every 1.5s offset from gold pulse
    }

    // ── Mentorship "Marching Dashes" Flow Animation ───────
    // Delegated to startMarchingAnts() so the collective-focus
    // effect can seamlessly switch the target edge set.
    startMarchingAnts(cy.edges('[?isMentorEdge]'));

    // ── Node interactions ──────────────────────────────────
    cy.on('tap', 'node', evt => {
      const node   = evt.target;
      const artist = data.artists.find(a => a.id === node.id());
      if (artist) {
        const renderedPos = node.renderedPosition();
        const rect        = containerRef.current.getBoundingClientRect();
        onNodeSelect(artist, {
          x:    rect.left + renderedPos.x,
          y:    rect.top  + renderedPos.y,
          size: node.data('size') || 40,
        });
      }
      // Selected ring (also when the tap came from search or the sidebar, which emit 'tap'), then the
      // artist + its connections stay bright and everything else, lines included, fades
      const nbhd = visibleNeighbourhood(node);
      cy.batch(() => {
        cy.$(':selected').not(node).unselect();
        node.select();
        cy.$('.faded, .highlighted').removeClass('faded highlighted');
        nbhd.addClass('highlighted');
        cy.elements().not(nbhd).addClass('faded');
      });
      quietFadedGlows(cy);
    });

    cy.on('tap', evt => {
      if (evt.target === cy) {
        cy.batch(() => cy.$('.faded, .highlighted').removeClass('faded highlighted'));
        onNodeSelect(null);
        // Also exit collective focus if active
        if (onCollectiveReset) onCollectiveReset();
        // Sonic Link: tapping empty canvas fades out any playing audio
        if (onLinkAudio) onLinkAudio(null);
      }
    });

    // Phase 24: focus the container on every tap so the canvas receives
    // subsequent keyboard and wheel events without requiring a page click first.
    cy.on('tap', () => { cy.container()?.focus(); });

    // Phase 25: the moment the user touches the viewport (pan/zoom), kill any
    // still-running Cola simulation so physics can't fight the camera movement.
    cy.on('viewport', () => { if (!starting) window.stopCurrentLayout?.(); });

    // While the view moves (pan, zoom, fly-to animations), draw plain era-coloured dots instead of photos;
    // photos come back OVERVIEW.moveIdleMs after the last movement. Only a class: selection, highlight
    // and fade classes are untouched.
    // Photos come back in chunks, on-screen nodes first (one pass over every node was a long task at 500)
    const restorePhotos = () => {
      if (cy.destroyed() || moveStopRef.current) return;   // moving again: keep the dots
      const ext = cy.extent();
      const left = cy.nodes('.moving');
      if (!left.length) return;
      const inView = left.filter(n => { const p = n.position(); return p.x >= ext.x1 && p.x <= ext.x2 && p.y >= ext.y1 && p.y <= ext.y2; });
      const chunk = (inView.length ? inView : left).slice(0, OVERVIEW.photosPerFrameAfterMove);
      cy.batch(() => chunk.removeClass('moving'));
      if (left.length > chunk.length) requestAnimationFrame(restorePhotos);
    };
    const setMoving = on => {
      if (cy.destroyed()) return;
      if (on) cy.batch(() => cy.nodes().not('.moving').addClass('moving'));
      else requestAnimationFrame(restorePhotos);
    };
    cy.on('viewport', () => {
      if (starting) return;
      if (!moveStopRef.current) setMoving(true);
      else clearTimeout(moveStopRef.current);
      moveStopRef.current = setTimeout(() => { moveStopRef.current = null; setMoving(false); updateArrows(); updateLabels(); }, OVERVIEW.moveIdleMs);
    });

    // ── Sonic Link — edge tap handler ─────────────────────────
    // Like finding a hidden track on a vinyl record: click a line,
    // and if that relationship has a Spotify preview attached,
    // the mini-player surfaces and starts spinning.
    cy.on('tap', 'edge', evt => {
      const edge      = evt.target;
      const audioMeta = edge.data('audioMeta');

      if (onLinkAudio) {
        // If this edge has audio → hand it to the player.
        // If not → send null so the player fades out (no orphaned audio).
        onLinkAudio(audioMeta || null);
      }

      // Highlight the tapped edge + its endpoint nodes
      const lit = edge.union(edge.connectedNodes());
      cy.batch(() => {
        cy.$('.faded, .highlighted').removeClass('faded highlighted');
        lit.addClass('highlighted');
        cy.elements().not(lit).addClass('faded');
      });
      quietFadedGlows(cy);
    });

    // ── Hover Focus Mode ──────────────────────────────────────
    // Think of it like a spotlight on stage: when you hover a node,
    // the rest of the graph fades to near-invisible so you can read
    // the 1st-degree neighborhood without the clutter of 160+ nodes.
    //
    // We use a separate class pair (hover-faded / hover-highlighted)
    // so hover and click-selection can coexist independently.
    // Moving from one artist to the next changes only the difference between their neighbourhoods; the
    // full fade-everything pass runs once when hovering starts and once when it ends (deferred a moment,
    // so going straight to the next artist doesn't clear and redo the whole graph).
    let hoverSet = null;
    const clearHover = () => {
      hoverClearRef.current = null;
      if (!hoverSet || cy.destroyed()) return;
      cy.batch(() => cy.$('.hover-faded, .hover-highlighted').removeClass('hover-faded hover-highlighted'));
      hoverSet = null;
    };
    cy.on('mouseover', 'node', evt => {
      containerRef.current.style.cursor = 'pointer';
      if (hoverClearRef.current) { clearTimeout(hoverClearRef.current); hoverClearRef.current = null; }
      const next = visibleNeighbourhood(evt.target);
      cy.batch(() => {
        if (!hoverSet) {
          cy.elements().not(next).addClass('hover-faded');
          next.addClass('hover-highlighted');
        } else {
          hoverSet.not(next).removeClass('hover-highlighted').addClass('hover-faded');
          next.not(hoverSet).removeClass('hover-faded').addClass('hover-highlighted');
        }
      });
      hoverSet = next;
      quietFadedGlows(cy);
    });

    cy.on('mouseout', 'node', () => {
      containerRef.current.style.cursor = 'default';
      if (hoverClearRef.current) clearTimeout(hoverClearRef.current);
      hoverClearRef.current = setTimeout(clearHover, 120);
    });

    // ── Zoom-responsive node scaling ──────────────────────────
    // Phase 10 formula: target model-size = max(50, 80 / zoom)
    //
    // Calibrated for base=50px nodes. Every node inflates proportionally
    // so it renders at a minimum ~80px on-screen. Nodes never get large
    // enough to overlap neighbours — the 80/z ceiling grows gently.
    //
    //   z=1.0 → target=80  → 50px nodes render at ~80px  (1.6×)
    //   z=0.5 → target=160 → 50px nodes render at ~80px  (3.2×)
    //   z=0.2 → target=400 → capped at 8× base (400px model)
    //   z=0.05 → floor: max(50, 1600) capped at 8× base
    // Overview legibility (OVERVIEW in graph-styles.js): never draw a node below OVERVIEW.minNodePx on
    // screen (minNodePxPhone on a narrow graph), and on desktop keep Verified Architect and hub labels
    // OVERVIEW.labelPx tall when zoomed out, as anchors.
    const nodeSizes = new Map(); // id → model size last applied
    const applyZoomSizing = () => {
      if (cy.destroyed()) return;
      const zoom = cy.zoom();
      const z = Math.max(0.05, zoom);
      const targetSize = Math.max(50, 80 / z);
      const narrow = cy.width() < OVERVIEW.narrowPx;
      const minModel = (narrow ? OVERVIEW.minNodePxPhone : OVERVIEW.minNodePx) / zoom;
      // Only nodes whose size changes (none while zoomed in past ~1.6), one style call per distinct size
      const bySize = new Map();
      cy.nodes().forEach(node => {
        const base = node.data('size');
        // Cap at 8× to prevent runaway overlap at extreme zoom-out, then the on-screen minimum
        const size = Math.max(minModel, Math.min(base * 8, Math.max(base, targetSize * (base / 50))));
        if (nodeSizes.get(node.id()) === size) return;
        nodeSizes.set(node.id(), size);
        if (!bySize.has(size)) bySize.set(size, []);
        bySize.get(size).push(node);
      });
      cy.batch(() => {
        bySize.forEach((nodes, size) => cy.collection(nodes).style({ width: size, height: size }));
        // anchors, plus the selected artist and its neighbours (label-focus)
        sizeAnchorLabels(cy.nodes('[?isLegend], [?isHub], .label-focus'));
      });
    };
    // Anchor labels: OVERVIEW.labelPx tall on screen while zoomed out (desktop), the stylesheet size otherwise
    const sizeAnchorLabels = nodes => {
      const zoom = cy.zoom();
      if (cy.width() >= OVERVIEW.narrowPx && zoom < 1) {
        nodes.style({
          'font-size': Math.max(15, OVERVIEW.labelPx / zoom),
          'text-outline-width': Math.max(3, 3 / zoom),
          'text-margin-y': Math.max(6, 4 / zoom),
        });
      } else {
        nodes.removeStyle('font-size text-outline-width text-margin-y');
      }
    };
    let zoomRaf = null;
    cy.on('zoom', () => {
      if (zoomRaf || starting || snapshotZoom != null) return;  // (a snapshot is sized when taken); throttle to one pass per animation frame
      zoomRaf = requestAnimationFrame(() => { zoomRaf = null; applyZoomSizing(); });
    });
    // ── Snapshot while wheel/trackpad zooming (OVERVIEW.snapshot* in graph-styles.js) ──
    // Cytoscape draws a texture of the map, as it does for a touch pinch, while its wheelZooming flag is set;
    // our own wheel handler bypasses the code that sets it. Renderer internals: without them, nothing happens
    // and every frame is drawn in full, as before.
    let snapshotZoom = null;    // zoom the current snapshot was taken at; null: none
    let snapshotTimer = null;
    const endSnapshot = () => {
      clearTimeout(snapshotTimer);
      if (snapshotZoom == null || cy.destroyed()) return;
      snapshotZoom = null;
      const r = cy.renderer();
      r.data.wheelZooming = false;
      r.hideEdgesOnViewport = true;
      applyZoomSizing();
      r.redrawHint('eles', true);
      r.redraw();
    };
    const zoomWithSnapshot = () => {
      const r = cy.renderer();
      if (!r?.data || !('textureOnViewport' in r)) return;
      const zoom = cy.zoom();
      if (zoom >= OVERVIEW.snapshotMaxZoom) { endSnapshot(); return; }
      const change = snapshotZoom == null ? null : zoom / snapshotZoom;
      if (change == null || change > OVERVIEW.snapshotIn || change < OVERVIEW.snapshotOut) {
        snapshotZoom = zoom;
        r.textureCache = null;            // the next frame takes a new one…
        r.hideEdgesOnViewport = false;    // …with the lines in it
        applyZoomSizing();
      }
      r.data.wheelZooming = true;
      clearTimeout(snapshotTimer);
      snapshotTimer = setTimeout(endSnapshot, OVERVIEW.snapshotIdleMs);
    };

    // ── Label collisions (LABELS in graph-styles.js) ─────────
    // Greedy, by priority: Verified Architects, crew hubs, weight, connections (the selected artist and its
    // neighbours first, and always). A label is drawn unless its box overlaps a label already placed or the
    // photo of a node already placed, or its own node would cover a placed label. Placed labels' nodes go above
    // every other node (label-shown), so no photo can cover them. Runs when the view stops moving, the
    // selection or filter changes, or the graph is resized; only the nodes whose state changes are touched.
    const degreeOf = id => degrees[id] || 0;
    const rank = new Map(cy.nodes().sort((a, b) =>
      (b.data('isLegend') - a.data('isLegend')) || (b.data('isHub') - a.data('isHub')) ||
      ((b.data('weight') || 0) - (a.data('weight') || 0)) || (degreeOf(b.id()) - degreeOf(a.id())) ||
      (a.id() < b.id() ? -1 : 1)).map((n, i) => [n.id(), i]));
    const overlaps = (a, b) => a.x1 < b.x2 && b.x1 < a.x2 && a.y1 < b.y2 && b.y1 < a.y2;
    const LABEL_BB = { includeNodes: false, includeEdges: false, includeLabels: true, includeOverlays: false, includeUnderlays: false };
    const BODY_BB = { includeLabels: false, includeEdges: false, includeOverlays: false, includeUnderlays: false };
    const updateLabels = () => {
      if (cy.destroyed()) return;
      // 1. the selected artist and its neighbours: readable when zoomed out, like the Architects
      const sel = cy.nodes(':selected');
      const focus = sel.length ? visibleNeighbourhood(sel[0]).nodes() : cy.collection();
      const oldFocus = cy.nodes('.label-focus');
      const focusOut = oldFocus.not(focus), focusIn = focus.not(oldFocus);
      if (focusOut.length || focusIn.length) {
        cy.batch(() => {
          focusOut.removeClass('label-focus').not('[?isLegend], [?isHub]').removeStyle('font-size text-outline-width text-margin-y');
          focusIn.addClass('label-focus');
          sizeAnchorLabels(focusIn);
        });
      }
      // 2. candidates: labels Cytoscape would draw now, on or near the screen
      const zoom = cy.zoom(), ext = cy.extent(), m = 300 / zoom;
      const cands = cy.nodes().filter(n => {
        const p = n.position();
        if (p.x < ext.x1 - m || p.x > ext.x2 + m || p.y < ext.y1 - m || p.y > ext.y2 + m) return false;
        return n.numericStyle('font-size') * zoom >= n.numericStyle('min-zoomed-font-size');
      }).sort((a, b) => (focus.has(b) - focus.has(a)) || (rank.get(a.id()) - rank.get(b.id())));
      // 3. place them in that order
      const labels = [], bodies = [], shown = new Set(), g = LABELS.gapPx;
      cands.forEach(n => {
        const lb = n.renderedBoundingBox(LABEL_BB);
        if (!(lb.w > 0)) return;
        const body = n.renderedBoundingBox(BODY_BB);
        const free = focus.has(n) || !(labels.some(b => overlaps(lb, b)) || bodies.some(b => overlaps(lb, b)) || labels.some(b => overlaps(body, b)));
        if (!free) return;
        labels.push({ x1: lb.x1 - g, x2: lb.x2 + g, y1: lb.y1 - g, y2: lb.y2 + g }); bodies.push(body); shown.add(n.id());
      });
      // 4. classes, only where they change; labels not drawn at this zoom or far off screen lose both
      const toShow = [], toHide = [];
      cands.forEach(n => {
        const on = shown.has(n.id());
        if (on ? !n.hasClass('label-shown') || n.hasClass('label-hidden') : !n.hasClass('label-hidden') || n.hasClass('label-shown')) (on ? toShow : toHide).push(n);
      });
      const stale = cy.nodes('.label-shown, .label-hidden').not(cands);
      if (!toShow.length && !toHide.length && !stale.length) return;
      cy.batch(() => {
        toShow.forEach(n => n.removeClass('label-hidden').addClass('label-shown'));
        toHide.forEach(n => n.removeClass('label-shown').addClass('label-hidden'));
        stale.removeClass('label-shown label-hidden');
      });
    };
    updateLabelsRef.current = updateLabels;
    let labelsTimer = null;
    // After the next paint: a click draws its highlight and fades first, the neighbour labels and the collision
    // pass a frame later, so the click doesn't wait for them. requestAnimationFrame alone would still run before
    // that paint (in the frame Cytoscape redraws in); the timeout moves the pass after it.
    const scheduleLabels = () => {
      if (labelsTimer || starting) return;
      labelsTimer = requestAnimationFrame(() => setTimeout(() => { labelsTimer = null; updateLabels(); }, 0));
    };
    cy.on('select unselect', 'node', scheduleLabels);
    cy.on('resize', scheduleLabels);

    // The first fit can happen before this handler exists (the precomputed layout stops synchronously),
    // so size once now; on a live site nodes otherwise stayed at their ~1px base size until the first zoom
    // (a staged start sizes them itself, after its fit)
    if (!staged) { applyZoomSizing(); updateArrows(); updateLabels(); }

    // ── Phase 28: Global Wheel Listener ──────────────────────
    // Attaching to the container was reliable only when the container was
    // the event target.  With pointer-events:none on wrapper divs the browser
    // may route wheel events through a different path.  Moving the listener to
    // window (capture phase) guarantees we intercept EVERY wheel event on the
    // page first, then filter to only act when the gesture is over #cy.
    //
    //   • capture:true  → fires at the top of the capture phase, before any
    //                      element handler (including Cytoscape's canvas listener)
    //   • passive:false → allows e.preventDefault() so browser won't scroll page
    //   • closest('#cy') guard → no-ops for gestures outside the graph canvas
    //   • e.stopPropagation() → event never reaches Cytoscape's own handler
    //                           (prevents double-zoom after our manual cy.zoom())

    let wheelThrottleTimer = null;

    const handleWheel = (e) => {
      // Guard: SVG text nodes and shadow DOM targets may not be Elements
      // and therefore lack .closest() — bail out safely for those cases.
      if (!e.target || typeof e.target.closest !== 'function') return;
      if (!e.target.closest('#cy')) return;

      e.preventDefault();
      e.stopPropagation();

      // On Mac trackpads, pinch-to-zoom surfaces as a wheel event with ctrlKey=true.
      // Two-finger scroll arrives with ctrlKey=false — pan instead of zoom.
      if (e.ctrlKey || e.metaKey) {
        // ZOOM — cursor-relative, much more sensitive for smooth pinching
        // Phase 28: increased sensitivity from 0.005 to 0.03 (6x more responsive)
        // Now ~50% zoom per wheel click instead of ~9.5% — feels natural
        const delta  = -e.deltaY;
        const factor = Math.pow(1.2, delta * 0.03);
        cy.zoom({
          level:            cy.zoom() * factor,
          renderedPosition: { x: e.offsetX, y: e.offsetY },
        });
        zoomWithSnapshot();
      } else {
        // PAN — two-finger scroll
        // Throttle pans to reduce render calls during fast scrolling
        if (wheelThrottleTimer) return;
        cy.panBy({ x: -e.deltaX, y: -e.deltaY });
        wheelThrottleTimer = setTimeout(() => { wheelThrottleTimer = null; }, 16); // ~60fps
      }
    };

    // Register on window so no parent wrapper can shadow the event path
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });

    cyInstance.current = cy;
    cyRef.current      = cy;

    // A rebuild after the first layout (filter change) creates fresh nodes: re-apply the stored
    // images straight away instead of leaving grey placeholders until another image batch arrives
    if (firstLayoutDoneRef.current) applyImagesOnce();

    return () => {
      if (zoomRaf) cancelAnimationFrame(zoomRaf);
      clearTimeout(snapshotTimer);
      labelsTimer = true;           // a queued label pass finds the instance destroyed and returns
      updateLabelsRef.current = null;
      if (hoverClearRef.current) { clearTimeout(hoverClearRef.current); hoverClearRef.current = null; }
      if (moveStopRef.current) { clearTimeout(moveStopRef.current); moveStopRef.current = null; }
      clearTimeout(firstPulseTimeout);
      if (pulseRef.current)      { clearInterval(pulseRef.current);           pulseRef.current      = null; }
      if (mentorFlowRef.current) { cancelAnimationFrame(mentorFlowRef.current); mentorFlowRef.current = null; }
      window.stopCurrentLayout = null;
      // Must match the addEventListener signature exactly to find and remove the listener
      window.removeEventListener('wheel', handleWheel, { capture: true });
      // Stop Cola first: its animation loop outlives cy.destroy() and would fit a dead instance
      layout.stop();
      cy.destroy();
      cyInstance.current = null;
    };
  }, [data]); // eslint-disable-line

  // ── Connection filter: hide the other line types; nothing moves, no layout runs ──
  // (Declared after the rebuild so a new graph gets the current filter.)
  useEffect(() => {
    const cy = cyInstance.current;
    if (!cy || cy.destroyed()) return;
    cy.batch(() => {
      cy.edges('.filtered-out').removeClass('filtered-out');
      if (filter !== 'all') cy.edges().filter(e => e.data('type') !== filter).addClass('filtered-out');
    });
    if (!focusedCollective) startMarchingAnts(cy.edges('[?isMentorEdge]').not('.filtered-out'));
    // The selected artist's neighbours are the ones still linked by a visible line
    if (cy.nodes(':selected').length) updateLabelsRef.current?.();
  }, [filter, data]); // eslint-disable-line

  // tabIndex={-1}: makes the div programmatically focusable (cy.container().focus() works)
  // without adding it to the keyboard tab order.
  return <div ref={containerRef} id="cy" className="graph-container" tabIndex={-1} />;
}
