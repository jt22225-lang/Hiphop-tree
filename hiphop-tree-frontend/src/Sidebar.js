import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import WikidataPanel from './WikidataPanel';
import { useArtistImage, getAvatarColors } from './useArtistImage';
import { LEGEND_IDS } from './architect-ids';

// Verified Architects (crown treatment): LEGEND_IDS from src/architect-ids.js, shared with GraphView and App

// ── Verified Architect Badge ─────────────────────────────────
function VerifiedArchitectBadge() {
  return (
    <div className="verified-architect-banner">
      <span className="va-crown">♛</span>
      <div className="va-text">
        <span className="va-title">Verified Architect</span>
        <span className="va-subtitle">Founding Producer · Hall of Legend</span>
      </div>
    </div>
  );
}

// ── Deep Cut Badge ───────────────────────────────────────────
// The Vinyl purple badge — for artists obscure to mainstream
// audiences but inextricably linked to legendary work.
// Like finding a first-press 7" that influenced an entire genre.
function DeepCutBadge() {
  return (
    <div className="deep-cut-banner">
      <span className="dc-icon">💿</span>
      <div className="dc-text">
        <span className="dc-title">Deep Cut</span>
        <span className="dc-subtitle">Obscure Node · High-Impact Connection</span>
      </div>
      <span className="dc-tooltip" title="This artist has a low public profile but is directly linked to a Verified Architect or a landmark album. The algorithm found the hidden gem.">
        ⓘ
      </span>
    </div>
  );
}

// ── Role Evolution Section ────────────────────────────────────
// Derives "Protégé" vs "Mentor" from the direction of mentorship
// edges and the year they were formed. This is how we tell the
// story of an artist growing from student to teacher over time.
//
// Think of it like a river delta — each branch is a protégé
// relationship that splits off as the mentor becomes more central.
function RoleEvolutionCard({ artist, connections, graphData, activeYear }) {
  const mentorConnections = connections.filter(r => r.type === 'mentorship');
  if (mentorConnections.length === 0) return null;

  const asProtege = mentorConnections.filter(r => r.target === artist.id);
  const asMentor  = mentorConnections.filter(r => r.source === artist.id);

  // Year-filtered views
  const activeProtege = asProtege.filter(r => !activeYear || !r.year || r.year <= activeYear);
  const activeMentor  = asMentor.filter(r  => !activeYear || !r.year || r.year <= activeYear);

  if (activeProtege.length === 0 && activeMentor.length === 0) return null;

  // Derive "first mentor link" year to label the journey
  const protegeYears = asProtege.filter(r => r.year).map(r => r.year);
  const mentorYears  = asMentor.filter(r => r.year).map(r => r.year);
  const firstAsProtege = protegeYears.length ? Math.min(...protegeYears) : null;
  const firstAsMentor  = mentorYears.length  ? Math.min(...mentorYears)  : null;

  return (
    <div className="role-evolution-card">
      <div className="re-header">
        <span className="re-icon">🧬</span>
        <span className="re-title">Career Arc</span>
      </div>

      {/* Timeline bar — visual metaphor for the journey */}
      <div className="re-timeline">
        {activeProtege.length > 0 && (
          <div className="re-stage re-stage-protege">
            <span className="re-stage-dot" />
            <div className="re-stage-info">
              <span className="re-stage-label">Protégé</span>
              {firstAsProtege && (
                <span className="re-stage-year">since {firstAsProtege}</span>
              )}
              <span className="re-stage-count">
                {activeProtege.length} mentor{activeProtege.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        )}

        {activeProtege.length > 0 && activeMentor.length > 0 && (
          <div className="re-arrow">→</div>
        )}

        {activeMentor.length > 0 && (
          <div className="re-stage re-stage-mentor">
            <span className="re-stage-dot" />
            <div className="re-stage-info">
              <span className="re-stage-label">Mentor</span>
              {firstAsMentor && (
                <span className="re-stage-year">since {firstAsMentor}</span>
              )}
              <span className="re-stage-count">
                {activeMentor.length} protégé{activeMentor.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Founder's Note ─────────────────────────────────
function PersonalNoteCard({ note }) {
  if (!note) return null;
  return (
    <div className="personal-note-card">
      <div className="pn-header">
        <span className="pn-icon">📍</span>
        <span className="pn-label">Founder&apos;s Note</span>
      </div>
      <p className="pn-text">{note}</p>
    </div>
  );
}

// ── Cultural Impact Card ─────────────────────────────────────
function CulturalImpactCard({ impact }) {
  if (!impact) return null;

  // Handle both string and object formats
  if (typeof impact === 'string') {
    return (
      <div className="cultural-impact-card">
        <div className="pn-header">
          <span className="pn-icon">🎓</span>
          <span className="pn-label">Cultural Impact</span>
        </div>
        <p className="pn-text">{impact}</p>
      </div>
    );
  }

  // Handle structured impact object with highlights
  if (impact && impact.highlights && Array.isArray(impact.highlights)) {
    try {
      return (
        <div className="cultural-impact-card">
          <div className="pn-header">
            <span className="pn-icon">🎓</span>
            <span className="pn-label">Cultural Impact</span>
          </div>
          {impact.title && <h4 className="ci-title">{impact.title}</h4>}
          <ul className="ci-highlights">
            {impact.highlights.map((highlight, idx) => (
              <li key={`highlight-${idx}`} className="ci-highlight-item">
                {String(highlight)}
              </li>
            ))}
          </ul>
        </div>
      );
    } catch (err) {
      console.error('[Sidebar] Error rendering cultural impact:', err);
      return null;
    }
  }

  return null;
}

// Short role names for a row that combines several relationships with one artist
const ROLE_LABELS = {
  co_founded: 'Co-founder', co_founder: 'Co-founder', member_of: 'Member', former_member: 'Former member',
  signed_to: 'Signed', discovered_by: 'Discovered', mentored_by: 'Mentored', introduced_by: 'Introduced',
  influenced: 'Influence', influenced_by: 'Influence', featured_on: 'Featured', produced_by: 'Producer',
  co_produced: 'Co-producer', sibling: 'Sibling', cousin: 'Cousin', step_sibling: 'Step-sibling', rivalry: 'Rivalry',
};
const roleLabel = rel => ROLE_LABELS[rel.subtype]
  || (rel.subtype ? rel.subtype.replace(/_/g, ' ') : rel.type.charAt(0).toUpperCase() + rel.type.slice(1));
// Combined roles read in this order (Co-founder before Member), then oldest first
const ROLE_ORDER = Object.keys(ROLE_LABELS);
const roleRank = rel => { const i = ROLE_ORDER.indexOf(rel.subtype); return i < 0 ? ROLE_ORDER.length : i; };

// Guards here so SidebarPanel's hooks always run in the same order
export default function Sidebar(props) {
  if (!props.artist || !props.artist.id) {
    console.error('[Sidebar] Missing artist data');
    return null;
  }
  return <SidebarPanel {...props} />;
}

function SidebarPanel({
  artist,
  graphData,
  apiUrl,
  onClose,
  deepCutIds,         // ← Set<string>
  activeYear,         // ← current slider year
  artistImages,       // ← pre-cached image URLs from App.js prefetch
  onNodeSelect,       // ← jump to another artist (same as clicking a graph node)
  onCenterNode,       // ← animate camera to center on a node in the graph
  focusedCollective,  // ← currently focused collective ID | null
  onCollectiveFocus,  // ← (collectiveId) => void — toggle Label Focus mode
  onLinkAudio,        // ← (audioMeta | null) => void — fires the Sonic Link player
}) {
  const [bio, setBio]               = useState(null);
  const [bioLoading, setBioLoading] = useState(false);
  const [bioError, setBioError]     = useState(null);
  const [bioUnavailable, setBioUnavailable] = useState(false); // Wikipedia outage (503), not a missing bio
  const [bioAttempt, setBioAttempt] = useState(0);              // bumped by the retry button
  const [geniusResults, setGeniusResults] = useState(null);
  const [loadingGenius, setLoadingGenius] = useState(false);
  const [expanded, setExpanded]     = useState(false);

  // Ref for scroll-to-top on artist jump
  const sidebarRef = useRef(null);

  const isLegend   = artist.isLegend === true || LEGEND_IDS.has(artist.id);
  const isDeepCut  = deepCutIds?.has(artist.id) || false;
  const metadata   = artist.metadata || {};

  // ── Image resolution — the "Media Resilience" chain ─────────
  // Pass the pre-fetched cached URL (may be undefined); the hook
  // will probe it, then fall through Wikimedia → initial avatar.
  const cachedUrl = artistImages?.[artist.id];
  const { imageUrl, status: imgStatus } = useArtistImage(artist, cachedUrl);
  const avatarColors = getAvatarColors(artist, isLegend, isDeepCut);

  // ── Scroll to top on every artist jump ─────────────────────
  // When the user clicks a chip or nav item, the sidebar re-renders
  // with new content. Without this, the scroll position is inherited
  // from the previous artist — like a browser not resetting on nav.
  useEffect(() => {
    if (sidebarRef.current) {
      sidebarRef.current.scrollTop = 0;
    }
  }, [artist.id]);

  // Per-artist panel state resets on every artist jump
  useEffect(() => {
    setExpanded(false);
    setGeniusResults(null);
  }, [artist.id]);

  useEffect(() => {
    let cancelled = false;
    setBio(null);
    setBioError(null);
    setBioUnavailable(false);
    setBioLoading(false);

    // If artist has stored Wikipedia URL, fetch from API
    if (artist.metadata?.wikipediaUrl) {
      setBioLoading(true);
      // Pass artist ID to use stored Wikipedia URL from graph.json
      axios.get(`${apiUrl}/wiki-bio/${encodeURIComponent(artist.name)}?artistId=${encodeURIComponent(artist.id)}`)
        .then(res => { if (!cancelled) setBio(res.data); })
        .catch(err => {
          if (cancelled) return;
          // 503 { status: "unavailable" } is a temporary Wikipedia outage; anything else is a real error
          if (err.response?.status === 503 && err.response.data?.status === 'unavailable') setBioUnavailable(true);
          else setBioError(err.response?.data?.error || 'No biography found');
        })
        .finally(() => { if (!cancelled) setBioLoading(false); });
    } else if (artist.bio) {
      // Show stored bio from graph.json when no Wikipedia URL
      setBio({ about: artist.bio });
    }
    return () => { cancelled = true; };
  }, [artist.name, artist.id, artist.metadata?.wikipediaUrl, artist.bio, apiUrl, bioAttempt]);

  // Get ALL connections (not filtered by year — year filter is visual only)
  const connections = graphData?.relationships?.filter(
    r => r.source === artist.id || r.target === artist.id
  ) || [];

  // Connections active at the current slider year
  const activeConnections = connections.filter(
    r => !activeYear || !r.year || r.year <= activeYear
  );

  const getOtherArtist = (rel) => {
    const otherId = rel.source === artist.id ? rel.target : rel.source;
    return graphData.artists.find(a => a.id === otherId);
  };

  const verifyOnGenius = async (otherArtist) => {
    if (loadingGenius) return; // one Genius check at a time
    setLoadingGenius(true);
    setGeniusResults(null);
    try {
      const res = await axios.get(
        `${apiUrl}/verify/genius?artist1=${encodeURIComponent(artist.id)}&artist2=${encodeURIComponent(otherArtist.id)}`
      );
      setGeniusResults(res.data);
    } catch (e) {
      // The backend explains rate limits (503), unknown artists (404) and missing keys in `error`
      setGeniusResults({ error: e.response?.data?.error || 'Could not load results' });
    }
    setLoadingGenius(false);
  };

  // ── Collective membership ────────────────────────────────
  // Find every collective this artist belongs to. Each badge
  // becomes a one-click spotlight button for Label Focus mode.
  const memberCollectives = (graphData.collectives || []).filter(c =>
    (c.members || []).includes(artist.id)
  );

  // Group connections by type, then one row per connected artist: a pair can hold several
  // relationships of one type (Griselda → Westside Gunn is member_of and co_founded). Display
  // only; graph.json keeps every relationship.
  const rowsByType = rels => rels.reduce((acc, rel) => {
    const otherId = rel.source === artist.id ? rel.target : rel.source;
    const byOther = acc[rel.type] || (acc[rel.type] = new Map());
    if (!byOther.has(otherId)) byOther.set(otherId, []);
    byOther.get(otherId).push(rel);
    return acc;
  }, {});
  const countRows = byType => Object.values(byType).reduce((n, m) => n + m.size, 0);
  const grouped = rowsByType(activeConnections);
  const activeRowCount = countRows(grouped);

  // Labels, crews and other hub plates (a collective whose id is this artist's id, the same rule
  // GraphView uses for the 80px plate) aren't people, so they get no Career Arc
  const isHub = (graphData.collectives || []).some(c => c.id === artist.id);

  // ── Top Collaborators — "Heavy Hitters" ─────────────────────
  // Scans ALL relationships (not year-filtered) to find the 3 most
  // connected neighbors. Think of it like Google Maps' "frequently
  // visited destinations" — the 3 artists you've linked with most.
  const topCollaborators = (() => {
    const counts = {};
    graphData.relationships.forEach(rel => {
      if (rel.source !== artist.id && rel.target !== artist.id) return;
      const otherId = rel.source === artist.id ? rel.target : rel.source;
      counts[otherId] = (counts[otherId] || 0) + 1;
    });
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id, count]) => ({
        collab: graphData.artists.find(a => a.id === id),
        count,
      }))
      .filter(({ collab }) => collab != null);
  })();

  const typeEmoji = { collaborative:'🎵', mentorship:'🤝', collective:'👥', familial:'👨‍👩‍👦' };
  const typeColor = { collaborative:'#f97316', mentorship:'#22d3ee', collective:'#a855f7', familial:'#4ade80' };

  const BIO_PREVIEW_LENGTH = 280;

  // Count future connections (after active year), as rows
  const futureCount = countRows(rowsByType(connections)) - activeRowCount;

  return (
    <aside
      ref={sidebarRef}
      className={`sidebar ${isLegend ? 'sidebar-legend' : ''} ${isDeepCut ? 'sidebar-deep-cut' : ''}`}
    >
      <button className="close-btn" onClick={onClose} title="Close panel">✕</button>

      {/* ── Curator's Vault Badge — anchored at very top ────────
          Placed first so it's the landmark you see on every jump.
          Like a sticky header on a well-designed profile page. */}
      {artist.vault_status && (
        <div className="vault-badge vault-badge-top">
          <span className="vault-icon">🖋️</span>
          <span className="vault-label">{artist.vault_status}</span>
        </div>
      )}

      {/* ── Verified Architect Banner ── */}
      {isLegend && <VerifiedArchitectBadge />}

      {/* ── Deep Cut Badge — only for non-legends ── */}
      {isDeepCut && !isLegend && <DeepCutBadge />}

      {/* ── Artist info ── */}
      <div className="artist-header">
        {/* ── Media Resilience Avatar ──────────────────────────
            Chain: cached image → Wikimedia Commons → initial letter.
            The loading shimmer plays while the chain resolves,
            so the UI never shows a broken icon. */}
        <div
          className={`artist-avatar ${isLegend ? 'artist-avatar-legend' : ''} ${isDeepCut && !isLegend ? 'artist-avatar-deep-cut' : ''} ${imgStatus === 'loading' ? 'artist-avatar-loading' : ''}`}
          style={
            imgStatus === 'fallback'
              ? { backgroundColor: avatarColors.bg, color: avatarColors.text }
              : {}
          }
        >
          {imgStatus === 'loaded' && imageUrl ? (
            <img
              src={imageUrl}
              alt={artist.name}
              className="artist-avatar-photo"
              onError={(e) => {
                // Last-resort: if the resolved image breaks mid-session, fall back inline
                e.target.style.display = 'none';
                e.target.parentElement.setAttribute('data-fallback', 'true');
                e.target.parentElement.style.backgroundColor = avatarColors.bg;
                e.target.parentElement.style.color = avatarColors.text;
                e.target.parentElement.textContent = artist.name.charAt(0).toUpperCase();
              }}
            />
          ) : imgStatus === 'loading' ? (
            <span className="avatar-shimmer" />
          ) : (
            artist.name.charAt(0).toUpperCase()
          )}
        </div>
        <div>
          <h2>
            {artist.name}
            {isLegend && (
              <span className="legend-crown-inline" title="Verified Architect — Legend Status">♛</span>
            )}
            {isDeepCut && !isLegend && (
              <span className="deep-cut-badge-inline" title="Deep Cut — Hidden Gem">💿</span>
            )}
          </h2>
          <p className="artist-meta">{artist.era} · {artist.region}</p>
          {artist.label  && <p className="artist-label">🏷️ {artist.label}</p>}
          {artist.role === 'producer' && (
            <p className="artist-role-badge">🎛️ Producer</p>
          )}
        </div>
      </div>

      {/* ── Collective / Label Badges ─────────────────────────
          One badge per collective this artist belongs to.
          Click = enter Label Focus (spotlight that label on the graph).
          Click again = exit Label Focus. Like pressing a genre filter
          on a streaming service, but for the whole visual universe. */}
      {memberCollectives.length > 0 && (
        <div className="collective-badges-section">
          <div className="collective-badges-header">
            <span className="cb-icon">🏷️</span>
            <span className="cb-title">Label / Collective</span>
            {focusedCollective && memberCollectives.some(c => c.id === focusedCollective) && (
              <span className="cb-active-hint">Focus mode active</span>
            )}
          </div>
          <div className="collective-badges-row">
            {memberCollectives.map(collective => {
              const isActive = focusedCollective === collective.id;
              const role = collective.roles?.[artist.id]; // sourced role for a member who isn't a signee
              return (
                <button
                  key={collective.id}
                  className={`collective-badge-btn ${isActive ? 'collective-badge-active' : ''}`}
                  onClick={() => onCollectiveFocus && onCollectiveFocus(collective.id)}
                  title={
                    isActive
                      ? `Exit ${collective.name} focus — click to reset`
                      : `Spotlight ${collective.name} on the graph (${(collective.members || []).length} members)`
                  }
                >
                  <span className="cb-name">{collective.name}</span>
                  {role && <span className="cb-role">{role}</span>}
                  <span className="cb-count">{(collective.members || []).length}</span>
                  {isActive && <span className="cb-active-dot" />}
                </button>
              );
            })}
          </div>
          {focusedCollective && memberCollectives.some(c => c.id === focusedCollective) && (
            <p className="cb-hint-text">
              All other nodes are dimmed. Click the graph background or the badge again to reset.
            </p>
          )}
        </div>
      )}

      {/* ── Role Evolution (mentor/protégé arc): people only, not labels or crews ── */}
      {!isHub && (
        <RoleEvolutionCard
          artist={artist}
          connections={connections}
          graphData={graphData}
          activeYear={activeYear}
        />
      )}

      {/* ── Founder's Note (the site owner's own memories and opinions) ── */}
      {isLegend && (
        <>
          <PersonalNoteCard note={metadata?.personalNote} />
          <CulturalImpactCard impact={metadata?.culturalImpact} />
        </>
      )}

      {/* ── About / Bio section ── */}
      <div className="bio-section">
        <div className="bio-title-row">
          <h4>📖 About</h4>
          {artist.metadata?.wikipediaUrl && bio?.wikiUrl && (
            <a href={bio.wikiUrl} target="_blank" rel="noreferrer" className="genius-link">
              Wikipedia ↗
            </a>
          )}
        </div>

        {bioLoading && (
          <div className="bio-loading">
            <div className="bio-spinner" />
            <span>Loading…</span>
          </div>
        )}

        {bioError && !bioLoading && (
          <p className="bio-error">{bioError}</p>
        )}

        {bioUnavailable && !bioLoading && (
          <div className="bio-unavailable">
            <p className="bio-error">Temporarily unavailable, try again shortly</p>
            <button className="read-more-btn" onClick={() => setBioAttempt(n => n + 1)}>
              Try again ↻
            </button>
          </div>
        )}

        {bio?.about && !bioLoading && (() => {
          const text   = bio.about.trim();
          const isLong = text.length > BIO_PREVIEW_LENGTH;
          const display = isLong && !expanded
            ? text.slice(0, BIO_PREVIEW_LENGTH) + '…'
            : text;
          return (
            <div className="bio-text">
              <p>{display}</p>
              {isLong && (
                <button className="read-more-btn" onClick={() => setExpanded(e => !e)}>
                  {expanded ? 'Show less ↑' : 'Read more ↓'}
                </button>
              )}
            </div>
          );
        })()}

        {!bio?.about && !bioLoading && !bioError && !bioUnavailable && (
          <p className="bio-empty">No biography found.</p>
        )}
      </div>

      {/* ── Connections (year-filtered) ── */}
      <div className="connections-title">
        {activeRowCount} Connection{activeRowCount !== 1 ? 's' : ''}
        {activeYear && activeYear < 2024 && futureCount > 0 && (
          <span className="connections-future-hint">
            {' '}· {futureCount} more after {activeYear}
          </span>
        )}
      </div>

      {Object.entries(grouped).map(([type, byOther]) => (
        <div key={type} className="connection-group">
          <h4 style={{ color: typeColor[type] }}>
            {typeEmoji[type]} {type.charAt(0).toUpperCase() + type.slice(1)}
          </h4>
          {[...byOther.values()].map(rels => {
            const rel   = rels[0];
            const other = getOtherArtist(rel);
            if (!other) return null;
            const otherIsLegend  = other.isLegend === true || LEGEND_IDS.has(other.id);
            const otherIsDeepCut = deepCutIds?.has(other.id) || false;
            const unique = list => [...new Set(list.filter(Boolean))];
            // Direction label for mentorship edges (both, if the pair has one each way)
            const mentorDirection = unique(rels.filter(r => r.type === 'mentorship')
              .map(r => (r.source === artist.id ? '→ Protégé' : '← Mentor'))).join(' ');
            const years  = unique(rels.map(r => r.year));
            // One relationship: its subtype as before. Several: their roles combined, each with its
            // year when the years differ ("Co-founder 2012 · Member 2014")
            const roleText = rels.length === 1
              ? rel.subtype?.replace(/_/g, ' ')
              : unique([...rels].sort((a, b) => roleRank(a) - roleRank(b) || (a.year || 0) - (b.year || 0))
                  .map(r => roleLabel(r) + (years.length > 1 && r.year ? ` ${r.year}` : ''))).join(' · ');
            const labels  = unique(rels.map(r => r.label));
            const sources = rels.flatMap(r => (r.sources || []).map(url => ({ url, rel: r })))
              .filter((s, i, all) => all.findIndex(t => t.url === s.url) === i);
            // ▶ plays the relationship that has a preview; 🎤 shows when any of them is something the Genius check
            // can find. It counts performer credits only, so a row of produced_by relationships alone gets no 🎤
            const audioRel  = rels.find(r => r.audio_metadata?.preview_url_us || r.audio_metadata?.preview_url_gb);
            const canVerify = rels.some(r => r.type !== 'collective' && r.subtype !== 'produced_by');
            return (
              <div
                key={other.id}
                className={`connection-item
                  ${otherIsLegend  ? 'connection-item-legend'    : ''}
                  ${otherIsDeepCut ? 'connection-item-deep-cut'  : ''}
                  ${rel.type === 'mentorship' ? 'connection-item-mentor' : ''}
                `}
              >
                <div className="connection-info">
                  <strong>
                    {other.name}
                    {otherIsLegend  && <span className="conn-crown">♛</span>}
                    {otherIsDeepCut && !otherIsLegend && <span className="conn-dc">💿</span>}
                  </strong>
                  <span className="subtype">{roleText}</span>
                  {mentorDirection && (
                    <span className="mentor-direction">{mentorDirection}</span>
                  )}
                  <div className="rel-meta-row">
                    {labels.map(l => <span key={l} className="rel-label">{l}</span>)}
                    {years.length === 1 && <span className="rel-year">{years[0]}</span>}
                  </div>
                  {sources.length > 0 && (
                    <div className="source-badges">
                      {sources.map(({ url: sourceUrl, rel }, idx) => {
                        const isUrl = typeof sourceUrl === 'string' && sourceUrl.startsWith('http');

                        // Determine source name and construct link
                        let sourceName = 'Source';
                        let href = '#';
                        let isClickable = false;

                        if (isUrl) {
                          // Full URL — use directly
                          isClickable = true;
                          href = sourceUrl;
                          sourceName = sourceUrl.includes('wikipedia') ? 'Wikipedia'
                            : sourceUrl.includes('genius') ? 'Genius'
                            : sourceUrl.includes('spotify') ? 'Spotify'
                            : 'Source';
                        } else if (typeof sourceUrl === 'string') {
                          // Plain string platform name — construct search URL
                          isClickable = true;
                          const platformName = sourceUrl.toLowerCase();
                          sourceName = platformName.charAt(0).toUpperCase() + platformName.slice(1);

                          // Build search query from song name and/or relationship label
                          let searchQuery = '';
                          if (rel.metadata?.songs && rel.metadata.songs.length > 0) {
                            searchQuery = rel.metadata.songs[0];
                          } else if (rel.label) {
                            // Extract song name from label if present
                            const match = rel.label.match(/["']([^"']+)["']/);
                            searchQuery = match ? match[1] : rel.label.substring(0, 50);
                          }

                          // Construct platform-specific search URL
                          if (platformName === 'genius') {
                            href = `https://genius.com/search?q=${encodeURIComponent(searchQuery)}`;
                          } else if (platformName === 'spotify') {
                            href = `https://open.spotify.com/search/${encodeURIComponent(searchQuery)}`;
                          }
                        }

                        return (
                          <a
                            key={idx}
                            href={href}
                            target={isClickable ? '_blank' : undefined}
                            rel={isClickable ? 'noopener noreferrer' : undefined}
                            className="source-badge"
                            style={isClickable ? {} : { cursor: 'default', opacity: 0.5 }}
                            title={isClickable ? href : sourceName}
                          >
                            {sourceName}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
                <div className="connection-actions">
                  {/* ▶ — Play Connection Song: fires the Sonic Link player */}
                  {audioRel && (
                    <>
                      {audioRel.audio_metadata.artwork_url && (
                        <img
                          src={audioRel.audio_metadata.artwork_url}
                          alt={audioRel.audio_metadata.track_name}
                          className="connection-artwork"
                          onClick={() => {
                            onLinkAudio && onLinkAudio(audioRel.audio_metadata);
                          }}
                          title={`Play "${audioRel.audio_metadata.track_name}"`}
                        />
                      )}
                      <button
                        className="play-connection-btn"
                        onClick={() => {
                          onLinkAudio && onLinkAudio(audioRel.audio_metadata);
                        }}
                        title={`Play "${audioRel.audio_metadata.track_name}"`}
                      >
                        ▶
                      </button>
                    </>
                  )}
                  {/* 🔍 — Center & Zoom: fly the camera to this node */}
                  <button
                    className="zoom-to-btn"
                    onClick={() => onCenterNode && onCenterNode(other.id)}
                    title={`Zoom to ${other.name} on the map`}
                  >
                    🔍
                  </button>
                  {/* 🎤 — Genius verify: search collab evidence. Collective rows are memberships, labels
                      and crews (member_of / co_founded / signed_to), not songs, so there is nothing to verify;
                      producer-only rows are hidden too until the verify route counts producer credits */}
                  {canVerify && (
                    <button
                      className="verify-btn"
                      onClick={() => verifyOnGenius(other)}
                      disabled={loadingGenius}
                      title={loadingGenius ? 'Checking Genius...' : 'Search collaborations on Genius'}
                    >
                      🎤
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ))}

      {/* ── Wikidata discoveries ── */}
      <WikidataPanel artist={artist} graphData={graphData} apiUrl={apiUrl} />

      {/* ── Genius collab results ── */}
      {(loadingGenius || geniusResults) && (
        <div className="genius-panel">
          <h4>🎤 Genius Results</h4>
          {loadingGenius && <p>Checking Genius...</p>}
          {geniusResults?.error && <p className="err">{geniusResults.error}</p>}
          {geniusResults?.results?.length === 0 && <p>{geniusResults.message || 'No results found.'}</p>}
          {geniusResults?.results?.map((r, i) => (
            <a key={i} href={r.url} target="_blank" rel="noreferrer" className="genius-result">
              {r.title}
            </a>
          ))}
        </div>
      )}

      {/* ── Heavy Hitters / Top Collaborators ───────────────────
          The 3 most-linked neighbors, ranked by total edge count
          across ALL relationship types. Like Google Maps' "People
          also viewed" — your fastest jump to the inner circle. */}
      {topCollaborators.length > 0 && (
        <div className="top-collabs-section">
          <div className="top-collabs-header">
            <span className="top-collabs-icon">🔗</span>
            <span className="top-collabs-title">Heavy Hitters</span>
            <span className="top-collabs-subtitle">Top Collaborators</span>
          </div>
          <div className="top-collabs-chips">
            {topCollaborators.map(({ collab, count }) => {
              const collabIsLegend  = collab.isLegend === true || LEGEND_IDS.has(collab.id);
              const collabIsDeepCut = deepCutIds?.has(collab.id) || false;
              return (
                <button
                  key={collab.id}
                  className={`collab-chip
                    ${collabIsLegend  ? 'collab-chip-legend'   : ''}
                    ${collabIsDeepCut && !collabIsLegend ? 'collab-chip-deep-cut' : ''}
                  `}
                  onClick={() => onNodeSelect && onNodeSelect(collab)}
                  title={`Jump to ${collab.name} (${count} connection${count !== 1 ? 's' : ''})`}
                >
                  {collabIsLegend && <span className="chip-crown">♛</span>}
                  {collabIsDeepCut && !collabIsLegend && <span className="chip-dc">💿</span>}
                  <span className="chip-name">{collab.name}</span>
                  <span className="chip-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </aside>
  );
}
