// ── Deep Cut Detector ────────────────────────────────────────
// Scans the full connections array and flags artists who are:
//   1. Not a Verified Architect themselves
//   2. In the lower half of degree centrality (less-connected = more obscure)
//   3. Directly linked to at least one Verified Architect
//
// Think of it like a music journalist's "hidden gem" pick:
// the artist nobody talks about who appears on the album everybody
// cites as an influence. The algorithm does the crate-digging.
// legendIds is passed in (App passes LEGEND_IDS) so this file has no imports and
// scripts/graph-stats.mjs can load it in plain Node to precompute the landing-page stats.
export function flagDeepCuts(graphData, legendIds) {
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
    if (legendIds.has(r.source) && !legendIds.has(r.target)) {
      connectedToLegend.add(r.target);
    }
    if (legendIds.has(r.target) && !legendIds.has(r.source)) {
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
      !legendIds.has(a.id) &&
      (degrees[a.id] || 0) <= medianDegree &&
      connectedToLegend.has(a.id)
    ) {
      deepCutIds.add(a.id);
    }
  });

  return deepCutIds;
}
