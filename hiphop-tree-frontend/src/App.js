import React, { useState, useEffect, useRef, useCallback, useMemo, Suspense, lazy } from 'react';
import axios from 'axios';
import GraphView from './GraphView';
import Sidebar from './Sidebar';
import SearchBar from './SearchBar';
import HistorySlider from './HistorySlider';
import LandingPage from './LandingPage';
import AudioPreviewPlayer from './AudioPreviewPlayer';
import Logo from './Logo';
import {
  generateEraMarkers,
  getYearRange,
  extractAllEras,
  sortErasChronologically,
  countArtistsPerEra,
} from './timelineUtils';
import { perfMonitor } from './performanceMonitor';
import './App.css';

// Lazy-load GameModeManager (~245 lines) only when needed
const GameModeManager = lazy(() => import('./GameModeManager'));

// Graph cache version: bump it whenever graph.json changes. It invalidates the localStorage graph
// cache (check and store below) and the saved node positions in GraphView.
const GRAPH_CACHE_VERSION = '18';

// Auto-detect API URL based on environment
const API = process.env.REACT_APP_API_URL ||
  (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:5001/api'
    : 'https://hiphop-tree.onrender.com/api');

// ── Legend IDs (mirrored here for flagDeepCuts) ──────────────
const LEGEND_IDS = new Set([
  'dr-dre',      // Founding producer, Death Row & Aftermath founder, G-funk pioneer
  'dj-premier', 'the-alchemist', 'j-dilla', 'madlib',
  'kanye-west', 'pharrell-williams', 'pete-rock', 'sounwave', 'mf-doom',
  'rza', 'asap-yams', 'snoop-dogg',
  'punch',       // TDE President — architect of the entire TDE catalog
  'krs-one',     // The Teacher — Pioneer of conscious hip-hop and keeper of hip-hop culture
]);

// ── Deep Cut Detector ────────────────────────────────────────
// Scans the full connections array and flags artists who are:
//   1. Not a Verified Architect themselves
//   2. In the lower half of degree centrality (less-connected = more obscure)
//   3. Directly linked to at least one Verified Architect
//
// Think of it like a music journalist's "hidden gem" pick:
// the artist nobody talks about who appears on the album everybody
// cites as an influence. The algorithm does the crate-digging.
function flagDeepCuts(graphData) {
  if (!graphData) return new Set();

  // Step 1 — compute degree centrality for all artists
  const degrees = {};
  graphData.artists.forEach(a => { degrees[a.id] = 0; });
  graphData.relationships.forEach(r => {
    degrees[r.source] = (degrees[r.source] || 0) + 1;
    degrees[r.target] = (degrees[r.target] || 0) + 1;
  });

  // Step 2 — find the median degree (the "obscurity threshold")
  const degreeValues   = Object.values(degrees).sort((a, b) => a - b);
  const medianDegree   = degreeValues[Math.floor(degreeValues.length / 2)] ?? 3;

  // Step 3 — find all non-legend artists directly connected to a legend
  const connectedToLegend = new Set();
  graphData.relationships.forEach(r => {
    if (LEGEND_IDS.has(r.source) && !LEGEND_IDS.has(r.target)) {
      connectedToLegend.add(r.target);
    }
    if (LEGEND_IDS.has(r.target) && !LEGEND_IDS.has(r.source)) {
      connectedToLegend.add(r.source);
    }
  });

  // Step 4 — a node is a "Deep Cut" if it's:
  //   - Not a legend itself
  //   - Below-median degree (= lower public profile)
  //   - Connected to at least one legend
  const deepCutIds = new Set();
  graphData.artists.forEach(a => {
    if (
      !LEGEND_IDS.has(a.id) &&
      (degrees[a.id] || 0) <= medianDegree &&
      connectedToLegend.has(a.id)
    ) {
      deepCutIds.add(a.id);
    }
  });

  return deepCutIds;
}

export default function App() {
  const [graphData, setGraphData]       = useState(null);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);
  const [selected, setSelected]         = useState(null);
  const [filter, setFilter]             = useState('all');
  const [artistImages, setArtistImages] = useState({});
  const [activeYear, setActiveYear]       = useState(2024);   // ← History Slider year
  const [showSlider, setShowSlider]       = useState(false);  // ← toggle slider open/closed
  const [focusedCollective, setFocusedCollective] = useState(null); // ← Label Focus
  const [currentAudioMeta, setCurrentAudioMeta]   = useState(null); // ← Sonic Link
  // Dynamic timeline data (computed from graph)
  const [eraMarkers, setEraMarkers]     = useState([]);
  const [yearRange, setYearRange]       = useState({ minYear: 2020, maxYear: 2024 });
  const [allEras, setAllEras]           = useState({});
  const [eraArtistCounts, setEraArtistCounts] = useState({});
  const cyRef = useRef(null);

  // ── Sonic Link handler ───────────────────────────────────────
  // Receives audio_metadata from GraphView when an audio edge is
  // tapped, or null when a non-audio edge / empty canvas is tapped.
  const handleLinkAudio = useCallback((audioMeta) => {
    setCurrentAudioMeta(audioMeta || null);
  }, []);

  // ── Label Focus toggle ───────────────────────────────────────
  // Clicking the same badge twice resets the focus (it's a toggle).
  // Clicking the background of the graph also resets (handled in GraphView).
  const handleCollectiveFocus = useCallback((collectiveId) => {
    setFocusedCollective(prev => prev === collectiveId ? null : collectiveId);
  }, []);

  // ── Landing page state ───────────────────────────────────────
  // isLandingVisible: whether the LandingPage is mounted at all
  // isDissolving: true during the 1.5s CSS exit animation
  const [isLandingVisible, setIsLandingVisible] = useState(true);
  const [isDissolving, setIsDissolving]         = useState(false);
  const [isGraphVisible, setIsGraphVisible]     = useState(false);
  // hasEntered: "Enter the archive" was clicked. Only then is Cytoscape mounted, the layout run and
  // the images fetched; /api/graph itself is fetched during the landing page so the data is ready.
  const [hasEntered, setHasEntered]             = useState(false);
  const [overlayDone, setOverlayDone]           = useState(false);
  const imagesRequestedRef                      = useRef(false);

  // ── Game Mode state ───────────────────────────────────────────
  const [gameActive, setGameActive] = useState(false);

  // ── Deep Cut detection (memoized — only recalculates when graphData loads) ──
  const deepCutIds = useMemo(() => flagDeepCuts(graphData), [graphData]);

  // ── Wheel passthrough — forces scroll events to the Cytoscape map ───
  // Stops wheel events from bubbling up to the browser's native page-zoom
  // handler.  passive:true keeps scroll performance optimal; stopPropagation
  // prevents the event reaching any outer document/page zoom interceptors.
  useEffect(() => {
    const handler = (e) => e.stopPropagation();
    window.addEventListener('wheel', handler, { passive: true });
    return () => window.removeEventListener('wheel', handler);
  }, []);

  // ── Image prefetch — all artists, chunked batch requests ──
  // Declared BEFORE the graph-fetch useEffect so the const binding is
  // initialized before the closure that calls it is registered.
  // (Referencing a const before its declaration is a TDZ violation.)
  const prefetchImages = async (data) => {
    // Build payload: include wikidataId from metadata when available
    const payload = data.artists.map(a => ({
      id:         a.id,
      name:       a.name,
      wikidataId: a.metadata?.wikidataId || null,
    }));

    // Process in chunks of 20 so we don't hammer the server with one giant request
    const CHUNK = 20;
    for (let i = 0; i < payload.length; i += CHUNK) {
      const chunk = payload.slice(i, i + CHUNK);
      try {
        const res = await axios.post(`${API}/wiki-image-batch`, { artists: chunk });
        const results = res.data?.results || {};
        // Proxy every returned URL through the backend to avoid CORS issues
        const proxied = {};
        Object.entries(results).forEach(([id, url]) => {
          proxied[id] = `${API}/proxy-image?url=${encodeURIComponent(url)}`;
        });
        setArtistImages(prev => ({ ...prev, ...proxied }));
      } catch (e) {
        console.warn('[prefetchImages] Batch chunk failed:', e.message);
      }
      // Brief pause between chunks so we don't overwhelm external APIs
      if (i + CHUNK < payload.length) {
        await new Promise(r => setTimeout(r, 300));
      }
    }
  };

  // ── Graph fetch with caching and performance monitoring ─────
  useEffect(() => {
    perfMonitor.mark('fetch-start');

    // Try localStorage cache first (instant load for returning users)
    const cachedGraph = localStorage.getItem('hiphoptree-graph-cache');
    const cacheTimestamp = localStorage.getItem('hiphoptree-cache-timestamp');
    const cacheVersion = localStorage.getItem('hiphoptree-cache-version');
    const cacheMaxAge = 24 * 60 * 60 * 1000; // 24 hours
    if (
      cachedGraph &&
      cacheTimestamp &&
      cacheVersion === GRAPH_CACHE_VERSION &&
      Date.now() - parseInt(cacheTimestamp) < cacheMaxAge
    ) {
      // Use cached data
      perfMonitor.mark('cache-load');
      try {
        const data = JSON.parse(cachedGraph);
        processGraphData(data, true);
        perfMonitor.measure('load-from-cache', 'page-start', 'cache-load');
        return;
      } catch (e) {
        console.warn('[Cache] Failed to parse cached graph:', e.message);
        localStorage.removeItem('hiphoptree-graph-cache');
        localStorage.removeItem('hiphoptree-cache-timestamp');
        localStorage.removeItem('hiphoptree-cache-version');
      }
    }

    // Fetch from API — 15s timeout so a cold-starting backend fails fast
    axios.get(`${API}/graph`, { timeout: 15000 })
      .then(res => {
        perfMonitor.mark('fetch-complete');
        perfMonitor.measure('api-response-time', 'fetch-start', 'fetch-complete');

        // Cache the data for next visit
        try {
          localStorage.setItem('hiphoptree-graph-cache', JSON.stringify(res.data));
          localStorage.setItem('hiphoptree-cache-timestamp', Date.now().toString());
          localStorage.setItem('hiphoptree-cache-version', GRAPH_CACHE_VERSION);
        } catch (e) {
          console.warn('[Cache] Failed to cache graph:', e.message);
        }

        processGraphData(res.data, false);
      })
      .catch((err) => {
        const msg = err.code === 'ECONNABORTED'
          ? 'Backend timed out. It may be starting up — refresh in a moment.'
          : 'Cannot reach backend. Make sure it is running.';
        setError(msg);
        setLoading(false);
      });
  }, []); // eslint-disable-line

  // ── Process graph data and compute derived state ─────────────
  const processGraphData = (data, fromCache) => {
    perfMonitor.mark('process-start');

    setGraphData(data);
    setLoading(false);
    // Images are fetched after "Enter the archive" (see the effect below), not during the landing page

    // Compute dynamic timeline data from the loaded graph
    const markers = generateEraMarkers(data);
    const range = getYearRange(data);
    const eras = extractAllEras(data);
    const counts = countArtistsPerEra(data);

    setEraMarkers(markers);
    setYearRange(range);
    setAllEras(eras);
    setEraArtistCounts(counts);

    // Set initial activeYear to the max year available
    const maxYear = range.maxYear;
    setActiveYear(maxYear);

    perfMonitor.mark('process-complete');
    perfMonitor.measure('data-processing-time', 'process-start', 'process-complete');

    // The graph fades in when GraphView reports its first layout (onLayoutComplete)
  };

  const handleNodeSelect = useCallback((artist) => {
    setSelected(artist);
    if (artist) {
      document.body.classList.add('sidebar-open');
    } else {
      document.body.classList.remove('sidebar-open');
      cyRef.current?.elements().removeClass('faded highlighted');
    }
  }, []);

  // ── Center & Zoom — "Google Maps" nav from sidebar ───────
  // Animates the Cytoscape viewport to center on a specific node,
  // accounting for the 350px sidebar so the node lands in the
  // visible strip (left portion of the graph), not under the panel.
  const handleCenterNode = useCallback((artistId) => {
    const cy = cyRef.current;
    if (!cy) return;
    const node = cy.$(`#${artistId}`);
    if (!node.length) return;

    const ZOOM        = 4;
    const SIDEBAR_W   = 350;
    const pos         = node.position();   // model-space coords
    const viewW       = cy.width();        // full canvas pixel width
    const viewH       = cy.height();

    // Pan math: screenX = modelX * zoom + pan.x
    // We want the node to land at the visual center of the
    // unoccupied strip (everything left of the sidebar).
    const targetPanX = (viewW - SIDEBAR_W) / 2 - pos.x * ZOOM;
    const targetPanY = viewH / 2 - pos.y * ZOOM;

    cy.animate(
      { pan: { x: targetPanX, y: targetPanY }, zoom: ZOOM },
      { duration: 2000, easing: 'ease-in-out' },
    );
  }, [cyRef]);

  // ── "Enter the Archive" dissolve sequence ───────────────────
  // Phase 1 (0ms)    — trigger CSS blur+fade on LandingPage
  //                    + begin graph fade-in simultaneously
  // Phase 2 (1500ms) — unmount LandingPage (DOM gone, perf clean)
  // Enter: dissolve the landing page and mount the graph. The graph fades in (isGraphVisible) only
  // when its first layout has settled; until then the loading overlay shows the tagline.
  const handleEnterArchive = useCallback(() => {
    setIsDissolving(true);    // start landing page exit animation
    setHasEntered(true);      // mount Cytoscape + start the layout and image fetches

    setTimeout(() => {
      setIsLandingVisible(false); // fully unmount once CSS transition ends
      setIsDissolving(false);
    }, 1500);
  }, []);

  // Images: fetched once, after Enter, as soon as the graph data is available
  useEffect(() => {
    if (!hasEntered || !graphData || imagesRequestedRef.current) return;
    imagesRequestedRef.current = true;
    prefetchImages(graphData);
  }, [hasEntered, graphData]); // eslint-disable-line

  // The loading overlay fades out with the graph fade-in, then unmounts
  useEffect(() => {
    if (!isGraphVisible) return;
    const t = setTimeout(() => setOverlayDone(true), 1500);
    return () => clearTimeout(t);
  }, [isGraphVisible]);

  const handleSearch = useCallback(async (query) => {
    if (!query) return;
    try {
      const res = await axios.get(`${API}/search?q=${encodeURIComponent(query)}`);
      if (res.data.length > 0 && cyRef.current) {
        const cy   = cyRef.current;
        const node = cy.$(`#${res.data[0].id}`);
        if (node.length) {
          cy.resize();                      // realign coordinate system to container
          cy.stop();                        // kill any running camera animation
          window.stopCurrentLayout?.();     // kill physics so it can't fight the camera
          cy.zoom(1).center(node);          // instant snap: zoom=1, node centred
          cy.animate(
            { zoom: 1.8, center: { eles: node } },
            { duration: 500, easing: 'ease-in-out' },
          );
          node.trigger('tap');
        }
      }
    } catch (e) { console.error('Search failed', e); }
  }, []);

  // Relationship counts for legend bar
  const counts = graphData ? graphData.relationships.reduce((acc, r) => {
    acc[r.type] = (acc[r.type] || 0) + 1;
    return acc;
  }, {}) : {};

  // Count connections visible at the active year (for slider counter)
  const activeConnectionCount = graphData
    ? graphData.relationships.filter(r => !r.year || r.year <= activeYear).length
    : 0;

  // ── Compute live stats to pass to LandingPage ───────────────
  // Falls back to design-spec numbers while data is still loading.
  const liveArtistCount       = graphData?.artists?.length           ?? 123;
  const liveRelationshipCount = graphData?.relationships?.length     ?? 238;
  const liveDeepCutCount      = deepCutIds?.size                     ?? 26;

  return (
    <>
      {/* ── Landing Page — rendered on top until dissolved ── */}
      {isLandingVisible && (
        <LandingPage
          onEnter={handleEnterArchive}
          isDissolving={isDissolving}
          artistCount={liveArtistCount}
          relationshipCount={liveRelationshipCount}
          deepCutCount={liveDeepCutCount}
        />
      )}

      {/* ── Main App — fades in as landing dissolves ──────── */}
      <div className={`app app-graph-fade ${isGraphVisible ? 'app-graph-visible' : ''}`}>
      <header className="header">
        <Logo />
        <SearchBar onSearch={handleSearch} />
        <div className="filters">
          {['all','collaborative','mentorship','collective','familial'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all'
                ? `All (${graphData?.relationships?.length ?? '…'})`
                : `${f.charAt(0).toUpperCase() + f.slice(1)} (${counts[f] || 0})`}
            </button>
          ))}
        </div>

        {/* ── Game Mode toggle button ── */}
        <button
          className={`game-toggle-btn ${gameActive ? 'game-toggle-active' : ''}`}
          onClick={() => {
            setGameActive(!gameActive);
            if (selected) setSelected(null);
          }}
          title="Shortest Path Challenge"
        >
          🎮 {gameActive ? 'Exit Game' : 'Game Mode'}
        </button>

        {/* ── History Slider toggle button ── */}
        <button
          className={`slider-toggle-btn ${showSlider ? 'slider-toggle-active' : ''}`}
          onClick={() => setShowSlider(s => !s)}
          title="Toggle Evolution of a Legend timeline"
        >
          📼 {showSlider ? 'Hide' : 'Timeline'}
          {showSlider && <span className="slider-year-chip">{activeYear}</span>}
        </button>

        {/* ── Deep Cut count indicator ── */}
        {deepCutIds.size > 0 && (
          <span className="deep-cut-count-chip" title={`${deepCutIds.size} Deep Cut artists detected`}>
            💿 {deepCutIds.size} Deep Cuts
          </span>
        )}
      </header>

      <main className="main">
        {graphData && hasEntered && (
        <GraphView
          data={graphData}
          layoutVersion={GRAPH_CACHE_VERSION}
          filter={filter}
          artistImages={artistImages}
          onNodeSelect={handleNodeSelect}
          cyRef={cyRef}
          activeYear={showSlider ? activeYear : null}
          deepCutIds={deepCutIds}
          focusedCollective={focusedCollective}
          onCollectiveReset={() => setFocusedCollective(null)}
          onLinkAudio={handleLinkAudio}
          onLayoutComplete={() => {
            perfMonitor.mark('layout-complete');
            perfMonitor.measure('graph-render-time', 'process-complete', 'layout-complete');
            perfMonitor.measure('total-load-time', 'page-start', 'layout-complete');
            setIsGraphVisible(true); // fade the graph in once the layout has settled
            perfMonitor.report();
          }}
        />
        )}

        {gameActive && graphData && (
          <Suspense fallback={
            <div className="game-mode-loading">
              <div className="game-loading-spinner"></div>
              <p>Loading Game Mode...</p>
            </div>
          }>
            <GameModeManager
              graphData={graphData}
              onGameExit={() => setGameActive(false)}
              cyRef={cyRef}
              activeYear={activeYear}
            />
          </Suspense>
        )}

        {!gameActive && selected && graphData && (
          <Sidebar
            artist={selected}
            graphData={graphData}
            apiUrl={API}
            onClose={() => { setSelected(null); document.body.classList.remove('sidebar-open'); cyRef.current?.elements().removeClass('faded highlighted'); }}
            deepCutIds={deepCutIds}
            activeYear={showSlider ? activeYear : null}
            artistImages={artistImages}
            onNodeSelect={handleNodeSelect}
            onCenterNode={handleCenterNode}
            focusedCollective={focusedCollective}
            onCollectiveFocus={handleCollectiveFocus}
            onLinkAudio={handleLinkAudio}
          />
        )}
      </main>

      {/* ── History Slider overlay ── */}
      {showSlider && (
        <div className="slider-overlay">
          <HistorySlider
            activeYear={activeYear}
            onChange={setActiveYear}
            activeCount={activeConnectionCount}
            totalCount={graphData?.relationships?.length || 0}
            eraMarkers={eraMarkers}
            minYear={yearRange.minYear}
            maxYear={yearRange.maxYear}
          />
        </div>
      )}

      {/* ── Sonic Link Audio Player ── */}
      <AudioPreviewPlayer
        audioMeta={currentAudioMeta}
        onDismiss={() => setCurrentAudioMeta(null)}
      />

      {!gameActive && (
        <div className="legend">
          <span className="legend-title">Relationships:</span>
          <span className="legend-item"><span className="dot collaborative" /><span>Collaboration</span><span className="legend-count">{counts.collaborative || 0}</span></span>
          <span className="legend-item"><span className="dot mentorship" /><span>Mentorship</span><span className="legend-count">{counts.mentorship || 0}</span></span>
          <span className="legend-item"><span className="dot collective" /><span>Collective</span><span className="legend-count">{counts.collective || 0}</span></span>
          <span className="legend-item"><span className="dot familial" /><span>Family</span><span className="legend-count">{counts.familial || 0}</span></span>
          <span className="legend-divider" />
          <span className="legend-title">Era:</span>
          {sortErasChronologically(allEras).map(era => (
            <span key={era} className="legend-item">
              <span className={`dot ${era.toLowerCase()}`} />
              <span>{era}</span>
              {eraArtistCounts[era] && <span className="legend-count">{eraArtistCounts[era]}</span>}
            </span>
          ))}
          <span className="legend-divider" />
          <span className="legend-item"><span className="dot legend" /><span>♛ Verified Architect</span></span>
          <span className="legend-item"><span className="dot deep-cut" /><span>💿 Deep Cut</span></span>
        </div>
      )}

    </div>

      {/* ── After Enter, until the first layout settles: on-brand loading overlay ──
          Outside the graph wrapper, which stays at opacity 0 until the layout is done. The spinner
          animates on the compositor, so it keeps moving while the layout keeps the main thread busy. */}
      {hasEntered && !overlayDone && !error && (
        <div className={`graph-loading-overlay ${isGraphVisible ? 'graph-loading-overlay-leaving' : ''}`} role="status" aria-live="polite">
          <p className="lp-eyebrow">
            <span className="lp-eyebrow-dot" />
            Interactive Archive · Live Graph Data
            <span className="lp-eyebrow-dot" />
          </p>
          <h2 className="graph-loading-tagline">
            HipHopTree<span className="lp-headline-colon">:</span>
            <span className="graph-loading-tagline-sub">The Visual Lineage of Hip-Hop.</span>
          </h2>
          <div className="spinner" />
          <small className="graph-loading-status">
            {loading ? 'Fetching the archive…' : 'Drawing the constellation…'}
          </small>
        </div>
      )}
      {error && hasEntered && (
        <div className="splash splash-overlay error">
          <h2>⚠️ Backend offline</h2>
          <p>{error}</p>
          <code>cd hiphop-tree-backend && npm run dev</code>
        </div>
      )}
    </>
  );
}
