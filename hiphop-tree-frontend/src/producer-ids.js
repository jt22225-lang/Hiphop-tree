// Producers on the outer "producer ring": Verified Architects plus the producers listed here. GraphView
// pins them on a circle around the rest (layout gravity wells) and gives them the producer ring style.
// Add a new producer's id here (and make sure it has a node in graph.json); it changes the layout, so
// it needs npm run layout like any graph change.
import { LEGEND_IDS } from './architect-ids';

export const PRODUCER_IDS = [
  'havoc', 'q-tip', 'dj-quik', 'dj-muggs', 'daz-dillinger',
  'dj-mustard', 'swizz-beatz', 'hit-boy', 'kal-banx', 'dj-paul',
  'metro-boomin', 'organized-noize', '9th-wonder',
  'daringer', 'beat-butcha',  // Griselda sonic architects
  'large-professor', 'diamond-d', 'buckwild', 'hi-tek', 'erick-sermon',  // 90s East Coast (expansion batch 1)
  'lil-jon', 'dj-screw',  // regional scenes: crunk and chopped-and-screwed (expansion batch 2)
  'dj-dahi',  // Kendrick, J. Cole, Drake, Big Sean, Mac Miller (first Artist Research Agent addition)
];

export const PRODUCER_PERIMETER_IDS = new Set([...LEGEND_IDS, ...PRODUCER_IDS]);
