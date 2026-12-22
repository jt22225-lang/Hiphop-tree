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

## DJ Dahi's other production credits (Dec 2026)

Fetched on 22 Dec 2026 while adding DJ Dahi: in each song's Genius credits (`/songs/:id`), he is a producer. Genius lists him as "Dahi". He went on the producer ring with 7 connections (Kendrick Lamar, J. Cole, Big Sean, 21 Savage, Drake, Travis Scott and Mac Miller). The 25 artists below are already nodes, so each row is one edge to add: `dj-dahi` → the artist, collaborative / produced_by. The song is his most-viewed Genius credit with that artist. Kendrick Lamar has 11 more credits that aren't needed (XXX., LUST., YAH., GOD., The Heart Part 4, Count Me Out, Father Time, Die Hard, Rich Spirit, Mirror, wacced out murals). Recheck a credit before adding it.

| Artist (id) | Song (year) | Genius |
|---|---|---|
| Bas (`bas`) | l e t . g o . m y . h a n d (2021) | https://genius.com/J-cole-bas-and-6lack-l-e-t-g-o-m-y-h-a-n-d-lyrics |
| Pusha T (`pusha-t`) | Drug Dealers Anonymous (2016) | https://genius.com/Pusha-t-drug-dealers-anonymous-lyrics |
| SZA (`sza`) | Babylon (2014) | https://genius.com/Sza-babylon-lyrics |
| Dr. Dre (`dr-dre`) | Deep Water (2015) | https://genius.com/Dr-dre-deep-water-lyrics |
| Denzel Curry (`denzel-curry`) | SIRENS \| Z1RENZ (2018) | https://genius.com/Denzel-curry-sirens-z1renz-lyrics |
| Schoolboy Q (`schoolboy-q`) | Hell of a NigHt (2014) | https://genius.com/Schoolboy-q-hell-of-a-night-lyrics |
| Baby Keem (`baby-keem`) | vent (2021) | https://genius.com/Baby-keem-vent-lyrics |
| Lupe Fiasco (`lupe-fiasco`) | Adoration of the Magi (2015) | https://genius.com/Lupe-fiasco-adoration-of-the-magi-lyrics |
| Post Malone (`post-malone`) | Internet (2019) | https://genius.com/Post-malone-internet-lyrics |
| Dom Kennedy (`dom-kennedy`) | My Type of Party (2012) | https://genius.com/Dom-kennedy-my-type-of-party-lyrics |
| Vince Staples (`vince-staples`) | Lift Me Up (2015) | https://genius.com/Vince-staples-lift-me-up-lyrics |
| Nipsey Hussle (`nipsey-hussle`) | Crenshaw and Slauson (True Story) (2013) | https://genius.com/Nipsey-hussle-crenshaw-and-slauson-true-story-lyrics |
| Ab-Soul (`ab-soul`) | Tree of Life (2014) | https://genius.com/Ab-soul-tree-of-life-lyrics |
| Ty Dolla $ign (`ty-dolla-sign`) | Stand For (2014) | https://genius.com/Ty-dolla-sign-stand-for-lyrics |
| Wale (`wale`) | The God Smile (2015) | https://genius.com/Wale-the-god-smile-lyrics |
| Zacari (`zacari`) | Do Better (2022) | https://genius.com/Ab-soul-and-zacari-do-better-lyrics |
| Freddie Gibbs (`freddie-gibbs`) | Bout It, Bout It (2012) | https://genius.com/Dj-drama-and-freddie-gibbs-bout-it-bout-it-lyrics |
| Doechii (`doechii`) | Pro Freak (2022) | https://genius.com/Smino-doechii-and-fatman-scoop-pro-freak-lyrics |
| Lil Wayne (`lil-wayne`) | Weezy N Madonna (2018) | https://genius.com/Lil-wayne-weezy-n-madonna-lyrics |
| Nas (`nas`) | War Against Love (2019) | https://genius.com/Nas-war-against-love-lyrics |
| JID (`jid`) | Ego Check (2019) | https://genius.com/Wynne-and-jid-ego-check-lyrics |
| EarthGang (`earthgang`) | Avenue (2019) | https://genius.com/Earthgang-avenue-lyrics |
| Big Boi (`big-boi`) | Mic Jack (2017) | https://genius.com/Big-boi-mic-jack-lyrics |
| A$AP Rocky (`asap-rocky`) | Psychodelics (Don’t Do Drugs) (no date on Genius) | https://genius.com/A-ap-rocky-psychodelics-dont-do-drugs-lyrics |
| Lance Skiiiwalker (`lance-skiiiwalker`) | Forbidden Fruit (2016) | https://genius.com/Lance-skiiiwalker-forbidden-fruit-lyrics |

## Not verified yet

- Tragedy Khadafi's mentorship of Capone-N-Noreaga. No fetched source has stated it yet. The graph has only their verified Genius collaboration ("T.O.N.Y."). Find a sentence that says mentor/discovered/took under his wing before adding a mentorship edge.

## UI backlog

- **Priority-based label collision hiding (overview).** On the fitted overview, the labels for MF DOOM, Sounwave, Pete Rock, Pharrell Williams and Madlib pile on top of each other at the bottom centre. This happens in all three batch 1 layout seeds, because these Architects sit close together. Cytoscape has no label collision handling. Proposal: at zoom < 1, check overlap between the boxes of all visible overview labels. Keep the higher-priority label (Architect over hub, then more connections), hide the lower one with a class (no `node.style()` bypass, per CLAUDE.md), and recompute only when the zoom changes, not every frame. No redraws at idle.
- **Timeline: fade undated connections.** Today, relationships with no `year` (43 after batch 2, mostly crew memberships) stay fully visible and count as active at every Timeline year: at 1985 the slider reads "50 / 895", and 43 of those 50 are undated. Proposal: while the Timeline is open, give undated edges the faded style (or a distinct "undated" style) and leave them out of the active count. Touches `GraphView.js` (year effect and initial classes), `App.js` (active count) and `Sidebar.js` (active rows); check-legend must still pass.
- **Optional song title for description labels.** Many relationships have labels that are descriptions ("Signed to Roc Nation (2009)", "Black Friday — …"), so `scripts/fetch-audio.js` never searches them, even when a real song belongs to the pair ("Ultralight Beam", "What a Time to Be Alive"). Proposal: an optional `song_title` field (or reuse `metadata.songs[0]`) that fetch-audio searches instead of the label, with the same per-pass hand-check. It would let the 20 previews removed in Dec 2026 come back where a clearly right recording exists.
- **🎤 check: production credits.** The Genius check counts only songs where both artists are credited as performers (primary or featured). So a producer-only connection answers "No collaboration found", e.g. DJ Dahi → J. Cole ("No Role Modelz"), even though Genius lists him as the producer. Counting producer credits needs one `/songs/:id` call per candidate song, inside the 10-call cap.
