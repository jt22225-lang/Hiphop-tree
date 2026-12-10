# Expansion backlog

Items for a later batch. Each one still needs its own fetched source before it goes in.

## From batch 1 (Dec 2026)

Each of these was found on a fetched Wikipedia page during batch 1. They weren't added because the other end isn't a node yet.

| Candidate node | Why it matters | Connection to add once it's in |
|---|---|---|
| EPMD | Signed Das EFX (Wikipedia: Das EFX); batch 1 sources that edge from Erick Sermon instead | EPMD → das-efx (signed_to/discovered_by); EPMD → erick-sermon (member) |
| Jam Master Jay | Discovered and signed Onyx (Wikipedia: Onyx) | jam-master-jay → onyx |
| Marley Marl | Produced and mentored Lords of the Underground (Wikipedia: Lords of the Underground) | marley-marl → lords-of-the-underground |
| Irv Gotti | Linked to Mic Geronimo's early career (Wikipedia: Mic Geronimo) | irv-gotti → mic-geronimo |
| Flavor Unit (Queen Latifah's management/label) | Naughty by Nature's label home (Wikipedia: Naughty by Nature) | flavor-unit → naughty-by-nature |

## Not verified yet

- Tragedy Khadafi's mentorship of Capone-N-Noreaga. No fetched source has stated it yet. The graph has only their verified Genius collaboration ("T.O.N.Y."). Find a sentence that says mentor/discovered/took under his wing before adding a mentorship edge.

## UI backlog

- **Priority-based label collision hiding (overview).** On the fitted overview, the labels for MF DOOM, Sounwave, Pete Rock, Pharrell Williams and Madlib pile on top of each other at the bottom centre. This happens in all three batch 1 layout seeds, because these Architects sit close together. Cytoscape has no label collision handling. Proposal: at zoom < 1, check overlap between the boxes of all visible overview labels. Keep the higher-priority label (Architect over hub, then more connections), hide the lower one with a class (no `node.style()` bypass, per CLAUDE.md), and recompute only when the zoom changes, not every frame. No redraws at idle.
