// Graph visual encodings: the single source for the Cytoscape stylesheet (cyStylesheet() below, used by
// GraphView.js) and the legend swatches (GraphLegend.js). Change a value here and the graph, the bottom
// bar and the "How to read the graph" popover all follow. scripts/check-legend.mjs (prebuild) fails the
// build if a legend entry isn't backed by a stylesheet rule with the same value.
//
// No imports here: the prebuild check loads this file in plain Node.


export const LEGEND_GOLD    = '#FFD700';  // Verified Architect ring and pulse, collective hub frame
export const PRODUCER_COLOR = '#FFD700';  // Producers on the outer ring
export const DEEP_CUT_COLOR = '#a855f7';  // Vinyl purple — Deep Cut ring and tint
export const SELECTED_COLOR = '#ffffff';
export const COLLECTIVE_GLOW_COLOR = '#f97316'; // overlay on members while a collective is focused
export const PLACEHOLDER_FILL = '#374151';      // plain dot shown until (or instead of) a photo
export const PHOTO_BACKGROUND = '#1a1a1a';
export const FALLBACK_EDGE_COLOR = '#6b7280';

export const TYPE_COLORS = {
  collaborative: '#f97316',
  // Mentorship edges use a brighter cyan to make the flow animation pop
  mentorship:    '#22d3ee',
  collective:    '#a855f7',
  familial:      '#4ade80',
};

const BASE_ERA_COLORS = {
  '80s':   '#a855f7',
  '90s':   '#e11d48',
  '2000s': '#f97316',
  '2010s': '#22d3ee',
  default: '#6b7280',   // era not recorded
};
export const ERA_COLORS = { ...BASE_ERA_COLORS, '2020s': '#ec4899' };
export const eraColor = era => ERA_COLORS[era] || ERA_COLORS.default;

export const NODE_SIZE = {
  min:         50,  // proportional base — 50px floor for artists
  degreeRange: 40,  // up to +40px for the best-connected artist
  legendBoost: 20,  // Verified Architects
  hub:         80,  // collective hub: fixed plate
};

export const NODE_BORDER = {
  base:        2,    // before a photo is applied
  baseOpacity: 0.6,
  photo:       3,    // once the photo is on
  legend:      4,
  deepCut:     3,
  hub:         5,
  selected:    5,
};

// Node kinds as drawn: the stylesheet rules and the legend swatches are both built from these
export const NODE_KINDS = {
  architect: { selector: 'node[?isLegend]', ring: LEGEND_GOLD, ringWidth: 6,
               ringStyle: 'double', glyph: null },
  deepCut:   { selector: 'node[?isDeepCut]', ring: DEEP_CUT_COLOR, ringWidth: NODE_BORDER.deepCut,
               ringStyle: 'dashed' },
  producer:  { selector: 'node[?isProducer][!isLegend]', ring: PRODUCER_COLOR, ringWidth: NODE_BORDER.photo,
               ringStyle: 'dotted' },
  hub:       { selector: 'node[?isHub]', ring: LEGEND_GOLD, ringWidth: NODE_BORDER.hub, ringStyle: 'solid',
               shape: 'round-rectangle' },
  selected:  { selector: 'node:selected', ring: SELECTED_COLOR, ringWidth: NODE_BORDER.selected },
};

export const PULSE = {
  legendOpacity:    0.22,  // gold glow behind Verified Architects
  deepCutOpacity:   0.18,  // purple overlay on Deep Cuts: fades in once (2.4 s after load), then stays
};

export const EDGE = {
  opacity:         0.55,
  arrowShape:      'triangle',
  arrowScale:      1.2,
  mentorDash:      [10, 5],  // mentorship: dashed, with "marching ants" flowing mentor → protégé
};

// Song-preview ("Sonic Link") edges: thick and opaque; mentorship ones keep their dashes, scaled to the
// thicker line, so type and direction stay readable
export const AUDIO_EDGE = { width: 14, opacity: 1, keepDashes: true, mentorDash: [14, 7], underlayOpacity: 0, underlayPadding: 0 };

// The Architect glow and the Deep Cut tint: drawn as round glows behind the node (Cytoscape's default
// overlay is a square), the Deep Cut tint is a fixed stylesheet value, and both go out with the rest of
// the node when it fades (selection, hover, collective focus). GraphView keeps the Architect pulse off
// faded nodes.
// legendGlowStatic: the Architect glow is a fixed stylesheet value too. The old pulse re-animated the 16
// Architects every second to the value they already had (invisible), restyling them every frame forever.
export const OVERLAY = { shape: 'ellipse', deepCutTintStatic: true, legendGlowStatic: true, quietWhenFaded: true };

// Overview (fitted) zoom: at 500 artists the fitted map draws nodes at a few px. These keep it legible.
export const OVERVIEW = {
  narrowPx:        640,  // graph width below this counts as a phone
  minNodePx:       14,   // desktop: never draw a node smaller than this on screen
  minNodePxPhone:  6,    // phone, pinched out: smaller, or 500 nodes would pile on top of each other
  labelPx:         12,   // desktop: Verified Architect and hub labels stay this big when zoomed out
  phoneStartNodePx: 16,  // phone: open zoomed in until a typical node is this big
  antsMinDashPx:   3,    // mentorship "marching ants" run only when a dash is at least this long on screen
  arrowMinPx:      2,    // arrowheads are drawn only from this size on screen (fitted overview: ~1 px, a third
                         // of every redraw); GraphView switches them when the view stops moving
  // Wheel/trackpad pinch zoom below snapshotMaxZoom scales a snapshot of the map (lines included) instead of
  // redrawing ~490 artists and ~1,400 lines every frame. A new one is taken each time the zoom has changed by
  // these factors, and the map is redrawn sharp snapshotIdleMs after the last step. From snapshotMaxZoom up,
  // artists keep their size and zooming is smooth without it.
  snapshotMaxZoom: 1.6, snapshotIn: 1.5, snapshotOut: 0.9, snapshotIdleMs: 150,
  moveIdleMs:      180,  // photos come back this long after the view stops moving (pan, zoom, fly-to)
  photosPerFrameAfterMove: 120, // …this many per frame, on-screen first (all at once was one long task)
  photoEveryMs:    1000, // photos arriving after Enter are applied at most this often…
  photosPerFlush:  200,  // …this many at a time. Each application restyles those nodes and redraws the whole
                         // graph (then again as their textures are cached), so few, larger batches
};

// Label collisions (GraphView): where labels would overlap, only the higher-priority one is drawn (Verified
// Architects, then crew hubs, then weight, then connections). Worked out when the view stops moving, never per
// frame. A drawn label's node goes above the others (shownZ), so no other node's photo can cover the label; the
// selected artist and its neighbours always keep theirs (and are big enough to read when zoomed out).
export const LABELS = { shownZ: 20, gapPx: 2 };

// Era not recorded: no coloured ring at all (a grey ring read as the 2020s pink to red-green colour-blind
// viewers). Architects, producers, Deep Cuts and hubs keep their own rings.
export const ERA_UNKNOWN = { selector: 'node[?photoOk][!era][!isLegend][!isProducer][!isDeepCut][!isHub]', ringOpacity: 0 };

export const STATE_OPACITY = {
  faded:          0.1,   // click: everything outside the clicked artist's neighbourhood
  hoverFaded:     0.08,  // hover: same, lighter-touch
  collectiveDim:  0.07,  // collective focus: non-members
  yearFaded:      0.06,  // timeline: connections after the chosen year
  collectiveGlow: 0.18,  // collective focus: overlay on members
  collectiveEdge: 0.95,  // collective focus: lines touching a member
};

// Connection types in bar order, with the representative edge each legend sample is drawn from
export const CONNECTIONS = [
  { type: 'collaborative', label: 'Collaboration', rel: { type: 'collaborative' },
    meaning: 'Featured on or produced each other\'s music.' },
  { type: 'mentorship', label: 'Mentorship', rel: { type: 'mentorship' },
    meaning: 'Signed, discovered, mentored or influenced; dashes flow toward the protégé.' },
  { type: 'collective', label: 'Collective', rel: { type: 'collective', subtype: 'member_of' },
    meaning: 'Same crew, group or label (member of, co-founded, signed to).' },
  { type: 'familial', label: 'Family', rel: { type: 'familial', strength: 1 },
    meaning: 'Family ties: siblings and cousins.' },
];

// Edge width in model px. member_of and mentorship are heavy structural bonds, collaborations
// prominent, collective/familial ties scaled by strength (min 4px).
export function edgeWidth(rel, isLegendEdge) {
  if (rel.subtype === 'member_of') return 10;
  if (rel.type === 'mentorship') return 10;
  if (rel.type === 'collaborative') return 8;
  return Math.max(4, rel.strength * (isLegendEdge ? 8 : 5));
}

// Photo ring rule: every node with a loaded photo except hubs, whose frame is their identity
export const PHOTO_OK = 'node[?photoOk][!isHub]';

const PLACEHOLDER_IMAGE = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23${PLACEHOLDER_FILL.slice(1)}'/%3E%3C/svg%3E`;

// ── Cytoscape stylesheet ─────────────────────────────────────
// Cytoscape applies every matching rule in order and the LAST one wins (no CSS-style specificity), so:
//   1. element kinds (nodes, photos, edges, song previews)
//   2. node:selected
//   3. interaction states (highlight, collective, hover), with the fades after the highlights
//   4. the timeline ghost last, so a future connection stays faint whatever else is going on
// Photos are data (data(photo) / photoOk), never node.style() bypasses, which would beat every rule.
export function cyStylesheet() {
  const k = NODE_KINDS;
  const fade = (opacity, duration, timing) => ({
    'opacity': opacity, 'transition-property': 'opacity', 'transition-duration': duration,
    ...(timing ? { 'transition-timing-function': timing } : {}),
  });
  return [
    // ── 1. Kinds ──
    { selector: 'node', style: {
      'width': 'data(size)', 'height': 'data(size)',
      'background-color': 'data(color)', 'background-opacity': 1,
      // Neutral grey disc until a photo (or the initial avatar) arrives
      'background-image': PLACEHOLDER_IMAGE, 'background-fit': 'cover', 'background-clip': 'node',
      'label': 'data(displayLabel)', 'color': '#ffffff', 'font-size': 'data(fontSize)',
      'font-family': 'Segoe UI, system-ui, sans-serif', 'font-weight': 600,
      'text-valign': 'bottom', 'text-halign': 'center', 'text-margin-y': 6,
      'text-outline-color': '#000000', 'text-outline-width': 3,
      'border-width': NODE_BORDER.base, 'border-color': 'data(color)', 'border-opacity': NODE_BORDER.baseOpacity,
      // Labels for lower-weight nodes disappear when zoomed far out; Legends always stay readable
      'min-zoomed-font-size': 'data(fontSize)',
    } },
    // Producers: gold ring (the same colour their data carries); width comes from the photo rule below
    { selector: k.producer.selector, style: {
      'border-color': k.producer.ring,
      ...(k.producer.ringStyle !== 'solid' ? { 'border-style': k.producer.ringStyle } : {}),
    } },
    { selector: k.architect.selector, style: {
      'border-width': k.architect.ringWidth, 'border-color': k.architect.ring, 'border-opacity': 1,
      ...(k.architect.ringStyle !== 'solid' ? { 'border-style': k.architect.ringStyle } : {}),
      'font-size': 15, 'font-weight': 700, 'text-outline-width': 3,
      'overlay-color': LEGEND_GOLD, 'overlay-padding': 4,
      'overlay-opacity': OVERLAY.legendGlowStatic ? PULSE.legendOpacity : 0,
      ...(OVERLAY.shape ? { 'overlay-shape': OVERLAY.shape } : {}),
      'z-index': 10, 'min-zoomed-font-size': 4,
    } },
    { selector: k.deepCut.selector, style: {
      'border-width': k.deepCut.ringWidth, 'border-color': k.deepCut.ring, 'border-opacity': 1,
      ...(k.deepCut.ringStyle !== 'solid' ? { 'border-style': k.deepCut.ringStyle } : {}),
      'overlay-color': DEEP_CUT_COLOR, 'overlay-padding': 3,
      'overlay-opacity': OVERLAY.deepCutTintStatic ? PULSE.deepCutOpacity : 0,
      ...(OVERLAY.shape ? { 'overlay-shape': OVERLAY.shape } : {}),
      'z-index': 5,
    } },
    { selector: k.hub.selector, style: {
      'border-width': k.hub.ringWidth, 'border-color': k.hub.ring, 'border-opacity': 1, 'border-style': 'solid',
      ...(k.hub.shape !== 'ellipse' ? { 'shape': k.hub.shape } : {}),
      'font-weight': 700, 'text-outline-width': 3, 'min-zoomed-font-size': 4, 'z-index': 8,
    } },
    // Photo (or initial avatar) applied: GraphView sets data(photo); photoOk once the real photo loaded.
    // These sit where the old per-node bypass sat in effect (over the kind rules), but under :selected.
    // Hubs keep their gold frame with a photo too (the old bypass replaced it with the era ring).
    { selector: 'node[photo]', style: { 'background-image': 'data(photo)' } },
    { selector: PHOTO_OK, style: {
      'background-color': PHOTO_BACKGROUND,
      'border-width': NODE_BORDER.photo, 'border-color': 'data(color)', 'border-opacity': 1,
    } },
    { selector: 'node[?photoOk][?isHub]', style: { 'background-color': PHOTO_BACKGROUND } },
    { selector: `${PHOTO_OK}${k.architect.selector.slice(4)}`, style: {
      'border-width': k.architect.ringWidth, 'border-color': k.architect.ring,
    } },
    { selector: ERA_UNKNOWN.selector, style: { 'border-opacity': ERA_UNKNOWN.ringOpacity } },
    { selector: 'edge', style: {
      'line-color': 'data(color)', 'target-arrow-color': 'data(color)',
      'target-arrow-shape': EDGE.arrowShape, 'arrow-scale': EDGE.arrowScale, 'curve-style': 'bezier',
      'width': 'data(width)', 'opacity': EDGE.opacity,
      'label': 'data(label)', 'font-size': 24, 'font-weight': 600, 'color': '#e0e0e0',
      'text-background-color': '#000000', 'text-background-opacity': 0.8, 'text-background-padding': '4px',
      'text-rotation': 'autorotate',
    } },
    // Arrowheads smaller than OVERVIEW.arrowMinPx on screen: not drawn (GraphView sets the class by zoom)
    { selector: 'edge.no-arrow', style: { 'target-arrow-shape': 'none' } },
    { selector: 'edge[?isLegendEdge]', style: { 'line-style': 'solid' } },
    { selector: 'edge[?isMentorEdge]', style: {
      'line-style': 'dashed', 'line-dash-pattern': EDGE.mentorDash, 'line-dash-offset': 0,
    } },
    { selector: 'edge:selected', style: { 'opacity': 1 } },
    { selector: 'edge[?hasAudio]', style: {
      ...(AUDIO_EDGE.width ? { 'width': AUDIO_EDGE.width } : {}),
      ...(AUDIO_EDGE.keepDashes ? {} : { 'line-style': 'solid' }),
      ...(AUDIO_EDGE.underlayOpacity ? { 'underlay-color': 'data(color)', 'underlay-opacity': AUDIO_EDGE.underlayOpacity, 'underlay-padding': AUDIO_EDGE.underlayPadding } : {}),
      'z-index': 999, 'opacity': AUDIO_EDGE.opacity,
    } },
    ...(AUDIO_EDGE.mentorDash ? [{ selector: 'edge[?hasAudio][?isMentorEdge]', style: { 'line-dash-pattern': AUDIO_EDGE.mentorDash } }] : []),

    // ── 2. Selected ──
    { selector: k.selected.selector, style: {
      'border-width': k.selected.ringWidth, 'border-color': k.selected.ring, 'border-opacity': 1, 'border-style': 'solid',
    } },

    // ── 3. States: each highlight before the fade that has to beat it ──
    { selector: '.highlighted', style: { 'opacity': 1, 'transition-property': 'opacity', 'transition-duration': '0.25s' } },
    { selector: '.faded', style: fade(STATE_OPACITY.faded, '0.25s') },
    ...(OVERLAY.quietWhenFaded ? [{ selector: 'node.faded', style: { 'overlay-opacity': 0 } }] : []),
    // Crew spotlight after .faded: the whole crew lights up, not just the members connected to the open artist
    { selector: '.collective-glow', style: {
      'opacity': 1, 'overlay-opacity': STATE_OPACITY.collectiveGlow, 'overlay-color': COLLECTIVE_GLOW_COLOR,
      'overlay-padding': 6, 'transition-property': 'opacity overlay-opacity', 'transition-duration': '0.35s',
      'transition-timing-function': 'ease-out',
    } },
    { selector: 'node[?isLegend].collective-glow', style: { 'overlay-color': LEGEND_GOLD, 'overlay-opacity': 0.25, 'overlay-padding': 8 } },
    { selector: 'edge.collective-glow', style: { 'opacity': STATE_OPACITY.collectiveEdge, 'overlay-opacity': 0 } },
    { selector: '.collective-dim', style: fade(STATE_OPACITY.collectiveDim, '0.35s', 'ease-out') },
    { selector: '.hover-highlighted', style: { 'opacity': 1, 'transition-property': 'opacity', 'transition-duration': '0.18s', 'transition-timing-function': 'ease-out' } },
    { selector: '.hover-faded', style: fade(STATE_OPACITY.hoverFaded, '0.18s', 'ease-out') },
    // Lines switch instantly: animating opacity on ~570 lines every frame made hover and collective
    // focus far slower; nodes keep their fade-in/out.
    { selector: 'edge.faded, edge.highlighted, edge.collective-dim, edge.collective-glow, edge.hover-faded, edge.hover-highlighted',
      style: { 'transition-duration': '0s' } },

    ...(OVERLAY.quietWhenFaded ? [{ selector: 'node.hover-faded, node.collective-dim', style: { 'overlay-opacity': 0 } }] : []),

    // Label collisions (LABELS): the selected artist and its neighbours are readable at any zoom; a label that
    // lost to a higher-priority one is not drawn; a drawn label's node sits above the rest
    { selector: 'node.label-focus', style: { 'min-zoomed-font-size': 4 } },
    { selector: 'node.label-shown', style: { 'z-index': LABELS.shownZ } },
    { selector: 'node.label-hidden', style: { 'text-opacity': 0 } },

    // While the view moves: plain era-coloured dots instead of photos (drawing hundreds of photos every
    // frame made panning and zooming slow); GraphView adds .moving and removes it when the view stops
    { selector: 'node.moving', style: { 'background-image': 'none', 'background-color': 'data(color)' } },

    // Connection filter: the other types are hidden, nothing moves (no layout run)
    { selector: 'edge.filtered-out', style: { 'display': 'none' } },

    // ── 4. Timeline ──
    { selector: 'edge.year-faded', style: { 'opacity': STATE_OPACITY.yearFaded } },
  ];
}
