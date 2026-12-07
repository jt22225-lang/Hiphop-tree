import React, { useEffect, useRef } from 'react';
import cytoscape from 'cytoscape';
import cola from 'cytoscape-cola';

// Guard against double-registration during React Strict Mode / HMR re-evaluation.
// cytoscape throws internally if the same extension is registered twice, which
// produces a cryptic TDZ error from inside the minified cytoscape-cola bundle.
try { cytoscape.use(cola); } catch (_) { /* already registered — safe to ignore */ }

// ── Legend / Verified Architects ────────────────────────────
// These nodes are gravity wells in the simulation — all edges
// connecting to them are shorter, pulling collaborators into orbit.
const LEGEND_IDS = new Set([
  'dr-dre',       // Founding producer — Death Row & Aftermath founder, G-funk pioneer, mentor to Eminem, 50 Cent, Kendrick
  'dj-premier',
  'the-alchemist',
  'j-dilla',
  'madlib',
  'kanye-west',
  'pharrell-williams',
  'pete-rock',
  'sounwave',
  'mf-doom',
  'rza',          // Wu-Tang architect — produced 36 Chambers and the entire golden-era Wu catalog
  'asap-yams',    // A$AP Mob creative director — redefined what a rap collective's A&R can be
  'mannie-fresh', // The Architect of New Orleans — built Cash Money's entire sonic identity from the ground up
  'snoop-dogg',   // G-Funk icon — co-defined the West Coast sound on The Chronic and Doggystyle
  'punch',        // TDE President — A&R architect of Kendrick, SZA, Schoolboy Q, Isaiah Rashad, Doechii
  'krs-one',      // The Teacher — Pioneer of conscious hip-hop and keeper of hip-hop culture
]);

const LEGEND_GOLD    = '#FFD700';
const PRODUCER_COLOR = '#FFD700';  // Yellow — marks producers who form the perimeter ring
const DEEP_CUT_COLOR = '#a855f7';  // Vinyl purple — distinct from gold Legend status

const TYPE_COLORS = {
  collaborative: '#f97316',
  // Mentorship edges use a brighter cyan to make the flow animation pop
  mentorship:    '#22d3ee',
  collective:    '#a855f7',
  familial:      '#4ade80',
};

const ERA_COLORS = {
  '80s':   '#a855f7',
  '90s':   '#e11d48',
  '2000s': '#f97316',
  '2010s': '#22d3ee',
  default: '#6b7280',
};

const MIN_SIZE     = 50;   // Phase 10: proportional base — 50px floor for artists
const LEGEND_BOOST = 20;   // legends = ~70px base + BOOST; hubs fixed at 80px in getSize

// ── Producer Perimeter ───────────────────────────────────────
// All nodes that are Legends OR have role='producer' are initially
// positioned on the outer ring as gravity wells around the central
// rappers. All nodes are now freely draggable and can be repositioned.
const PRODUCER_PERIMETER_IDS = new Set([
  ...LEGEND_IDS,
  // Additional producers in graph (non-legend but role=producer)
  'havoc', 'q-tip', 'dj-quik', 'dj-muggs', 'daz-dillinger',
  'dj-mustard', 'swizz-beatz', 'hit-boy', 'kal-banx', 'dj-paul',
  'metro-boomin', 'organized-noize', '9th-wonder',
  'daringer', 'beat-butcha',  // Griselda sonic architects
  // punch is already in LEGEND_IDS — listed here for clarity
]);


// ── Hidden Artists ───────────────────────────────────────────
// Temporary exclusions — artists not yet ready for display.
// Modify this set to hide/show specific artists without data changes.
// Example: UK artists pending additional region support.
const HIDDEN_ARTIST_IDS = new Set([
  'nines',   // UK grime artist — UK expansion planned for future
  'knucks',  // UK artist — UK expansion planned for future
]);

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
  { boundary: 800,  color: '#a855f7', label: 'The Genesis',    years: '1979–89' },
  { boundary: 1800, color: '#e11d48', label: 'The Golden Era', years: '1990–99' },
  { boundary: 2800, color: '#f97316', label: 'The Blog Era',   years: '2000–09' },
  { boundary: 4500, color: '#22d3ee', label: 'Streaming Era',  years: '2010–' },
];

// ── Saved layout ─────────────────────────────────────────────
// The node positions from the last completed "All" layout, so a return visit skips the ~4 s
// WebCoLa run. Reused only for the same graph cache version and only if every node has a position.
const POSITIONS_KEY = 'hiphoptree-layout-positions';

function loadSavedPositions(version, nodeIds) {
  try {
    const saved = JSON.parse(localStorage.getItem(POSITIONS_KEY) || 'null');
    if (!saved || saved.version !== version || !saved.positions) return null;
    for (const id of nodeIds) {
      const p = saved.positions[id];
      if (!Array.isArray(p) || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
    }
    return saved.positions;
  } catch {
    return null; // storage blocked or corrupt entry → normal layout
  }
}

function savePositions(version, cy) {
  try {
    const positions = {};
    cy.nodes().forEach(node => {
      const { x, y } = node.position();
      positions[node.id()] = [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
    });
    localStorage.setItem(POSITIONS_KEY, JSON.stringify({ version, savedAt: Date.now(), positions }));
  } catch {
    // storage full or blocked: the next visit simply runs the layout again
  }
}

export default function GraphView({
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
  layoutVersion,       // ← graph cache version; saved node positions are only reused for the same one
}) {
  const containerRef         = useRef(null);
  const cyInstance           = useRef(null);
  const artistImagesRef      = useRef(artistImages); // latest images, re-applied after a rebuild
  const firstLayoutDoneRef   = useRef(false);        // first layout settled → images may be applied
  const pulseRef             = useRef(null);
  const mentorFlowRef        = useRef(null);   // rAF handle for marching ants
  const dashOffsetRef        = useRef(0);       // persists offset across restarts
  const activeMentorEdgesRef = useRef(null);    // which mentor edges are currently animated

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
    Object.entries(images).forEach(([id, url]) => {
      if (!url) return;
      const node = cy.$(`#${id}`);
      if (!node.length) return;

      const img = new window.Image();
      img.crossOrigin = 'anonymous';

      img.onload = () => {
        if (cy.destroyed()) return; // a rebuild replaced this instance while the image loaded
        node.style('background-image',   `url(${url})`);
        node.style('background-fit',     'cover');
        node.style('background-clip',    'node');
        node.style('background-opacity', 1);
        node.style('background-color',   '#1a1a1a');
        const isLegend = node.data('isLegend');
        node.style('border-width',   isLegend ? 4 : 3);
        node.style('border-color',   isLegend ? LEGEND_GOLD : node.data('color'));
        node.style('border-opacity', 1);
      };

      img.onerror = () => {
        if (cy.destroyed()) return;
        // Bulletproof fallback: stamp the initial onto a role-colored disc
        const dataUrl = makeInitialAvatar(node.data('label'), node.data('color'));
        node.style('background-image',   `url(${dataUrl})`);
        node.style('background-fit',     'cover');
        node.style('background-clip',    'node');
        node.style('background-opacity', 1);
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
    const animateDash = (timestamp) => {
      if (!mentorFlowRef.current) return;
      if (timestamp - lastDashTime >= DASH_MS) {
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

    cy.edges().forEach(edge => {
      const year = edge.data('year');
      if (!year) return;
      if (year <= activeYear) {
        edge.removeClass('year-faded');
        edge.addClass('year-active');
      } else {
        edge.removeClass('year-active');
        edge.addClass('year-faded');
      }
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
      cy.elements().removeClass('collective-dim collective-glow');
      // Restore full mentor-edge marching ants
      const allMentorEdges = cy.edges('[?isMentorEdge]');
      startMarchingAnts(allMentorEdges);
      return;
    }

    // ── Find the collective ─────────────────────────────────
    const collective = data.collectives?.find(c => c.id === focusedCollective);
    if (!collective) return;
    const memberIds = new Set(collective.members || []);

    // ── Apply dim / glow to nodes ───────────────────────────
    cy.nodes().forEach(node => {
      if (memberIds.has(node.id())) {
        node.removeClass('collective-dim');
        node.addClass('collective-glow');
      } else {
        node.removeClass('collective-glow');
        node.addClass('collective-dim');
      }
    });

    // ── Apply dim / glow to edges ────────────────────────────
    // An edge is "in the collective" if both endpoints are members,
    // OR if at least one endpoint is — so you see the label's
    // outward connections in context (one hop beyond).
    const collectiveMentorEdges = [];
    cy.edges().forEach(edge => {
      const srcIn = memberIds.has(edge.source().id());
      const tgtIn = memberIds.has(edge.target().id());
      if (srcIn || tgtIn) {
        edge.removeClass('collective-dim');
        edge.addClass('collective-glow');
        if (edge.data('isMentorEdge')) collectiveMentorEdges.push(edge);
      } else {
        edge.removeClass('collective-glow');
        edge.addClass('collective-dim');
      }
    });

    // ── Selective marching ants — only within the collective ─
    // Build a Cytoscape collection from the filtered mentor edges.
    if (collectiveMentorEdges.length > 0) {
      const filteredCollection = cy.collection(collectiveMentorEdges);
      startMarchingAnts(filteredCollection);
    }

    // ── Frame the collective ─────────────────────────────────
    // Zoom out just enough to see all members + a comfortable
    // 80px margin so nothing gets clipped at the screen edge.
    const memberNodes = cy.nodes().filter(n => memberIds.has(n.id()));
    if (memberNodes.length > 0) {
      cy.animate(
        { fit: { eles: memberNodes, padding: 80 } },
        { duration: 750, easing: 'ease-in-out' },
      );
    }
  }, [focusedCollective, data]); // eslint-disable-line

  // ── Full rebuild when data / filter changes ──────────────
  useEffect(() => {
    if (!data || !containerRef.current) return;

    // Stop all running animations before rebuilding
    if (pulseRef.current)      { clearInterval(pulseRef.current);           pulseRef.current      = null; }
    if (mentorFlowRef.current) { cancelAnimationFrame(mentorFlowRef.current); mentorFlowRef.current = null; }

    // ── Degree centrality ──────────────────────────────────
    const degrees = {};
    data.artists.forEach(a => { degrees[a.id] = 0; });
    data.relationships.forEach(r => {
      if (filter !== 'all' && r.type !== filter) return;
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
      if (collectiveIds.has(id)) return 80;   // collective hub: 80px fixed plate
      // No MAX_SIZE cap — high-degree nodes breathe freely up to 40px above base
      const base = Math.round(MIN_SIZE + ((degrees[id] || 0) / maxDeg) * 40);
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
      if (filter !== 'all' && r.type !== filter) return;
      const isLegendEdge    = LEGEND_IDS.has(r.source) || LEGEND_IDS.has(r.target);
      const isMentorEdge    = r.type === 'mentorship';
      // Year-based visibility on initial render
      const withinYear      = activeYear == null || !r.year || r.year <= activeYear;

      // ── Phase 9: type-based edge widths ──────────────────
      // member_of/mentorship: 10px — structural bonds, heavy rope
      // collaborative: 8px — creative links, still prominent
      // collective/familial: scaled by strength, min 4px
      const edgeWidth = r.subtype === 'member_of'
        ? 10
        : r.type === 'mentorship'
          ? 10
          : r.type === 'collaborative'
            ? 8
            : Math.max(4, r.strength * (isLegendEdge ? 8 : 5));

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
          color:         TYPE_COLORS[r.type] || '#6b7280',
          width:         edgeWidth,
          isLegendEdge,
          isMentorEdge,
          // Sonic Link: forward audio_metadata so tap handler can read it
          audioMeta:     r.audio_metadata || null,
          hasAudio:      !!(r.audio_metadata?.preview_url_us || r.audio_metadata?.preview_url_gb),
        },
        classes: withinYear ? 'year-active' : 'year-faded',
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

    const cy = cytoscape({
      container: containerRef.current,
      elements,
      style: [
        // ── Standard nodes ─────────────────────────────────
        {
          selector: 'node',
          style: {
            'width':                  'data(size)',
            'height':                 'data(size)',
            'background-color':       'data(color)',
            'background-opacity':     1,
            // Fallback image: a neutral dark-gray circle rendered as an inline SVG.
            // This shows immediately on mount and whenever the Wikipedia proxy
            // returns a 502/404 — prevents nodes from appearing as blank white
            // circles while waiting for the real photo to load.
            'background-image':       "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23374151'/%3E%3C/svg%3E",
            'background-fit':         'cover',
            'background-clip':        'node',
            'label':                  'data(label)',
            'color':                  '#ffffff',
            // Weight-driven font size: high-importance nodes keep bigger labels
            'font-size':              'data(fontSize)',
            'font-family':            'Segoe UI, system-ui, sans-serif',
            'font-weight':            600,
            'text-valign':            'bottom',
            'text-halign':            'center',
            'text-margin-y':          6,
            'text-outline-color':     '#000000',
            'text-outline-width':     3,  // Phase 8: 3px stroke pops labels at galaxy zoom
            'border-width':           2,
            'border-color':           'data(color)',
            'border-opacity':         0.6,
            // Labels for lower-weight nodes disappear when zoomed far out;
            // Legends and producers always remain readable.
            'min-zoomed-font-size':   'data(fontSize)',
          }
        },

        // ── Legend / Verified Architect nodes ──────────────
        // Gold border + outer glow shadow. The "crown" effect
        // is achieved by the overlay-opacity pulse animation below.
        // min-zoomed-font-size: 4 means Legend labels never hide —
        // they're anchor points the eye needs at any zoom level.
        {
          selector: 'node[?isLegend]',
          style: {
            'border-width':          4,
            'border-color':          LEGEND_GOLD,
            'border-opacity':        1,
            'font-size':             15,
            'font-weight':           700,
            'text-outline-width':    3,
            'overlay-color':         LEGEND_GOLD,
            'overlay-padding':       4,
            'overlay-opacity':       0,
            'z-index':               10,
            'min-zoomed-font-size':  4,   // always visible regardless of zoom
          }
        },

        // ── Deep Cut nodes — Vinyl Purple ring ─────────────
        // Visually distinct from the gold Legend crown: this
        // is the "hidden gem" signal — a niche connection to
        // something huge, like finding a first-press 45.
        {
          selector: 'node[?isDeepCut]',
          style: {
            'border-width':        3,
            'border-color':        DEEP_CUT_COLOR,
            'border-opacity':      1,
            'overlay-color':       DEEP_CUT_COLOR,
            'overlay-padding':     3,
            'overlay-opacity':     0,
            'z-index':             5,
          }
        },

        // ── Collective Hub nodes — label plate for the cluster ─
        // Larger disc (120px from data.size), bold label, always-visible
        // text so the cluster name anchors the visual neighborhood.
        {
          selector: 'node[?isHub]',
          style: {
            'border-width':         5,           // Phase 9: 5px gold border
            'border-color':         LEGEND_GOLD, // gold frame = label identity
            'border-opacity':       1,
            'border-style':         'solid',
            'font-weight':          700,
            'text-outline-width':   3,
            'min-zoomed-font-size': 4,
            'z-index':              8,
          }
        },

        // ── Legend edges — slightly brighter, thicker ──────
        {
          selector: 'edge[?isLegendEdge]',
          style: {
            'opacity':     0.75,
            'line-style':  'solid',
          }
        },

        // ── Mentorship edges — dashed "flowing" line ───────
        // The dashed pattern creates a "marching ants" look.
        // Combined with the animated line-dash-offset, it gives
        // a visual flow from mentor (source) → protégé (target).
        {
          selector: 'edge[?isMentorEdge]',
          style: {
            'line-style':         'dashed',
            'line-dash-pattern':  [10, 5],
            'line-dash-offset':   0,
            'opacity':            0.85,
            'width':              'data(width)',
          }
        },

        // ── Year-faded edges ────────────────────────────────
        // Edges that haven't "happened yet" in the slider year.
        // Like looking at a map before a new highway was built —
        // the ghost of a future connection.
        {
          selector: '.year-faded',
          style: { 'opacity': 0.06 }
        },
        {
          selector: '.year-active',
          style: { 'opacity': 0.55 }
        },
        // Active mentorship edges get higher opacity
        {
          selector: 'edge[?isMentorEdge].year-active',
          style: { 'opacity': 0.85 }
        },

        {
          selector: 'node:selected',
          style: {
            'border-width':   5,
            'border-color':   '#ffffff',
            'border-opacity': 1,
          }
        },
        // ── Click-based focus ───────────────────────────────
        {
          selector: '.faded',
          style: { 'opacity': 0.1, 'transition-property': 'opacity', 'transition-duration': '0.25s' }
        },
        {
          selector: '.highlighted',
          style: { 'opacity': 1, 'transition-property': 'opacity', 'transition-duration': '0.25s' }
        },

        // ── Label Focus — collective dim/glow ──────────────
        // collective-dim: everything outside the selected label
        // collective-glow: nodes that ARE in the label
        // Smooth 0.35s transitions so the mode feels like a
        // spotlight slowly sweeping across a dark stage.
        {
          selector: '.collective-dim',
          style: {
            'opacity':              0.07,
            'transition-property':  'opacity',
            'transition-duration':  '0.35s',
            'transition-timing-function': 'ease-out',
          }
        },
        {
          selector: '.collective-glow',
          style: {
            'opacity':              1,
            'overlay-opacity':      0.18,
            'overlay-color':        '#f97316',
            'overlay-padding':      6,
            'transition-property':  'opacity overlay-opacity',
            'transition-duration':  '0.35s',
            'transition-timing-function': 'ease-out',
          }
        },
        // Nodes that are Legends AND in the collective get the gold overlay
        {
          selector: 'node[?isLegend].collective-glow',
          style: {
            'overlay-color':   LEGEND_GOLD,
            'overlay-opacity': 0.25,
            'overlay-padding': 8,
          }
        },
        // Edges within the collective get full opacity in glow mode
        {
          selector: 'edge.collective-glow',
          style: {
            'opacity':   0.95,
            'width':     'data(width)',
            'overlay-opacity': 0,
          }
        },

        // ── Hover Focus — smooth fade-to-background ─────────
        // hover-faded → everything NOT in the hovered neighborhood
        // hover-highlighted → the hovered node + its 1st-degree connections
        // Transitions make it feel responsive rather than jarring.
        {
          selector: '.hover-faded',
          style: {
            'opacity':              0.08,
            'transition-property':  'opacity',
            'transition-duration':  '0.18s',
            'transition-timing-function': 'ease-out',
          }
        },
        {
          selector: '.hover-highlighted',
          style: {
            'opacity':              1,
            'transition-property':  'opacity',
            'transition-duration':  '0.18s',
            'transition-timing-function': 'ease-out',
          }
        },
        {
          selector: 'edge',
          style: {
            'line-color':              'data(color)',
            'target-arrow-color':      'data(color)',
            'target-arrow-shape':      'triangle',
            'arrow-scale':             1.2,
            'curve-style':             'bezier',
            'width':                   'data(width)',
            'opacity':                 0.55,
            'label':                   'data(label)',
            'font-size':               24,  // Phase 9: legible at galaxy scale
            'font-weight':             600,
            'color':                   '#e0e0e0',
            'text-background-color':   '#000000',
            'text-background-opacity': 0.8,  // solid black box behind label text
            'text-background-padding': '4px',
            'text-rotation':           'autorotate',
          }
        },
        {
          selector: 'edge:selected',
          style: { 'opacity': 1 }
        },

        // ── Sonic Link edges — audio-enabled ──────────────────
        // These are fiber-optic cables cutting through the spiderweb:
        // thick, glowing, sitting on top of everything else.
        // width:6 triples the line weight vs normal edges.
        // z-index:999 floats them above all nodes and edges.
        {
          selector: 'edge[?hasAudio]',
          style: {
            'width':           14,  // Phase 9: stays above 10px mentor baseline
            'line-style':      'solid',
            'z-index':         999,
            'opacity':         1,
          }
        },
      ],

      // Layout is run separately below (after locking producer perimeter nodes).
      // Epoch positions seed the initial placement — Cola refines from there.
      layout: { name: 'preset', positions: epochPositions },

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

    // ── Layout: saved positions, or Cola physics ─────────────
    // The "All" graph reuses the positions saved after its last completed layout (same graph cache
    // version, every node present): no WebCoLa run and no settling animation. Filtered graphs, a new
    // version or any missing node run Cola exactly as before.
    const savedPositions = filter === 'all'
      ? loadSavedPositions(layoutVersion, cy.nodes().map(n => n.id()))
      : null;
    let stoppedEarly = false;   // stopCurrentLayout() cut the run short → don't save that state
    let layoutFinished = false; // layoutstop handled; later stop() calls must do nothing
    let imagesApplied = false; // once per Cytoscape instance
    const applyImagesOnce = () => {
      if (imagesApplied) return;
      imagesApplied = true;
      applyImages(cy, artistImagesRef.current);
    };
    const layout = savedPositions ? cy.layout({
      name:    'preset',
      positions: node => ({ x: savedPositions[node.id()][0], y: savedPositions[node.id()][1] }),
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

      // Save the finished "All" layout for the next visit (not one restored from storage, not one
      // cut short by stopCurrentLayout, not a filtered graph)
      if (!savedPositions && !stoppedEarly && filter === 'all') savePositions(layoutVersion, cy);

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
      // Unlock the viewport — both zoom and pan must be explicitly re-enabled
      cy.autolock(false);
      cy.userZoomingEnabled(true);
      cy.userPanningEnabled(true);

      // Signal that layout is complete for loading screen
      if (onLayoutComplete) {
        onLayoutComplete();
      }

      // ── Console helpers ─────────────────────────────────────
      // window.resetLayout() — re-run cola from current positions with extreme spacing
      window.resetLayout = () => {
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
      stoppedEarly = true;
      layout.stop();
    };

    // Force Cytoscape to re-measure the container dimensions before layout runs.
    // Without this, if the DOM hasn't fully painted (common on first mount with
    // position:absolute children), cy records a 0×0 canvas and fit() produces
    // an invisible viewport.
    cy.resize();
    layout.run();

    // ── Gold Pulse Animation (Legend nodes) ───────────────
    let pulseExpanding = true;
    const legendNodes  = cy.nodes('[?isLegend]');

    const runPulse = () => {
      const targetOpacity = pulseExpanding ? 0.22 : 0;
      legendNodes.animate(
        { style: { 'overlay-opacity': targetOpacity } },
        { duration: 950, easing: 'ease-in-out', complete: () => { pulseExpanding = !pulseExpanding; } }
      );
    };
    const firstPulseTimeout = setTimeout(runPulse, 1800);
    pulseRef.current = setInterval(runPulse, 1000);

    // ── Deep Cut Purple Pulse Animation ───────────────────
    // Slower, subtler than the legend pulse — like a vinyl
    // record spinning at 33rpm next to a gold-plated turntable.
    let dcPulseExpanding = true;
    const deepCutNodes = cy.nodes('[?isDeepCut]');

    if (deepCutNodes.length > 0) {
      const runDcPulse = () => {
        const targetOpacity = dcPulseExpanding ? 0.18 : 0;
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
    const mentorEdges = cy.edges('[?isMentorEdge]');
    startMarchingAnts(mentorEdges);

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
      cy.elements().removeClass('faded highlighted');
      node.closedNeighborhood().addClass('highlighted');
      cy.elements().not(node.closedNeighborhood()).addClass('faded');
    });

    cy.on('tap', evt => {
      if (evt.target === cy) {
        cy.elements().removeClass('faded highlighted');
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
    cy.on('viewport', () => { window.stopCurrentLayout?.(); });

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
      cy.elements().removeClass('faded highlighted');
      edge.addClass('highlighted');
      edge.source().addClass('highlighted');
      edge.target().addClass('highlighted');
      cy.elements()
        .not(edge)
        .not(edge.source())
        .not(edge.target())
        .addClass('faded');
    });

    // ── Hover Focus Mode ──────────────────────────────────────
    // Think of it like a spotlight on stage: when you hover a node,
    // the rest of the graph fades to near-invisible so you can read
    // the 1st-degree neighborhood without the clutter of 160+ nodes.
    //
    // We use a separate class pair (hover-faded / hover-highlighted)
    // so hover and click-selection can coexist independently.
    cy.on('mouseover', 'node', evt => {
      containerRef.current.style.cursor = 'pointer';
      const hoveredNode = evt.target;
      const neighborhood = hoveredNode.closedNeighborhood(); // node + its edges + their other endpoints
      cy.elements().addClass('hover-faded');
      neighborhood.removeClass('hover-faded');
      neighborhood.addClass('hover-highlighted');
    });

    cy.on('mouseout', 'node', () => {
      containerRef.current.style.cursor = 'default';
      cy.elements().removeClass('hover-faded hover-highlighted');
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
    let zoomRaf = null;
    cy.on('zoom', () => {
      if (zoomRaf) return;  // throttle to one pass per animation frame
      zoomRaf = requestAnimationFrame(() => {
        zoomRaf = null;
        const z = Math.max(0.05, cy.zoom());
        // targetSize for a 50px base node; all others scale proportionally
        const targetSize = Math.max(50, 80 / z);
        cy.nodes().forEach(node => {
          const base = node.data('size');
          // Cap at 8× to prevent runaway overlap at extreme zoom-out
          const newSize = Math.min(base * 8, Math.max(base, targetSize * (base / 50)));
          node.style({ width: newSize, height: newSize });
        });
      });
    });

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
  }, [data, filter]); // eslint-disable-line

  // tabIndex={-1}: makes the div programmatically focusable (cy.container().focus() works)
  // without adding it to the keyboard tab order.
  return <div ref={containerRef} id="cy" className="graph-container" tabIndex={-1} />;
}
