// Graph visual encodings: the single source for the Cytoscape stylesheet (GraphView.js) and the
// legend swatches (GraphLegend.js). Change a value here and the graph, the bottom bar and the
// "How to read the graph" popover all follow.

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

export const ERA_COLORS = {
  '80s':   '#a855f7',
  '90s':   '#e11d48',
  '2000s': '#f97316',
  '2010s': '#22d3ee',
  default: '#6b7280',
};

export const NODE_SIZE = {
  min:         50,  // proportional base — 50px floor for artists
  degreeRange: 40,  // up to +40px for the best-connected artist
  legendBoost: 20,  // Verified Architects
  hub:         80,  // collective hub: fixed plate
};

export const NODE_BORDER = {
  base:        2,    // before a photo is applied
  baseOpacity: 0.6,
  photo:       3,    // once the photo (or initial avatar) is on
  legend:      4,
  deepCut:     3,
  hub:         5,
  selected:    5,
};

export const PULSE = {
  legendOpacity:    0.22,  // gold overlay pulse on Verified Architects
  deepCutOpacity:   0.18,  // purple overlay on Deep Cuts
};

export const EDGE = {
  opacity:         0.55,
  legendOpacity:   0.75,
  mentorOpacity:   0.85,
  arrowShape:      'triangle',
  arrowScale:      1.2,
  mentorDash:      [10, 5],  // mentorship: dashed, with "marching ants" flowing mentor → protégé
  audioWidth:      14,       // Sonic Link edges (a song preview is attached): thick, solid, opacity 1
};

export const STATE_OPACITY = {
  faded:          0.1,   // click: everything outside the clicked artist's neighbourhood
  hoverFaded:     0.08,  // hover: same, lighter-touch
  collectiveDim:  0.07,  // collective focus: non-members
  yearFaded:      0.06,  // timeline: connections after the chosen year
  collectiveGlow: 0.18,  // collective focus: overlay on members
};

// Edge width in model px. member_of and mentorship are heavy structural bonds, collaborations
// prominent, collective/familial ties scaled by strength (min 4px).
export function edgeWidth(rel, isLegendEdge) {
  if (rel.subtype === 'member_of') return 10;
  if (rel.type === 'mentorship') return 10;
  if (rel.type === 'collaborative') return 8;
  return Math.max(4, rel.strength * (isLegendEdge ? 8 : 5));
}
