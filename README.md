# HipHopTree

An interactive knowledge graph that maps relationships between hip-hop artists across generations, regions, and collectives.

**Live site:** https://hiphoptree.com

---

## Features

- **Interactive lineage graph** — pan, zoom, and explore artist connections rendered with Cytoscape.js
- **Relationship types** — collaborations, mentorships, family ties, and collective membership
- **Shortest path finder** — calculates the connection chain between any two artists using Dijkstra's algorithm
- **Timeline slider** — filter the graph by era to see how the scene evolved
- **Artist sidebar** — Wikipedia bio, Wikidata relationships, and audio previews on click
- **Deep Cuts highlight** — surfaces lesser-known artists connected to verified architects of the genre

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Cytoscape.js (canvas renderer) with the cytoscape-cola physics layout |
| Pathfinding | Dijkstra's algorithm (custom implementation) |
| Backend | Node.js / Express REST API |
| External APIs | Wikipedia, Wikidata (SPARQL), Genius; iTunes Search and Spotify in one-shot data scripts only |
| Data | JSON graph (`graph.json`) — no database required for local dev |
| Hosting | Vercel (frontend), Render (backend) |

---

## Running Locally

### Backend

```bash
cd hiphop-tree-backend
npm install
cp .env.example .env        # fill in your API keys
npm run dev                 # http://localhost:5001
```

### Frontend

```bash
cd hiphop-tree-frontend
npm install
echo "REACT_APP_API_URL=http://localhost:5001/api" > .env.local
npm start                   # http://localhost:3000
```

API keys are optional — the graph loads without them. Genius enables collaboration verification; Supabase enables response caching; Spotify is only used by one-shot data scripts.

See `hiphop-tree-backend/.env.example` for all available variables.

---

Designed, directed and tested by Jordan Thomas, built with Claude Code.
