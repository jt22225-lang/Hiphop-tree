// Bottom legend/filter bar and the "How to read the graph" popover. Every swatch is drawn from
// graph-styles.js, the same values GraphView's Cytoscape stylesheet uses, so the key can't drift
// from the graph. Static: nothing here touches Cytoscape or the network.
import React, { useEffect, useRef, useState } from 'react';
import {
  LEGEND_GOLD, PRODUCER_COLOR, DEEP_CUT_COLOR, PLACEHOLDER_FILL, PHOTO_BACKGROUND, COLLECTIVE_GLOW_COLOR,
  TYPE_COLORS, ERA_COLORS, NODE_BORDER, PULSE, EDGE, STATE_OPACITY, edgeWidth,
} from './graph-styles';

// Connection types in bar order, with the representative edge each sample is drawn from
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

const ALL_MEANING = 'Show every connection (the full map).';
const VA_MEANING = 'Hand-picked producers and architects who shaped the sound; gold ring that pulses.';
const DC_MEANING = 'Lower-profile artist linked directly to a Verified Architect; purple ring.';
const eraMeaning = era => `Artists who broke through in the ${era}: their photo ring is this colour.`;
const eraColor = era => ERA_COLORS[era] || ERA_COLORS.default;

// ── Swatches ─────────────────────────────────────────────────
const SAMPLE_SCALE = 0.32; // model px → swatch px

export function EdgeSample({ rel, color, audio = false, width = 30 }) {
  const w = (audio ? EDGE.audioWidth : edgeWidth(rel, false)) * SAMPLE_SCALE;
  const dashed = !audio && rel.type === 'mentorship';
  const c = color || TYPE_COLORS[rel.type];
  const end = width - 8;
  return (
    <svg className="lg-edge-sample" width={width} height="14" viewBox={`0 0 ${width} 14`} aria-hidden="true" focusable="false">
      <line x1="2" y1="7" x2={end} y2="7" stroke={c} strokeWidth={w}
        className={dashed ? 'lg-ants' : undefined}
        strokeDasharray={dashed ? EDGE.mentorDash.map(d => d * SAMPLE_SCALE * 1.4).join(' ') : undefined} />
      {EDGE.arrowShape === 'triangle' && <path d={`M${end - 1} 2.5 L${width - 1} 7 L${end - 1} 11.5 Z`} fill={c} />}
    </svg>
  );
}

// A node as it looks on the graph: photo (stand-in silhouette) with its ring, or a plain dot
export function NodeSwatch({ ring, ringWidth = NODE_BORDER.photo, ringOpacity = 1, glow, tint, plain = false, size = 22 }) {
  const c = size / 2;
  const r = c - 3;
  const sw = Math.max(1.25, ringWidth * 0.5);
  return (
    <svg className="lg-node-swatch" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
      {glow && <circle cx={c} cy={c} r={r + 1.5} fill="none" stroke={glow} strokeOpacity={Math.min(1, PULSE.legendOpacity * 3)} strokeWidth="3" />}
      {plain ? (
        <circle cx={c} cy={c} r={r} fill={PLACEHOLDER_FILL} stroke={ring} strokeOpacity={ringOpacity} strokeWidth={sw} />
      ) : (
        <>
          <circle cx={c} cy={c} r={r} fill={PHOTO_BACKGROUND} />
          <circle cx={c} cy={c - r * 0.22} r={r * 0.36} fill="#8b8f98" />
          <path d={`M${c - r * 0.72} ${c + r * 0.82} Q${c} ${c + r * 0.05} ${c + r * 0.72} ${c + r * 0.82} Z`} fill="#8b8f98" />
          {tint && <circle cx={c} cy={c} r={r} fill={tint} fillOpacity={PULSE.deepCutOpacity} />}
          <circle cx={c} cy={c} r={r} fill="none" stroke={ring} strokeWidth={sw} />
        </>
      )}
    </svg>
  );
}

export const VerifiedArchitectSwatch = props => <NodeSwatch ring={LEGEND_GOLD} ringWidth={NODE_BORDER.legend} glow={LEGEND_GOLD} {...props} />;
export const DeepCutSwatch = props => <NodeSwatch ring={DEEP_CUT_COLOR} ringWidth={NODE_BORDER.deepCut} tint={DEEP_CUT_COLOR} {...props} />;

const Check = () => (
  <svg className="lg-check" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
    <path d="M2 6.5 L5 9.2 L10 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ── Bottom bar ───────────────────────────────────────────────
export function LegendBar({ filter, onFilter, counts, total, eras, eraCounts }) {
  const pill = (key, label, count, meaning, swatch) => {
    const on = filter === key;
    return (
      <button key={key} type="button" className={`lg-pill ${on ? 'lg-pill-on' : ''}`} aria-pressed={on}
        title={meaning} aria-description={meaning} onClick={() => onFilter(key)}>
        {on ? <Check /> : <span className="lg-check-space" aria-hidden="true" />}
        {swatch && <span className="lg-swatch-chip">{swatch}</span>}
        <span className="lg-pill-label">{label}</span>
        <span className="lg-count">{count}</span>
      </button>
    );
  };
  return (
    <nav className="lg-bar" aria-label="Graph key and connection filter">
      <div className="lg-group" role="group" aria-labelledby="lg-h-conn">
        <h2 className="lg-heading" id="lg-h-conn">Connections</h2>
        <div className="lg-items">
          {pill('all', 'All', total, ALL_MEANING, null)}
          {CONNECTIONS.map(c => pill(c.type, c.label, counts[c.type] || 0, c.meaning, <EdgeSample rel={c.rel} />))}
          {filter !== 'all' && (
            <button type="button" className="lg-reset" onClick={() => onFilter('all')} title={ALL_MEANING}>Reset</button>
          )}
        </div>
      </div>
      <div className="lg-group" role="group" aria-labelledby="lg-h-era">
        <h2 className="lg-heading" id="lg-h-era">Era</h2>
        <ul className="lg-items lg-key">
          {eras.map(era => (
            <li key={era} className="lg-key-item" title={eraMeaning(era)}>
              <NodeSwatch ring={eraColor(era)} size={20} />
              <span>{era}</span>
              {eraCounts[era] ? <span className="lg-count">{eraCounts[era]}</span> : null}
            </li>
          ))}
        </ul>
      </div>
      <div className="lg-group" role="group" aria-labelledby="lg-h-hl">
        <h2 className="lg-heading" id="lg-h-hl">Highlights</h2>
        <ul className="lg-items lg-key">
          <li className="lg-key-item" title={VA_MEANING}><VerifiedArchitectSwatch size={20} /><span><span aria-hidden="true">♛ </span>Verified Architect</span></li>
          <li className="lg-key-item" title={DC_MEANING}><DeepCutSwatch size={20} /><span><span aria-hidden="true">💿 </span>Deep Cut</span></li>
        </ul>
      </div>
    </nav>
  );
}

// ── "i" button + popover ─────────────────────────────────────
const POPOVER_ID = 'graph-legend-popover';

export function LegendInfo({ eras }) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);
  const popRef = useRef(null);

  const close = (returnFocus = true) => {
    setOpen(false);
    if (returnFocus) btnRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    popRef.current?.focus();
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    const onDown = e => {
      if (popRef.current?.contains(e.target) || btnRef.current?.contains(e.target)) return;
      close(false); // outside click: the click goes on to whatever was clicked, so focus follows it
    };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('pointerdown', onDown, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('pointerdown', onDown, true);
    };
  }, [open]); // eslint-disable-line

  return (
    <>
      <button ref={btnRef} type="button" className={`lg-info-btn ${open ? 'lg-info-btn-on' : ''}`}
        aria-label="Graph legend" aria-expanded={open} aria-controls={POPOVER_ID}
        title="How to read the graph" onClick={() => (open ? close() : setOpen(true))}>
        <span aria-hidden="true">i</span>
      </button>
      {open && <LegendPopover ref={popRef} eras={eras} onClose={() => close()} />}
    </>
  );
}

const Row = ({ swatch, children }) => (
  <li className="lg-row"><span className="lg-row-swatch">{swatch}</span><span>{children}</span></li>
);

const Glyph = ({ children }) => <span className="lg-glyph" aria-hidden="true">{children}</span>;

const LegendPopover = React.forwardRef(function LegendPopover({ eras, onClose }, ref) {
  return (
    <div ref={ref} id={POPOVER_ID} className="lg-popover" role="dialog" aria-modal="false"
      aria-labelledby="lg-pop-title" tabIndex={-1}>
      <div className="lg-pop-head">
        <h2 id="lg-pop-title">How to read the graph</h2>
        <button type="button" className="lg-pop-close" aria-label="Close" onClick={onClose}>✕</button>
      </div>
      <div className="lg-pop-body">
        <section>
          <h3>Connections</h3>
          <ul>
            {CONNECTIONS.map(c => <Row key={c.type} swatch={<EdgeSample rel={c.rel} width={40} />}><b>{c.label}</b>: {c.meaning}</Row>)}
            <Row swatch={<EdgeSample rel={{ type: 'collaborative' }} audio width={40} />}><b>Thick, bright line</b> (in its type's colour): has a song preview you can play; click the line.</Row>
            <Row swatch={<Glyph>→</Glyph>}>Arrows point from the first artist to the second (mentor → protégé).</Row>
          </ul>
        </section>
        <section>
          <h3>Nodes</h3>
          <ul>
            <Row swatch={<NodeSwatch ring={ERA_COLORS['2010s']} />}>Each circle is an artist; the photo ring shows their era ({eras.join(', ')}).</Row>
            <Row swatch={<NodeSwatch ring={ERA_COLORS['90s']} ringWidth={NODE_BORDER.base} ringOpacity={NODE_BORDER.baseOpacity} plain />}>Plain grey dot: no photo available (or still loading).</Row>
            <Row swatch={<NodeSwatch ring={ERA_COLORS.default} />}>Grey ring: 2020s, or era not recorded.</Row>
            <Row swatch={<span className="lg-sizes"><NodeSwatch ring={ERA_COLORS['90s']} size={14} /><NodeSwatch ring={ERA_COLORS['90s']} size={22} /></span>}>Bigger circle = more connections.</Row>
            <Row swatch={<NodeSwatch ring={PRODUCER_COLOR} />}>Gold ring without the pulse: a producer, placed on the outer ring.</Row>
            <Row swatch={<NodeSwatch ring={LEGEND_GOLD} ringWidth={NODE_BORDER.hub} plain size={26} />}>Large circle with a thick gold frame: a collective or label hub (e.g. TDE).</Row>
          </ul>
        </section>
        <section>
          <h3>Highlights</h3>
          <ul>
            <Row swatch={<VerifiedArchitectSwatch />}><b>Verified Architect</b>: on a hand-picked list of producers and architects; gold ring that pulses, ♛ in the sidebar.</Row>
            <Row swatch={<DeepCutSwatch />}><b>Deep Cut</b>: not an Architect, at or below the median number of connections, and linked directly to an Architect; purple ring, 💿 in the sidebar.</Row>
          </ul>
        </section>
        <section>
          <h3>States</h3>
          <ul>
            <Row swatch={<span className="lg-state lg-state-focus"><NodeSwatch ring={ERA_COLORS['2010s']} size={16} /><span style={{ opacity: STATE_OPACITY.faded * 3 }}><NodeSwatch ring={ERA_COLORS['90s']} size={16} /></span></span>}>Click an artist: it and its direct connections stay bright, other artists fade. Hovering does the same.</Row>
            <Row swatch={<span className="lg-state"><span className="lg-glow" style={{ background: COLLECTIVE_GLOW_COLOR }} /><NodeSwatch ring={ERA_COLORS['2010s']} size={16} /></span>}>Collective focus (a badge in the sidebar): members glow orange, everyone else dims. Click the background to exit.</Row>
            <Row swatch={<span style={{ opacity: STATE_OPACITY.yearFaded * 4 }}><EdgeSample rel={{ type: 'collaborative' }} /></span>}>Timeline on: connections after the chosen year turn into faint ghosts.</Row>
          </ul>
        </section>
        <section>
          <h3>How to use the bar</h3>
          <ul>
            <Row swatch={<Glyph>✓</Glyph>}>Click a connection type to show only those links; the map rearranges (a few seconds).</Row>
            <Row swatch={<Glyph>↺</Glyph>}>One type at a time: picking another replaces it. All or Reset brings back the full map.</Row>
            <Row swatch={<Glyph>ⓘ</Glyph>}>Era and Highlights are a key to the colours, not filters.</Row>
          </ul>
        </section>
        <section>
          <h3>Sidebar symbols</h3>
          <ul>
            <Row swatch={<Glyph>♛</Glyph>}>Verified Architect.</Row>
            <Row swatch={<Glyph>💿</Glyph>}>Deep Cut.</Row>
            <Row swatch={<span className="lg-src-badge">Wikipedia</span>}>Source badges: where the connection is documented (opens a new tab).</Row>
            <Row swatch={<Glyph>▶</Glyph>}>Play this connection's song preview.</Row>
            <Row swatch={<Glyph>🔍</Glyph>}>Fly the map to that artist.</Row>
            <Row swatch={<Glyph>🎤</Glyph>}>Look up songs crediting both artists on Genius.</Row>
            <Row swatch={<span className="lg-new-badge">3 new</span>}>Wikidata: relationships Wikidata lists that aren't in the graph yet.</Row>
          </ul>
        </section>
      </div>
    </div>
  );
});
