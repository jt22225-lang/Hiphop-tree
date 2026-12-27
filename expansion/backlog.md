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

## Left out of batch 4 (Dec 2026)

- **Flavor Unit** (Flavor Unit Entertainment, Q16993468): the article names only Queen Latifah, who isn't a node, and doesn't mention Naughty by Nature, so no sourced link to the graph. Add when Queen Latifah is added or a source links it to a graph artist.
- **Gravediggaz**: only one sourced link (RZA, from the Gravediggaz article). Below the 2-link minimum. Add with a second sourced link (the other members, Prince Paul, Frukwan and Too Poetic, are not nodes).

## Not verified yet

- Tragedy Khadafi's mentorship of Capone-N-Noreaga. No fetched source has stated it yet. The graph has only their verified Genius collaboration ("T.O.N.Y."). Find a sentence that says mentor/discovered/took under his wing before adding a mentorship edge.

## UI backlog

- **Priority-based label collision hiding (overview).** Done in Release 2 (Dec 2026): where labels overlap, only the higher-priority one is drawn (Architects, then hubs, then weight, then connections), worked out when the view stops moving; see `LABELS` in graph-styles.js.
- **Timeline: fade undated connections.** Today, relationships with no `year` (43 after batch 2, mostly crew memberships) stay fully visible and count as active at every Timeline year: at 1985 the slider reads "50 / 895", and 43 of those 50 are undated. Proposal: while the Timeline is open, give undated edges the faded style (or a distinct "undated" style) and leave them out of the active count. Touches `GraphView.js` (year effect and initial classes), `App.js` (active count) and `Sidebar.js` (active rows); check-legend must still pass.
- **Optional song title for description labels.** Many relationships have labels that are descriptions ("Signed to Roc Nation (2009)", "Black Friday — …"), so `scripts/fetch-audio.js` never searches them, even when a real song belongs to the pair ("Ultralight Beam", "What a Time to Be Alive"). Proposal: an optional `song_title` field (or reuse `metadata.songs[0]`) that fetch-audio searches instead of the label, with the same per-pass hand-check. It would let the 20 previews removed in Dec 2026 come back where a clearly right recording exists.
- **Count producer credits in the verify route.** The Genius check counts only songs where both artists are credited as performers (primary or featured), so since Release 2 the sidebar hides 🎤 on rows whose relationships are all produced_by (118 rows, including all 7 of DJ Dahi's). Counting producer credits needs one `/songs/:id` call per candidate song, inside the 10-call cap (e.g. DJ Dahi → J. Cole, "No Role Modelz"). Once the route counts them, show 🎤 on those rows again (`canVerify` in Sidebar.js).

## Post-launch ideas (don't build yet)

- **Wordplay breakdowns.** Timestamped wordplay breakdowns shown beside an embedded YouTube video of the song, linked from artist sidebars. Start by testing with one hand-written verse breakdown before building any tooling.
