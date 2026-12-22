# Expansion batch 3: 2010s–2020s US (drill, trap and new wave)

Prepared 2026-12-22. Graph: 398 artists, 1100 relationships, 62 crews (live before this batch: 342 / 902 / 53). New: 56 artists, 198 relationships (rel_939–rel_1136), 9 new crews, 2 existing crews extended. Every source below was fetched in this session (22 Dec 2026).

## Gate (raw)

```
$ npm run validate
✓ JSON parsing successful
✓ Artist IDs unique (398 artists)
✓ Relationship IDs unique (1100 relationships)
✓ All relationship references valid
✓ All relationship types allowed
✓ All collective members valid
⚠ Warnings:
  Subtype "step_sibling" is used only once (rel_nw04, type familial) - check it is intended
  Subtype "introduced_by" is used only once (rel_nw05, type mentorship) - check it is intended
  Subtype "rivalry" is used only once (rel_101, type collaborative) - check it is intended
  8 artists with no metadata.wikipediaUrl
  6 artists with no metadata.wikidataId
✓ Validation passed
(exit 0)

$ node scripts/audit-wikipedia.js
🔍 Auditing Wikipedia metadata for all artists...
Total artists with metadata.wikipediaUrl: 390
Checking batch 1 (50 pages)...
Checking batch 2 (50 pages)...
Checking batch 3 (50 pages)...
Checking batch 4 (50 pages)...
Checking batch 5 (50 pages)...
Checking batch 6 (50 pages)...
Checking batch 7 (50 pages)...
Checking batch 8 (40 pages)...
✅ All Wikipedia metadata is valid!
(exit 0)
```

## Artists

Weights follow the convention (2–3 links → 1, 4–5 → 2, 6+ → 4); none of these is a ring producer. Bios are the Wikipedia summary with birth dates and pronunciation guides removed.

| # | id | Name | Era | Region | Role | Weight | Links | Wikipedia | Wikidata (label: description) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | chief-keef | Chief Keef | 2010s | Chicago | rapper | 4 | 7 | [Chief Keef](https://en.wikipedia.org/wiki/Chief_Keef) | Q127362: undefined: American rapper and record producer |
| 2 | lil-durk | Lil Durk | 2010s | Chicago | rapper | 4 | 6 | [Lil Durk](https://en.wikipedia.org/wiki/Lil_Durk) | Q2899818: Lil Durk: American rapper |
| 3 | king-von | King Von | 2010s | Chicago | rapper | 4 | 6 | [King Von](https://en.wikipedia.org/wiki/King_Von) | Q94579368: King Von: American rapper (1994–2020) |
| 4 | polo-g | Polo G | 2010s | Chicago | rapper | 2 | 5 | [Polo G](https://en.wikipedia.org/wiki/Polo_G) | Q62953486: Polo G: American rapper |
| 5 | g-herbo | G Herbo | 2010s | Chicago | rapper | 2 | 5 | [G Herbo](https://en.wikipedia.org/wiki/G_Herbo) | Q17811716: G Herbo: American rapper (born 1995) |
| 6 | lil-reese | Lil Reese | 2010s | Chicago | rapper | 4 | 6 | [Lil Reese](https://en.wikipedia.org/wiki/Lil_Reese) | Q2110116: Lil Reese: American rapper (born 1993) |
| 7 | fredo-santana | Fredo Santana | 2010s | Chicago | rapper | 2 | 5 | [Fredo Santana](https://en.wikipedia.org/wiki/Fredo_Santana) | Q13107451: Fredo Santana: American rapper (1990-2018) |
| 8 | saba | Saba | 2010s | Chicago | rapper | 4 | 6 | [Saba (rapper)](https://en.wikipedia.org/wiki/Saba_(rapper)) | Q25210913: Saba: American rapper |
| 9 | noname | Noname | 2010s | Chicago | rapper | 4 | 7 | [Noname (rapper)](https://en.wikipedia.org/wiki/Noname_(rapper)) | Q20684992: Noname: American rapper |
| 10 | smino | Smino | 2010s | Midwest (plan: Chicago) | rapper | 4 | 6 | [Smino](https://en.wikipedia.org/wiki/Smino) | Q26209487: Smino: American rapper and singer |
| 11 | vic-mensa | Vic Mensa | 2010s | Chicago | rapper | 4 | 6 | [Vic Mensa](https://en.wikipedia.org/wiki/Vic_Mensa) | Q16235952: Vic Mensa: American rapper and singer |
| 12 | mick-jenkins | Mick Jenkins | 2010s | Chicago | rapper | 2 | 5 | [Mick Jenkins](https://en.wikipedia.org/wiki/Mick_Jenkins) | Q18044251: Mick Jenkins: American rapper |
| 13 | joey-purp | Joey Purp | 2010s | Chicago | rapper | 2 | 4 | [Joey Purp](https://en.wikipedia.org/wiki/Joey_Purp) | Q24289090: Joey Purp: American musician; hip hop artist from Chicago, Illinois |
| 14 | ice-spice | Ice Spice | 2020s | East Coast | rapper | 1 | 2 | [Ice Spice](https://en.wikipedia.org/wiki/Ice_Spice) | Q114114977: Ice Spice: American rapper (born 2000) |
| 15 | fivio-foreign | Fivio Foreign | 2020s | East Coast | rapper | 4 | 6 | [Fivio Foreign](https://en.wikipedia.org/wiki/Fivio_Foreign) | Q95698148: Fivio Foreign: American rapper (born 1990) |
| 16 | sheff-g | Sheff G | 2010s | East Coast | rapper | 1 | 3 | [Sheff G](https://en.wikipedia.org/wiki/Sheff_G) | Q99386320: Sheff G: American rapper |
| 17 | kay-flock | Kay Flock | 2020s | East Coast | rapper | 2 | 4 | [Kay Flock](https://en.wikipedia.org/wiki/Kay_Flock) | Q109584832: Kay Flock: American rapper (born 2003) |
| 18 | bobby-shmurda | Bobby Shmurda | 2010s | East Coast | rapper | 2 | 4 | [Bobby Shmurda](https://en.wikipedia.org/wiki/Bobby_Shmurda) | Q17501920: Bobby Shmurda: American rapper |
| 19 | rowdy-rebel | Rowdy Rebel | 2010s | East Coast | rapper | 4 | 6 | [Rowdy Rebel](https://en.wikipedia.org/wiki/Rowdy_Rebel) | Q18391263: Rowdy Rebel: American musician |
| 20 | fetty-wap | Fetty Wap | 2010s | East Coast | rapper | 1 | 2 | [Fetty Wap](https://en.wikipedia.org/wiki/Fetty_Wap) | Q19361511: Fetty Wap: American rapper and singer (born 1991) |
| 21 | desiigner | Desiigner | 2010s | East Coast | rapper | 2 | 4 | [Desiigner](https://en.wikipedia.org/wiki/Desiigner) | Q23091498: Desiigner: American rapper and singer (born 1997) |
| 22 | lil-tjay | Lil Tjay | 2010s | East Coast | rapper | 2 | 5 | [Lil Tjay](https://en.wikipedia.org/wiki/Lil_Tjay) | Q61670761: Lil Tjay: American rapper |
| 23 | jack-harlow | Jack Harlow | 2020s | South | rapper | 2 | 5 | [Jack Harlow](https://en.wikipedia.org/wiki/Jack_Harlow) | Q59727812: undefined: American rapper and singer (born 1998) |
| 24 | dababy | DaBaby | 2010s | South | rapper | 2 | 5 | [DaBaby](https://en.wikipedia.org/wiki/DaBaby) | Q62107457: DaBaby: American rapper (born 1991) |
| 25 | nba-youngboy | NBA YoungBoy | 2010s | South | rapper | 2 | 4 | [YoungBoy Never Broke Again](https://en.wikipedia.org/wiki/YoungBoy_Never_Broke_Again) | Q36490532: undefined: American rapper (born 1999) |
| 26 | moneybagg-yo | Moneybagg Yo | 2010s | South | rapper | 2 | 5 | [Moneybagg Yo](https://en.wikipedia.org/wiki/Moneybagg_Yo) | Q38459032: Moneybagg Yo: American rapper from Tennessee |
| 27 | young-dolph | Young Dolph | 2010s | South | rapper | 2 | 5 | [Young Dolph](https://en.wikipedia.org/wiki/Young_Dolph) | Q23541285: Young Dolph: American rapper (1985–2021) |
| 28 | key-glock | Key Glock | 2010s | South | rapper | 4 | 6 | [Key Glock](https://en.wikipedia.org/wiki/Key_Glock) | Q70235526: Key Glock: American rapper |
| 29 | glorilla | GloRilla | 2020s | South | rapper | 2 | 5 | [GloRilla](https://en.wikipedia.org/wiki/GloRilla) | Q114132368: GloRilla: American rapper |
| 30 | 42-dugg | 42 Dugg | 2020s | Detroit | rapper | 4 | 6 | [42 Dugg](https://en.wikipedia.org/wiki/42_Dugg) | Q95694810: 42 Dugg: American rapper |
| 31 | tee-grizzley | Tee Grizzley | 2010s | Detroit | rapper | 4 | 6 | [Tee Grizzley](https://en.wikipedia.org/wiki/Tee_Grizzley) | Q28732615: Tee Grizzley: American rapper |
| 32 | babyface-ray | Babyface Ray | 2020s | Detroit | rapper | 2 | 5 | [Babyface Ray](https://en.wikipedia.org/wiki/Babyface_Ray) | Q115098502: Babyface Ray: American rapper (born 1991) |
| 33 | sada-baby | Sada Baby | 2010s | Detroit | rapper | 4 | 6 | [Sada Baby](https://en.wikipedia.org/wiki/Sada_Baby) | Q104771504: Sada Baby: American rapper |
| 34 | danny-brown | Danny Brown | 2010s | Detroit | rapper | 2 | 4 | [Danny Brown](https://en.wikipedia.org/wiki/Danny_Brown) | Q2337999: Danny Brown: American rapper |
| 35 | rod-wave | Rod Wave | 2020s | Florida | rapper | 2 | 5 | [Rod Wave](https://en.wikipedia.org/wiki/Rod_Wave) | Q78754352: Rod Wave: American rapper and singer-songwriter (born 1998) |
| 36 | city-girls | City Girls | 2010s | Florida | — (group) | 2 | 5 | [City Girls](https://en.wikipedia.org/wiki/City_Girls) | Q60658858: City Girls: American musical duo |
| 37 | gunna | Gunna | 2010s | Atlanta | rapper | 4 | 6 | [Gunna (rapper)](https://en.wikipedia.org/wiki/Gunna_(rapper)) | Q55613105: undefined: American rapper (born 1993) |
| 38 | lil-keed | Lil Keed | 2010s | Atlanta | rapper | 2 | 4 | [Lil Keed](https://en.wikipedia.org/wiki/Lil_Keed) | Q60526269: Lil Keed: American rapper (2005–2026) |
| 39 | destroy-lonely | Destroy Lonely | 2020s | Atlanta | rapper | 2 | 4 | [Destroy Lonely](https://en.wikipedia.org/wiki/Destroy_Lonely) | Q113510276: Destroy Lonely: American rapper |
| 40 | ken-carson | Ken Carson | 2020s | Atlanta | rapper | 2 | 4 | [Ken Carson](https://en.wikipedia.org/wiki/Ken_Carson) | Q114050700: Ken Carson: American rapper (born 2000) |
| 41 | latto | Latto | 2020s | Atlanta | rapper | 2 | 5 | [Latto](https://en.wikipedia.org/wiki/Latto) | Q65029930: Latto: American rapper (born 1998) |
| 42 | kenny-mason | Kenny Mason | 2020s | Atlanta | rapper | 2 | 4 | [Kenny Mason](https://en.wikipedia.org/wiki/Kenny_Mason) | Q111856925: Kenny Mason: American rapper |
| 43 | don-toliver | Don Toliver | 2010s | Houston | rapper | 4 | 6 | [Don Toliver](https://en.wikipedia.org/wiki/Don_Toliver) | Q56513383: undefined: American rapper and singer-songwriter (born 1994) |
| 44 | sheck-wes | Sheck Wes | 2010s | East Coast | rapper | 4 | 6 | [Sheck Wes](https://en.wikipedia.org/wiki/Sheck_Wes) | Q56513324: Sheck Wes: American rapper (born 1998) |
| 45 | megan-thee-stallion | Megan Thee Stallion | 2010s | Houston | rapper | 4 | 6 | [Megan Thee Stallion](https://en.wikipedia.org/wiki/Megan_Thee_Stallion) | Q59268408: Megan Thee Stallion: American rapper, singer and songwriter |
| 46 | lil-nas-x | Lil Nas X | 2010s | Atlanta | rapper | 1 | 3 | [Lil Nas X](https://en.wikipedia.org/wiki/Lil_Nas_X) | Q62591281: Lil Nas X: American rapper, singer and songwriter (born 1999) |
| 47 | yeat | Yeat | 2020s | West Coast | rapper | 2 | 5 | [Yeat](https://en.wikipedia.org/wiki/Yeat) | Q108761978: Yeat: American rapper, singer-songwriter, and record producer (born 2000) |
| 48 | doja-cat | Doja Cat | 2010s | West Coast | rapper | 2 | 5 | [Doja Cat](https://en.wikipedia.org/wiki/Doja_Cat) | Q51120673: undefined: American singer and rapper (born 1995) |
| 49 | saweetie | Saweetie | 2010s | West Coast | rapper | 2 | 5 | [Saweetie](https://en.wikipedia.org/wiki/Saweetie) | Q50486592: undefined: American rapper (born 1993) |
| 50 | rico-nasty | Rico Nasty | 2010s | East Coast | rapper | 2 | 4 | [Rico Nasty](https://en.wikipedia.org/wiki/Rico_Nasty) | Q55092461: Rico Nasty: American rapper |
| 51 | flo-milli | Flo Milli | 2020s | South | rapper | 2 | 4 | [Flo Milli](https://en.wikipedia.org/wiki/Flo_Milli) | Q89352069: Flo Milli: American rapper |
| 52 | sexyy-red | Sexyy Red | 2020s | Midwest (plan: South) | rapper | 2 | 5 | [Sexyy Red](https://en.wikipedia.org/wiki/Sexyy_Red) | Q119842023: Sexyy Red: American rapper (born 1998) |
| 53 | jpegmafia | JPEGMafia | 2010s | East Coast | rapper | 1 | 3 | [JPEGMafia](https://en.wikipedia.org/wiki/JPEGMafia) | Q50415953: JPEGMafia: American rapper and record producer (born 1989) |
| 54 | mike | MIKE | 2010s | East Coast | rapper | 2 | 5 | [Mike (musician)](https://en.wikipedia.org/wiki/Mike_(musician)) | Q67407164: MIKE: American rapper |
| 55 | navy-blue | Navy Blue | 2020s | West Coast | rapper | 1 | 3 | [Sage Elsesser](https://en.wikipedia.org/wiki/Sage_Elsesser) | Q64875639: Sage Elsesser: American skateboarder, musician and model |
| 56 | tierra-whack | Tierra Whack | 2010s | East Coast | rapper | 1 | 2 | [Tierra Whack](https://en.wikipedia.org/wiki/Tierra_Whack) | Q56292576: Tierra Whack: American rapper |

## Relationships

Source → target follows the graph conventions (featured → main artist, crew head → member, label head → signee, mentor → protégé). A song with two lead artists runs from the second-listed to the first-listed. \* = existing artist. ♪ = has an audio preview.

| id | Type / subtype | Source → target | Year | Label | ♪ | Source |
|---|---|---|---|---|---|---|
| rel_939 | mentorship / signed_to | Lil Durk → King Von | 2017 | Signed to Only the Family (2017) |  | [Wikipedia](https://en.wikipedia.org/wiki/King_Von) |
| rel_940 | familial / cousin | Fredo Santana → Chief Keef | — | Cousins (Fredo Santana the elder) |  | [Wikipedia](https://en.wikipedia.org/wiki/Fredo_Santana) |
| rel_941 | collective / member_of | Chief Keef → Lil Reese | — | Glory Boyz Entertainment |  | [Wikipedia](https://en.wikipedia.org/wiki/Chief_Keef) |
| rel_942 | collective / member_of | Bobby Shmurda → Rowdy Rebel | — | GS9, formed by Bobby Shmurda |  | [Wikipedia](https://en.wikipedia.org/wiki/Rowdy_Rebel) |
| rel_943 | mentorship / signed_to | Young Dolph → Key Glock | 2017 | Signed to Paper Route Empire (2017) |  | [Wikipedia](https://en.wikipedia.org/wiki/Young_Dolph) [Wikipedia](https://en.wikipedia.org/wiki/Key_Glock) |
| rel_944 | familial / cousin | Young Dolph → Key Glock | — | Cousins by marriage |  | [Wikipedia](https://en.wikipedia.org/wiki/Key_Glock) |
| rel_945 | mentorship / signed_to | Playboi Carti * → Ken Carson | 2019 | Discovered and signed to Opium (2019) |  | [Wikipedia](https://en.wikipedia.org/wiki/Ken_Carson) |
| rel_946 | mentorship / signed_to | Playboi Carti * → Destroy Lonely | 2021 | Signed to Opium (2021) |  | [Wikipedia](https://en.wikipedia.org/wiki/Destroy_Lonely) |
| rel_947 | mentorship / signed_to | Travis Scott * → Don Toliver | 2018 | Signed to Cactus Jack (2018) |  | [Wikipedia](https://en.wikipedia.org/wiki/Don_Toliver) |
| rel_948 | mentorship / signed_to | Travis Scott * → Sheck Wes | 2018 | Signed to Cactus Jack (2018) |  | [Wikipedia](https://en.wikipedia.org/wiki/Sheck_Wes) |
| rel_949 | mentorship / signed_to | Kanye West * → Sheck Wes | 2018 | Signed to GOOD Music (2018) |  | [Wikipedia](https://en.wikipedia.org/wiki/Sheck_Wes) |
| rel_950 | mentorship / signed_to | Kanye West * → Desiigner | 2016 | Signed to GOOD Music (2016) |  | [Wikipedia](https://en.wikipedia.org/wiki/Desiigner) |
| rel_951 | mentorship / signed_to | Young Thug * → Gunna | 2016 | Signed to YSL Records (2016) |  | [Wikipedia](https://en.wikipedia.org/wiki/Gunna_(rapper)) |
| rel_952 | mentorship / signed_to | Young Thug * → Lil Keed | — | Signed to YSL Records |  | [Wikipedia](https://en.wikipedia.org/wiki/Lil_Keed) |
| rel_953 | mentorship / signed_to | Lil Baby * → 42 Dugg | 2019 | Signed to 4PF (2019) |  | [Wikipedia](https://en.wikipedia.org/wiki/42_Dugg) |
| rel_954 | mentorship / signed_to | Mase * → Fivio Foreign | 2019 | Signed to RichFish Records (2019) |  | [Wikipedia](https://en.wikipedia.org/wiki/Fivio_Foreign) |
| rel_955 | mentorship / signed_to | Tee Grizzley → Sada Baby | 2017 | Signed to Grizzley Gang (2017) |  | [Wikipedia](https://en.wikipedia.org/wiki/Sada_Baby) |
| rel_956 | mentorship / signed_to | Jay-Z * → Vic Mensa | 2015 | Signed to Roc Nation (2015) |  | [Wikipedia](https://en.wikipedia.org/wiki/Vic_Mensa) |
| rel_957 | collective / member_of | Joey Purp → Vic Mensa | — | Savemoney |  | [Wikipedia](https://en.wikipedia.org/wiki/Joey_Purp) [Wikipedia](https://en.wikipedia.org/wiki/Vic_Mensa) |
| rel_958 | collective / co_founded | Noname → Smino | — | Ghetto Sage trio |  | [Wikipedia](https://en.wikipedia.org/wiki/Noname_(rapper)) |
| rel_959 | collective / co_founded | Noname → Saba | — | Ghetto Sage trio |  | [Wikipedia](https://en.wikipedia.org/wiki/Noname_(rapper)) |
| rel_960 | mentorship / mentored_by | Q-Tip * → Megan Thee Stallion | — | Megan Thee Stallion credits Q-Tip as her mentor |  | [Wikipedia](https://en.wikipedia.org/wiki/Megan_Thee_Stallion) |
| rel_961 | mentorship / mentored_by | Earl Sweatshirt * → MIKE | — | Mentor and mentee |  | [Wikipedia](https://en.wikipedia.org/wiki/Mike_(musician)) |
| rel_962 | collaborative / featured_on | Chief Keef → Kanye West * | 2012 | Don’t Like.1 (2012) | ♪ | [Genius](https://genius.com/Kanye-west-pusha-t-chief-keef-jadakiss-and-big-sean-dont-like1-lyrics) |
| rel_963 | collaborative / featured_on | Chief Keef → Pusha T * | 2012 | Don’t Like.1 (2012) | ♪ | [Genius](https://genius.com/Kanye-west-pusha-t-chief-keef-jadakiss-and-big-sean-dont-like1-lyrics) |
| rel_964 | collaborative / featured_on | Lil Durk → Drake * | 2020 | Laugh Now Cry Later (2020) | ♪ | [Genius](https://genius.com/Drake-laugh-now-cry-later-lyrics) |
| rel_965 | collaborative / featured_on | Lil Durk → 21 Savage * | 2024 | dangerous (2024) | ♪ | [Genius](https://genius.com/21-savage-lil-durk-and-metro-boomin-dangerous-lyrics) |
| rel_966 | collaborative / featured_on | 21 Savage * → King Von | 2022 | Don’t Play That (2022) | ♪ | [Genius](https://genius.com/King-von-and-21-savage-dont-play-that-lyrics) |
| rel_967 | collaborative / featured_on | A Boogie wit da Hoodie * → King Von | 2022 | My Fault (2022) | ♪ | [Genius](https://genius.com/King-von-and-a-boogie-wit-da-hoodie-my-fault-lyrics) |
| rel_968 | collaborative / featured_on | Lil Baby * → Polo G | 2020 | 3 Headed Goat (2020) | ♪ | [Genius](https://genius.com/Lil-durk-3-headed-goat-lyrics) |
| rel_969 | collaborative / featured_on | Polo G → Juice WRLD * | 2020 | Hate the Other Side (2020) | ♪ | [Genius](https://genius.com/Juice-wrld-and-marshmello-hate-the-other-side-lyrics) |
| rel_970 | collaborative / featured_on | Juice WRLD * → G Herbo | 2020 | PTSD (2020) | ♪ | [Genius](https://genius.com/G-herbo-ptsd-lyrics) |
| rel_971 | collaborative / featured_on | 21 Savage * → G Herbo | 2020 | By Any Means (2020) | ♪ | [Genius](https://genius.com/G-herbo-by-any-means-lyrics) |
| rel_972 | collaborative / featured_on | Lil Reese → Rick Ross * | 2012 | Us (2012) |  | [Genius](https://genius.com/Rick-ross-us-lyrics) |
| rel_973 | collaborative / featured_on | Lil Reese → Drake * | 2012 | Us (2012) |  | [Genius](https://genius.com/Rick-ross-us-lyrics) |
| rel_974 | collaborative / featured_on | Kendrick Lamar * → Fredo Santana | 2013 | Jealous (2013) |  | [Genius](https://genius.com/Fredo-santana-jealous-lyrics) |
| rel_975 | collaborative / featured_on | Fredo Santana → Ty Dolla $ign * | 2014 | Familiar (2014) | ♪ | [Genius](https://genius.com/Ty-dolla-sign-familiar-lyrics) |
| rel_976 | collaborative / featured_on | Saba → Chance The Rapper * | 2015 | Angels (2015) | ♪ | [Genius](https://genius.com/Chance-the-rapper-angels-lyrics) |
| rel_977 | collaborative / featured_on | Saba → EarthGang * | 2019 | Sacrifices (2019) | ♪ | [Genius](https://genius.com/Dreamville-earthgang-and-j-cole-sacrifices-lyrics) |
| rel_978 | collaborative / featured_on | Noname → Chance The Rapper * | 2013 | Lost (2013) |  | [Genius](https://genius.com/Chance-the-rapper-lost-lyrics) |
| rel_979 | collaborative / featured_on | Noname → J. Cole * | 2015 | Warm Enough (2015) |  | [Genius](https://genius.com/The-social-experiment-warm-enough-lyrics) |
| rel_980 | collaborative / featured_on | Smino → J. Cole * | 2019 | Sacrifices (2019) | ♪ | [Genius](https://genius.com/Dreamville-earthgang-and-j-cole-sacrifices-lyrics) |
| rel_981 | collaborative / featured_on | Smino → EarthGang * | 2019 | Sacrifices (2019) | ♪ | [Genius](https://genius.com/Dreamville-earthgang-and-j-cole-sacrifices-lyrics) |
| rel_982 | collaborative / featured_on | Vic Mensa → Chance The Rapper * | 2013 | Cocoa Butter Kisses (2013) |  | [Genius](https://genius.com/Chance-the-rapper-cocoa-butter-kisses-lyrics) |
| rel_983 | collaborative / featured_on | Vic Mensa → Kanye West * | 2016 | Wolves (2016) | ♪ | [Genius](https://genius.com/Kanye-west-wolves-lyrics) |
| rel_984 | collaborative / featured_on | Mick Jenkins → Chance The Rapper * | 2016 | Grown Ass Kid (2016) |  | [Genius](https://genius.com/Chance-the-rapper-grown-ass-kid-lyrics) |
| rel_985 | collaborative / featured_on | Mick Jenkins → Kirk Knight * | 2015 | I Know (2015) | ♪ | [Genius](https://genius.com/Kirk-knight-i-know-lyrics) |
| rel_986 | collaborative / featured_on | Chance The Rapper * → Joey Purp | 2016 | GIRLS @ (2016) |  | [Genius](https://genius.com/Joey-purp-girls-lyrics) |
| rel_987 | collaborative / featured_on | Isaiah Rashad * → Joey Purp | 2017 | NO WAY (2017) |  | [Genius](https://genius.com/Tokimonsta-no-way-lyrics) |
| rel_988 | collaborative / featured_on | Ice Spice → Nicki Minaj * | 2023 | Barbie World (2023) | ♪ | [Genius](https://genius.com/Nicki-minaj-ice-spice-and-aqua-barbie-world-from-barbie-the-album-lyrics) |
| rel_989 | collaborative / featured_on | Travis Scott * → Ice Spice | 2024 | Oh Shhh... (2024) | ♪ | [Genius](https://genius.com/Ice-spice-and-travis-scott-oh-shhh-lyrics) |
| rel_990 | collaborative / featured_on | Fivio Foreign → Kanye West * | 2021 | Off The Grid (2021) | ♪ | [Genius](https://genius.com/Kanye-west-off-the-grid-lyrics) |
| rel_991 | collaborative / featured_on | Fivio Foreign → Playboi Carti * | 2021 | Off The Grid (2021) |  | [Genius](https://genius.com/Kanye-west-off-the-grid-lyrics) |
| rel_992 | collaborative / featured_on | A Boogie wit da Hoodie * → Sheff G | 2021 | Run It Up (2021) | ♪ | [Genius](https://genius.com/Sheff-g-run-it-up-lyrics) |
| rel_993 | collaborative / featured_on | Sheff G → 50 Cent * | 2025 | Fightland (2025) |  | [Genius](https://genius.com/50-cent-sheff-g-sleepy-hallow-and-jeremih-fightland-lyrics) |
| rel_994 | collaborative / featured_on | Cardi B * → Kay Flock | 2022 | Shake It (2022) | ♪ | [Genius](https://genius.com/Kay-flock-cardi-b-and-dougie-b-shake-it-lyrics) |
| rel_995 | collaborative / featured_on | Gucci Mane * → Kay Flock | 2022 | Geeked Up (2022) |  | [Genius](https://genius.com/Kay-flock-and-gucci-mane-geeked-up-lyrics) |
| rel_996 | collaborative / featured_on | Fabolous * → Bobby Shmurda | 2014 | Hot Nigga (Remix) (2014) |  | [Genius](https://genius.com/Bobby-shmurda-hot-nigga-remix-lyrics) |
| rel_997 | collaborative / featured_on | Jadakiss * → Bobby Shmurda | 2014 | Hot Nigga (Remix) (2014) |  | [Genius](https://genius.com/Bobby-shmurda-hot-nigga-remix-lyrics) |
| rel_998 | collaborative / featured_on | Rowdy Rebel → Pop Smoke * | 2020 | Make It Rain (2020) | ♪ | [Genius](https://genius.com/Pop-smoke-make-it-rain-lyrics) |
| rel_999 | collaborative / featured_on | Rowdy Rebel → Fabolous * | 2014 | Hot Nigga (Remix) (2014) |  | [Genius](https://genius.com/Bobby-shmurda-hot-nigga-remix-lyrics) |
| rel_1000 | collaborative / featured_on | Drake * → Fetty Wap | 2015 | My Way (Remix) (2015) |  | [Genius](https://genius.com/Fetty-wap-my-way-remix-lyrics) |
| rel_1001 | collaborative / featured_on | A Boogie wit da Hoodie * → Fetty Wap | 2018 | KEKE (2018) |  | [Genius](https://genius.com/6ix9ine-fetty-wap-and-a-boogie-wit-da-hoodie-keke-lyrics) |
| rel_1002 | collaborative / featured_on | Desiigner → Kanye West * | 2016 | Pt. 2 (2016) | ♪ | [Genius](https://genius.com/Kanye-west-pt-2-lyrics) |
| rel_1003 | collaborative / featured_on | Desiigner → Gucci Mane * | 2016 | Champions (2016) |  | [Genius](https://genius.com/Kanye-west-gucci-mane-big-sean-2-chainz-travis-scott-yo-gotti-quavo-and-desiigner-champions-lyrics) |
| rel_1004 | collaborative / featured_on | Lil Tjay → Pop Smoke * | 2020 | Mood Swings (2020) | ♪ | [Genius](https://genius.com/Pop-smoke-mood-swings-lyrics) |
| rel_1005 | collaborative / featured_on | Offset * → Lil Tjay | 2021 | Run It Up (2021) | ♪ | [Genius](https://genius.com/Lil-tjay-run-it-up-lyrics) |
| rel_1006 | collaborative / featured_on | Drake * → Jack Harlow | 2022 | Churchill Downs (2022) | ♪ | [Genius](https://genius.com/Jack-harlow-churchill-downs-lyrics) |
| rel_1007 | collaborative / featured_on | Lil Wayne * → Jack Harlow | 2022 | Poison (2022) | ♪ | [Genius](https://genius.com/Jack-harlow-poison-lyrics) |
| rel_1008 | collaborative / featured_on | Roddy Ricch * → DaBaby | 2020 | ROCKSTAR (2020) | ♪ | [Genius](https://genius.com/Dababy-rockstar-lyrics) |
| rel_1009 | collaborative / featured_on | Lil Wayne * → DaBaby | 2021 | Lonely (2021) | ♪ | [Genius](https://genius.com/Dababy-and-lil-wayne-lonely-lyrics) |
| rel_1010 | collaborative / featured_on | NBA YoungBoy → Juice WRLD * | 2019 | Bandit (2019) | ♪ | [Genius](https://genius.com/Juice-wrld-and-youngboy-never-broke-again-bandit-lyrics) |
| rel_1011 | collaborative / featured_on | NBA YoungBoy → Tyler, the Creator * | 2021 | WUSYANAME (2021) |  | [Genius](https://genius.com/Tyler-the-creator-wusyaname-lyrics) |
| rel_1012 | collaborative / featured_on | Moneybagg Yo → Lil Baby * | 2017 | All of a Sudden (2017) | ♪ | [Genius](https://genius.com/Lil-baby-all-of-a-sudden-lyrics) |
| rel_1013 | collaborative / featured_on | Moneybagg Yo → Offset * | 2021 | Run It Up (2021) | ♪ | [Genius](https://genius.com/Lil-tjay-run-it-up-lyrics) |
| rel_1014 | collaborative / featured_on | T.I. * → Young Dolph | 2016 | Foreva (2016) |  | [Genius](https://genius.com/Young-dolph-foreva-lyrics) |
| rel_1015 | collaborative / featured_on | 2 Chainz * → Young Dolph | 2014 | Get This Money (2014) |  | [Genius](https://genius.com/Young-dolph-get-this-money-lyrics) |
| rel_1016 | collaborative / featured_on | Gucci Mane * → Key Glock | 2020 | No Luv (2020) |  | [Genius](https://genius.com/K-shiday-and-enchanting-no-luv-lyrics) |
| rel_1017 | collaborative / featured_on | Key Glock → Offset * | 2025 | Run It Up (2025) | ♪ | [Genius](https://genius.com/Offset-and-key-glock-run-it-up-lyrics) |
| rel_1018 | collaborative / featured_on | Cardi B * → GloRilla | 2022 | Tomorrow 2 (2022) | ♪ | [Genius](https://genius.com/Glorilla-and-cardi-b-tomorrow-2-lyrics) |
| rel_1019 | collaborative / featured_on | GloRilla → Tyler, the Creator * | 2024 | Sticky (2024) | ♪ | [Genius](https://genius.com/Tyler-the-creator-sticky-lyrics) |
| rel_1020 | collaborative / featured_on | 42 Dugg → Lil Baby * | 2020 | We Paid (2020) | ♪ | [Genius](https://genius.com/Lil-baby-and-42-dugg-we-paid-lyrics) |
| rel_1021 | collaborative / featured_on | 42 Dugg → Big Sean * | 2021 | Offense (2021) | ♪ | [Genius](https://genius.com/Big-sean-and-hit-boy-offense-lyrics) |
| rel_1022 | collaborative / featured_on | Lil Yachty * → Tee Grizzley | 2017 | From The D to the A (2017) | ♪ | [Genius](https://genius.com/Tee-grizzley-from-the-d-to-the-a-lyrics) |
| rel_1023 | collaborative / featured_on | Big Sean * → Tee Grizzley | 2020 | Trenches (2020) | ♪ | [Genius](https://genius.com/Tee-grizzley-trenches-lyrics) |
| rel_1024 | collaborative / featured_on | Babyface Ray → Trippie Redd * | 2021 | Captain Crunch (2021) | ♪ | [Genius](https://genius.com/Trippie-redd-sada-baby-and-icewear-vezzo-captain-crunch-lyrics) |
| rel_1025 | collaborative / featured_on | Babyface Ray → Future * | 2022 | NO SECURITY (2022) |  | [Genius](https://genius.com/Future-no-security-lyrics) |
| rel_1026 | collaborative / featured_on | Big Sean * → Sada Baby | 2021 | Little While (2021) | ♪ | [Genius](https://genius.com/Sada-baby-little-while-lyrics) |
| rel_1027 | collaborative / featured_on | Nicki Minaj * → Sada Baby | 2020 | Whole Lotta Choppas (Remix) (2020) | ♪ | [Genius](https://genius.com/Sada-baby-whole-lotta-choppas-remix-lyrics) |
| rel_1028 | collaborative / featured_on | Danny Brown → A$AP Rocky * | 2013 | 1Train (2013) |  | [Genius](https://genius.com/A-ap-rocky-1train-lyrics) |
| rel_1029 | collaborative / featured_on | Danny Brown → Joey Bada$$ * | 2013 | 1Train (2013) |  | [Genius](https://genius.com/A-ap-rocky-1train-lyrics) |
| rel_1030 | collaborative / featured_on | Lil Baby * → Rod Wave | 2020 | Rags2Riches 2 (2020) | ♪ | [Genius](https://genius.com/Rod-wave-rags2riches-2-lyrics) |
| rel_1031 | collaborative / featured_on | 21 Savage * → Rod Wave | 2023 | Turks & Caicos (2023) |  | [Genius](https://genius.com/Rod-wave-turks-and-caicos-lyrics) |
| rel_1032 | collaborative / featured_on | Cardi B * → City Girls | 2018 | Twerk (2018) |  | [Genius](https://genius.com/City-girls-twerk-lyrics) |
| rel_1033 | collaborative / featured_on | City Girls → Lil Baby * | 2019 | Leave Em Alone (2019) | ♪ | [Genius](https://genius.com/Quality-control-layton-greene-and-lil-baby-leave-em-alone-lyrics) |
| rel_1034 | collaborative / featured_on | Gunna → Young Thug * | 2018 | Chanel (Go Get It) (2018) |  | [Genius](https://genius.com/Young-thug-and-young-stoner-life-chanel-go-get-it-lyrics) |
| rel_1035 | collaborative / featured_on | Gunna → Lil Baby * | 2018 | Drip Too Hard (2018) | ♪ | [Genius](https://genius.com/Lil-baby-and-gunna-drip-too-hard-lyrics) |
| rel_1036 | collaborative / featured_on | Lil Keed → Young Thug * | 2019 | Big Tipper (2019) | ♪ | [Genius](https://genius.com/Young-thug-big-tipper-lyrics) |
| rel_1037 | collaborative / featured_on | Lil Keed → Lil Uzi Vert * | 2018 | Heavy Metal (2018) |  | [Genius](https://genius.com/Lil-uzi-vert-heavy-metal-lyrics) |
| rel_1038 | collaborative / featured_on | Destroy Lonely → Playboi Carti * | 2025 | Off The Meter (2025) |  | [Genius](https://genius.com/Ken-carson-playboi-carti-and-destroy-lonely-off-the-meter-lyrics) |
| rel_1039 | collaborative / featured_on | Destroy Lonely → Lil Uzi Vert * | 2023 | Like This (2023) |  | [Genius](https://genius.com/Ken-carson-like-this-lyrics) |
| rel_1040 | collaborative / featured_on | Playboi Carti * → Ken Carson | 2025 | Off The Meter (2025) |  | [Genius](https://genius.com/Ken-carson-playboi-carti-and-destroy-lonely-off-the-meter-lyrics) |
| rel_1041 | collaborative / featured_on | Lil Uzi Vert * → Ken Carson | 2026 | ghost (2026) |  | [Genius](https://genius.com/Ken-carson-and-lil-uzi-vert-ghost-lyrics) |
| rel_1042 | collaborative / featured_on | Young M.A * → Latto | 2019 | Thot Box (Remix) (2019) |  | [Genius](https://genius.com/Hitmaka-thot-box-remix-lyrics) |
| rel_1043 | collaborative / featured_on | Latto → Boosie Badazz * | 2019 | Nasty Nasty (2019) |  | [Genius](https://genius.com/Boosie-badazz-nasty-nasty-lyrics) |
| rel_1044 | collaborative / featured_on | Kenny Mason → JID * | 2022 | Dance Now (2022) | ♪ | [Genius](https://genius.com/Jid-and-kenny-mason-dance-now-lyrics) |
| rel_1045 | collaborative / featured_on | Kenny Mason → J. Cole * | 2022 | Stick (2022) | ♪ | [Genius](https://genius.com/Dreamville-j-cole-and-jid-stick-lyrics) |
| rel_1046 | collaborative / featured_on | Don Toliver → Travis Scott * | 2018 | CAN’T SAY (2018) | ♪ | [Genius](https://genius.com/Travis-scott-cant-say-lyrics) |
| rel_1047 | collaborative / featured_on | Don Toliver → Kanye West * | 2021 | Moon (2021) | ♪ | [Genius](https://genius.com/Kanye-west-moon-lyrics) |
| rel_1048 | collaborative / featured_on | Sheck Wes → Travis Scott * | 2018 | NO BYSTANDERS (2018) | ♪ | [Genius](https://genius.com/Travis-scott-no-bystanders-lyrics) |
| rel_1049 | collaborative / featured_on | Sheck Wes → Juice WRLD * | 2018 | NO BYSTANDERS (2018) |  | [Genius](https://genius.com/Travis-scott-no-bystanders-lyrics) |
| rel_1050 | collaborative / featured_on | Megan Thee Stallion → Cardi B * | 2020 | WAP (2020) | ♪ | [Genius](https://genius.com/Cardi-b-wap-lyrics) |
| rel_1051 | collaborative / featured_on | Nicki Minaj * → Megan Thee Stallion | 2019 | Hot Girl Summer (2019) | ♪ | [Genius](https://genius.com/Megan-thee-stallion-hot-girl-summer-lyrics) |
| rel_1052 | collaborative / featured_on | Cardi B * → Lil Nas X | 2019 | Rodeo (2019) |  | [Genius](https://genius.com/Lil-nas-x-and-cardi-b-rodeo-lyrics) |
| rel_1053 | collaborative / featured_on | Young Thug * → Lil Nas X | 2019 | Old Town Road (Young Thug & Mason Ramsey Remix) (2019) |  | [Genius](https://genius.com/Lil-nas-x-old-town-road-young-thug-and-mason-ramsey-remix-lyrics) |
| rel_1054 | collaborative / featured_on | Yeat → Drake * | 2023 | IDGAF (2023) | ♪ | [Genius](https://genius.com/Drake-idgaf-lyrics) |
| rel_1055 | collaborative / featured_on | Lil Uzi Vert * → Yeat | 2022 | Flawlëss (2022) | ♪ | [Genius](https://genius.com/Yeat-flawless-lyrics) |
| rel_1056 | collaborative / featured_on | SZA * → Doja Cat | 2021 | Kiss Me More (2021) | ♪ | [Genius](https://genius.com/Doja-cat-kiss-me-more-lyrics) |
| rel_1057 | collaborative / featured_on | Nicki Minaj * → Doja Cat | 2020 | Say So (Remix) (2020) |  | [Genius](https://genius.com/Doja-cat-say-so-remix-lyrics) |
| rel_1058 | collaborative / featured_on | Trina * → Saweetie | 2019 | Bitch From Da Souf (Remix) (2019) |  | [Genius](https://genius.com/Latto-saweetie-and-trina-bitch-from-da-souf-remix-lyrics) |
| rel_1059 | collaborative / featured_on | Post Malone * → Saweetie | 2020 | Tap In (Remix) (2020) |  | [Genius](https://genius.com/Saweetie-tap-in-remix-lyrics) |
| rel_1060 | collaborative / featured_on | Rico Nasty → Denzel Curry * | 2022 | Ain’t No Way (2022) |  | [Genius](https://genius.com/Denzel-curry-aint-no-way-lyrics) |
| rel_1061 | collaborative / featured_on | JID * → Rico Nasty | 2022 | Ain’t No Way (2022) |  | [Genius](https://genius.com/Denzel-curry-aint-no-way-lyrics) |
| rel_1062 | collaborative / featured_on | SZA * → Flo Milli | 2024 | Never Lose Me (SZA & Cardi B Remix) (2024) |  | [Genius](https://genius.com/Flo-milli-never-lose-me-sza-and-cardi-b-remix-lyrics) |
| rel_1063 | collaborative / featured_on | Cardi B * → Flo Milli | 2024 | Never Lose Me (SZA & Cardi B Remix) (2024) |  | [Genius](https://genius.com/Flo-milli-never-lose-me-sza-and-cardi-b-remix-lyrics) |
| rel_1064 | collaborative / featured_on | Sexyy Red → Drake * | 2023 | Rich Baby Daddy (2023) | ♪ | [Genius](https://genius.com/Drake-rich-baby-daddy-lyrics) |
| rel_1065 | collaborative / featured_on | Nicki Minaj * → Sexyy Red | 2023 | Pound Town 2 (2023) | ♪ | [Genius](https://genius.com/Sexyy-red-nicki-minaj-and-tay-keith-pound-town-2-lyrics) |
| rel_1066 | collaborative / featured_on | JPEGMafia → Denzel Curry * | 2018 | VENGEANCE \| VENGEANCE (2018) |  | [Genius](https://genius.com/Denzel-curry-vengeance-vengeance-lyrics) |
| rel_1067 | collaborative / featured_on | Vince Staples * → JPEGMafia | 2024 | New Black History (2024) |  | [Genius](https://genius.com/Jpegmafia-new-black-history-lyrics) |
| rel_1068 | collaborative / featured_on | MIKE → Earl Sweatshirt * | 2023 | Sentry (2023) |  | [Genius](https://genius.com/Earl-sweatshirt-and-the-alchemist-sentry-lyrics) |
| rel_1069 | collaborative / featured_on | MIKE → The Alchemist * | 2023 | Sentry (2023) |  | [Genius](https://genius.com/Earl-sweatshirt-and-the-alchemist-sentry-lyrics) |
| rel_1070 | collaborative / featured_on | Navy Blue → Earl Sweatshirt * | 2018 | The Mint (2018) |  | [Genius](https://genius.com/Earl-sweatshirt-the-mint-lyrics) |
| rel_1071 | collaborative / featured_on | Navy Blue → The Alchemist * | 2021 | Nobles (2021) |  | [Genius](https://genius.com/The-alchemist-nobles-lyrics) |
| rel_1072 | collaborative / featured_on | Tierra Whack → Lil Yachty * | 2020 | T.D (2020) | ♪ | [Genius](https://genius.com/Lil-yachty-and-tierra-whack-td-lyrics) |
| rel_1073 | collaborative / featured_on | A$AP Rocky * → Tierra Whack | 2020 | T.D (2020) | ♪ | [Genius](https://genius.com/Lil-yachty-and-tierra-whack-td-lyrics) |
| rel_1074 | collaborative / featured_on | Jack Harlow → Lil Nas X | 2021 | INDUSTRY BABY (2021) | ♪ | [Genius](https://genius.com/Lil-nas-x-and-jack-harlow-industry-baby-lyrics) |
| rel_1075 | collaborative / featured_on | DaBaby → Jack Harlow | 2020 | WHATS POPPIN (Remix) (2020) | ♪ | [Genius](https://genius.com/Jack-harlow-whats-poppin-remix-lyrics) |
| rel_1076 | collaborative / featured_on | Don Toliver → Gunna | 2020 | Lemonade (2020) | ♪ | [Genius](https://genius.com/Internet-money-gunna-and-don-toliver-lemonade-lyrics) |
| rel_1077 | collaborative / featured_on | Lil Reese → Chief Keef | 2012 | I Don’t Like (2012) | ♪ | [Genius](https://genius.com/Chief-keef-i-dont-like-lyrics) |
| rel_1078 | collaborative / featured_on | Sexyy Red → GloRilla | 2024 | Sticky (2024) |  | [Genius](https://genius.com/Tyler-the-creator-sticky-lyrics) |
| rel_1079 | collaborative / featured_on | Moneybagg Yo → DaBaby | 2019 | TOES (2019) | ♪ | [Genius](https://genius.com/Dababy-toes-lyrics) |
| rel_1080 | collaborative / featured_on | City Girls → DaBaby | 2020 | Said Sum (Remix) (2020) |  | [Genius](https://genius.com/Moneybagg-yo-said-sum-remix-lyrics) |
| rel_1081 | collaborative / featured_on | City Girls → Moneybagg Yo | 2019 | 4 da Moment (2019) | ♪ | [Genius](https://genius.com/Moneybagg-yo-4-da-moment-lyrics) |
| rel_1082 | collaborative / featured_on | Saba → Smino | 2019 | Sacrifices (2019) |  | [Genius](https://genius.com/Dreamville-earthgang-and-j-cole-sacrifices-lyrics) |
| rel_1083 | collaborative / featured_on | Lil Durk → G Herbo | 2020 | Party in Heaven (2020) | ♪ | [Genius](https://genius.com/G-herbo-party-in-heaven-lyrics) |
| rel_1084 | collaborative / featured_on | Lil Tjay → Polo G | 2019 | Pop Out (2019) |  | [Genius](https://genius.com/Polo-g-pop-out-lyrics) |
| rel_1085 | collaborative / featured_on | Doja Cat → Megan Thee Stallion | 2021 | 34+35 (Remix) (2021) |  | [Genius](https://genius.com/Ariana-grande-34-35-remix-lyrics) |
| rel_1086 | collaborative / featured_on | Rico Nasty → Doja Cat | 2019 | Tia Tamera (2019) | ♪ | [Genius](https://genius.com/Doja-cat-tia-tamera-lyrics) |
| rel_1087 | collaborative / featured_on | Doja Cat → Saweetie | 2021 | Best Friend (2021) | ♪ | [Genius](https://genius.com/Saweetie-best-friend-lyrics) |
| rel_1088 | collaborative / featured_on | Polo G → Lil Durk | 2020 | 3 Headed Goat (2020) | ♪ | [Genius](https://genius.com/Lil-durk-3-headed-goat-lyrics) |
| rel_1089 | collaborative / featured_on | Lil Durk → King Von | 2022 | Evil Twins (2022) | ♪ | [Genius](https://genius.com/King-von-evil-twins-lyrics) |
| rel_1090 | collaborative / featured_on | Tee Grizzley → 42 Dugg | 2019 | MWBL (2019) | ♪ | [Genius](https://genius.com/42-dugg-mwbl-lyrics) |
| rel_1091 | collaborative / featured_on | 42 Dugg → Sada Baby | 2020 | Tap In (2020) |  | [Genius](https://genius.com/Dej-loaf-tap-in-lyrics) |
| rel_1092 | collaborative / featured_on | Sada Baby → Tee Grizzley | 2018 | Game (2018) |  | [Genius](https://genius.com/Only-the-family-game-lyrics) |
| rel_1093 | collaborative / featured_on | Bobby Shmurda → Rowdy Rebel | 2014 | Computers (2014) | ♪ | [Genius](https://genius.com/Rowdy-rebel-computers-lyrics) |
| rel_1094 | collaborative / featured_on | Megan Thee Stallion → GloRilla | 2024 | Wanna Be (2024) |  | [Genius](https://genius.com/Glorilla-and-megan-thee-stallion-wanna-be-lyrics) |
| rel_1095 | collaborative / featured_on | Saweetie → City Girls | 2019 | Come On (2019) | ♪ | [Genius](https://genius.com/Quality-control-city-girls-and-saweetie-come-on-lyrics) |
| rel_1096 | collaborative / featured_on | Polo G → King Von | 2020 | How I Rock (2020) |  | [Genius](https://genius.com/King-von-how-i-rock-lyrics) |
| rel_1097 | collaborative / featured_on | Fivio Foreign → Lil Tjay | 2021 | Headshot (2021) | ♪ | [Genius](https://genius.com/Lil-tjay-polo-g-and-fivio-foreign-headshot-lyrics) |
| rel_1098 | collaborative / featured_on | Noname → Smino | 2017 | Amphetamine (2017) | ♪ | [Genius](https://genius.com/Smino-amphetamine-lyrics) |
| rel_1099 | collaborative / featured_on | Kenny Mason → Sheck Wes | 2022 | Stick (2022) | ♪ | [Genius](https://genius.com/Dreamville-j-cole-and-jid-stick-lyrics) |
| rel_1100 | collaborative / featured_on | Saweetie → Latto | 2019 | Bitch From Da Souf (Remix) (2019) |  | [Genius](https://genius.com/Latto-saweetie-and-trina-bitch-from-da-souf-remix-lyrics) |
| rel_1101 | collaborative / featured_on | Saba → Noname | 2016 | Shadow Man (2016) |  | [Genius](https://genius.com/Noname-shadow-man-lyrics) |
| rel_1102 | collaborative / featured_on | Megan Thee Stallion → Moneybagg Yo | 2019 | All Dat (2019) | ♪ | [Genius](https://genius.com/Moneybagg-yo-and-megan-thee-stallion-all-dat-lyrics) |
| rel_1103 | collaborative / featured_on | Don Toliver → Sheck Wes | 2025 | 2000 EXCURSION (2025) |  | [Genius](https://genius.com/Travis-scott-sheck-wes-and-don-toliver-2000-excursion-lyrics) |
| rel_1104 | collaborative / featured_on | Key Glock → Young Dolph | 2018 | Major (2018) | ♪ | [Genius](https://genius.com/Young-dolph-major-lyrics) |
| rel_1105 | collaborative / featured_on | Danny Brown → JPEGMafia | 2023 | Lean Beef Patty (2023) |  | [Genius](https://genius.com/Jpegmafia-and-danny-brown-lean-beef-patty-lyrics) |
| rel_1106 | collaborative / featured_on | Fivio Foreign → King Von | 2020 | I Am What I Am (2020) |  | [Genius](https://genius.com/King-von-i-am-what-i-am-lyrics) |
| rel_1107 | collaborative / featured_on | Ken Carson → Destroy Lonely | 2022 | VETERAN (2022) |  | [Genius](https://genius.com/Destroy-lonely-veteran-lyrics) |
| rel_1108 | collaborative / featured_on | Chief Keef → Fredo Santana | 2012 | My Lil’ Niggaz (2012) |  | [Genius](https://genius.com/Fredo-santana-my-lil-niggaz-lyrics) |
| rel_1109 | collaborative / featured_on | Lil Reese → Fredo Santana | 2012 | My Lil’ Niggaz (2012) |  | [Genius](https://genius.com/Fredo-santana-my-lil-niggaz-lyrics) |
| rel_1110 | collaborative / featured_on | Chief Keef → G Herbo | 2018 | Catch Up (2018) | ♪ | [Genius](https://genius.com/G-herbo-and-southside-catch-up-lyrics) |
| rel_1111 | collaborative / featured_on | Yeat → Don Toliver | 2026 | Rendezvous (2026) | ♪ | [Genius](https://genius.com/Don-toliver-rendezvous-lyrics) |
| rel_1112 | collaborative / featured_on | Kay Flock → Fivio Foreign | 2021 | Not In The Mood (2021) |  | [Genius](https://genius.com/Lil-tjay-fivio-foreign-and-kay-flock-not-in-the-mood-lyrics) |
| rel_1113 | collaborative / featured_on | Kay Flock → Lil Tjay | 2021 | Not In The Mood (2021) |  | [Genius](https://genius.com/Lil-tjay-fivio-foreign-and-kay-flock-not-in-the-mood-lyrics) |
| rel_1114 | collaborative / featured_on | Sexyy Red → Latto | 2026 | Need Luv 2 (2026) | ♪ | [Genius](https://genius.com/Latto-need-luv-2-lyrics) |
| rel_1115 | collaborative / featured_on | Lil Reese → G Herbo | 2014 | On My Soul (2014) |  | [Genius](https://genius.com/G-herbo-on-my-soul-lyrics) |
| rel_1116 | collaborative / featured_on | Gunna → Yeat | 2022 | Rackz got më (2022) | ♪ | [Genius](https://genius.com/Yeat-rackz-got-me-lyrics) |
| rel_1117 | collaborative / featured_on | Gunna → Lil Keed | 2019 | Anybody (2019) |  | [Genius](https://genius.com/Lil-keed-anybody-lyrics) |
| rel_1118 | collaborative / featured_on | Noname → Mick Jenkins | 2016 | Angles (2016) |  | [Genius](https://genius.com/Mick-jenkins-angles-lyrics) |
| rel_1119 | collaborative / featured_on | Latto → GloRilla | 2024 | PROCEDURE (2024) | ♪ | [Genius](https://genius.com/Glorilla-and-latto-procedure-lyrics) |
| rel_1120 | collaborative / featured_on | Vic Mensa → Mick Jenkins | 2013 | Cross Roads (2013) |  | [Genius](https://genius.com/Mick-jenkins-cross-roads-lyrics) |
| rel_1121 | collaborative / featured_on | NBA YoungBoy → Yeat | 2023 | Shmunk (2023) | ♪ | [Genius](https://genius.com/Yeat-shmunk-lyrics) |
| rel_1122 | collaborative / featured_on | 42 Dugg → Babyface Ray | 2023 | Ron Artest (2023) |  | [Genius](https://genius.com/Babyface-ray-and-42-dugg-ron-artest-lyrics) |
| rel_1123 | collaborative / featured_on | Jack Harlow → Rod Wave | 2022 | Yungen (2022) |  | [Genius](https://genius.com/Rod-wave-yungen-lyrics) |
| rel_1124 | collaborative / featured_on | Rod Wave → NBA YoungBoy | 2023 | Better Than Ever (2023) | ♪ | [Genius](https://genius.com/Youngboy-never-broke-again-and-rod-wave-better-than-ever-lyrics) |
| rel_1125 | collaborative / featured_on | Babyface Ray → Sada Baby | 2021 | Captain Crunch (2021) | ♪ | [Genius](https://genius.com/Trippie-redd-sada-baby-and-icewear-vezzo-captain-crunch-lyrics) |
| rel_1126 | collaborative / featured_on | Key Glock → Sexyy Red | 2026 | Hang Wit a Bad Bitch (2026) |  | [Genius](https://genius.com/Sexyy-red-and-key-glock-hang-wit-a-bad-bitch-lyrics) |
| rel_1127 | collaborative / featured_on | Mick Jenkins → Saba | 2018 | Stay Right Here (2018) |  | [Genius](https://genius.com/Saba-stay-right-here-lyrics) |
| rel_1128 | collaborative / featured_on | Joey Purp → Vic Mensa | 2013 | Fear & Doubt (2013) |  | [Genius](https://genius.com/Vic-mensa-fear-and-doubt-lyrics) |
| rel_1129 | collaborative / featured_on | MIKE → Danny Brown | 2023 | Celibate (2023) | ♪ | [Genius](https://genius.com/Danny-brown-celibate-lyrics) |
| rel_1130 | collaborative / featured_on | Flo Milli → Rico Nasty | 2021 | Money (2021) | ♪ | [Genius](https://genius.com/Rico-nasty-money-lyrics) |
| rel_1131 | collaborative / featured_on | Rod Wave → Tee Grizzley | 2025 | Voicemail (2025) | ♪ | [Genius](https://genius.com/Tee-grizzley-voicemail-lyrics) |
| rel_1132 | collaborative / featured_on | Rowdy Rebel → Desiigner | 2014 | Danny DeVito (2014) |  | [Genius](https://genius.com/Phresher-danny-devito-lyrics) |
| rel_1133 | collaborative / featured_on | Babyface Ray → Flo Milli | 2022 | Hottie (2022) | ♪ | [Genius](https://genius.com/Flo-milli-hottie-lyrics) |
| rel_1134 | collaborative / featured_on | Rowdy Rebel → Sheff G | 2022 | Kiss Ya Neck (2022) | ♪ | [Genius](https://genius.com/Sheff-g-kiss-ya-neck-lyrics) |
| rel_1135 | collaborative / featured_on | Navy Blue → MIKE | 2018 | Like My Mama (2018) |  | [Genius](https://genius.com/Mike-like-my-mama-lyrics) |
| rel_1136 | collaborative / featured_on | Kenny Mason → Smino | 2025 | No Syringe (2025) |  | [Genius](https://genius.com/Umair-smino-kenny-mason-and-loose-threads-no-syringe-lyrics) |

## Crews

Crew ids don't match any artist id, so none turns into a hub plate.

| Crew id | Name | Members | Source |
|---|---|---|---|
| otf (new) | Only the Family | lil-durk, king-von | [Wikipedia](https://en.wikipedia.org/wiki/Lil_Durk) [Wikipedia](https://en.wikipedia.org/wiki/King_Von) |
| glory-boyz (new) | Glory Boyz Entertainment | chief-keef, lil-reese | [Wikipedia](https://en.wikipedia.org/wiki/Chief_Keef) |
| gs9 (new) | GS9 | bobby-shmurda, rowdy-rebel | [Wikipedia](https://en.wikipedia.org/wiki/Rowdy_Rebel) [Wikipedia](https://en.wikipedia.org/wiki/Bobby_Shmurda) |
| paper-route-empire (new) | Paper Route Empire | young-dolph, key-glock | [Wikipedia](https://en.wikipedia.org/wiki/Young_Dolph) [Wikipedia](https://en.wikipedia.org/wiki/Key_Glock) |
| opium (new) | Opium | playboi-carti, ken-carson, destroy-lonely | [Wikipedia](https://en.wikipedia.org/wiki/Ken_Carson) [Wikipedia](https://en.wikipedia.org/wiki/Destroy_Lonely) |
| cactus-jack (new) | Cactus Jack Records | travis-scott, don-toliver, sheck-wes | [Wikipedia](https://en.wikipedia.org/wiki/Don_Toliver) [Wikipedia](https://en.wikipedia.org/wiki/Sheck_Wes) |
| cmg (new) | Collective Music Group (CMG) | moneybagg-yo, glorilla, 42-dugg | [Wikipedia](https://en.wikipedia.org/wiki/Moneybagg_Yo) [Wikipedia](https://en.wikipedia.org/wiki/GloRilla) [Wikipedia](https://en.wikipedia.org/wiki/42_Dugg) |
| savemoney (new) | Savemoney | joey-purp, vic-mensa | [Wikipedia](https://en.wikipedia.org/wiki/Joey_Purp) [Wikipedia](https://en.wikipedia.org/wiki/Vic_Mensa) |
| ghetto-sage (new) | Ghetto Sage | noname, smino, saba | [Wikipedia](https://en.wikipedia.org/wiki/Noname_(rapper)) [Wikipedia](https://en.wikipedia.org/wiki/Smino) |
| good-music (existing, extended) | GOOD Music | + desiigner, sheck-wes | [Wikipedia](https://en.wikipedia.org/wiki/Desiigner) [Wikipedia](https://en.wikipedia.org/wiki/Sheck_Wes) |
| young-stoner-life (existing, extended) | Young Stoner Life | + gunna, lil-keed | [Wikipedia](https://en.wikipedia.org/wiki/Gunna_(rapper)) [Wikipedia](https://en.wikipedia.org/wiki/Lil_Keed) |

## Audio

I ran a copy of `scripts/fetch-audio.js` (only its graph path changed) on a temporary graph holding just the 175 new collaborations, so no existing relationship could be touched. The strict classifier was used, and each pass's own match was hand-checked.

- **Raw result:** US pass 121 found / 49 not found / 5 skipped; GB pass 88 found / 61 not found / 5 skipped / 21 other recording (skipped by the one-recording rule).
- **Skipped as descriptions** (titles with "&" or "and"): 5 per pass, so no preview.

**Kept: 93 previews** (72 with US and GB, 21 US only).
- Edited and clean versions accepted, as in batches 1 and 2: "I Don't Like (feat. Lil Reese) [Edited Version]".
- iTunes credits only the lead artist on many (e.g. "3 Headed Goat (feat. Lil Baby & Polo G)" by Lil Durk); the song is right.

**Rejected: 27 matches**
- **Instrumentals (2):** rel_1025 NO SECURITY (feat. Babyface Ray) [Instrumental]; rel_1071 Nobles (Instrumental).
- **Wrong version (7):** rel_996 "Hot Nigga (Remix)" matched "Hot Boy"; rel_997 "Hot Nigga (Remix)" matched "Hot Boy"; rel_1000 "My Way (Remix)" matched "My Way (feat. Monty)"; rel_1057 "Say So (Remix)" matched "Say So (Jax Jones Midnight Snack Remix)"; rel_1059 "Tap In (Remix)" matched "Tap In"; rel_1094 "Wanna Be" matched "Wanna Be (Remix)"; rel_1100 "Bitch From Da Souf (Remix)" matched "B*tch From Da Souf".
- **Wrong songs (17):** rel_972 "Us" matched "Aston Martin Music (feat. Drake & Chrisette Michele)" by Rick Ross; rel_984 "Grown Ass Kid" matched "Grown Ass Woman" by Kiss the Tiger; rel_1037 "Heavy Metal" matched "The End (feat. BABYMETAL)" by Lil Uzi Vert; rel_1042 "Thot Box (Remix)" matched "Big Energy (Remix) [feat. DJ Khaled]" by Latto & Mariah Carey; rel_1115 "On My Soul" matched "My Soul" by G Herbo; rel_1126 "Hang Wit a Bad Bitch" matched "Bitch" by Meredith Brooks; rel_1135 "Like My Mama" matched "MAMA" by The Neighborhood Kids & Mike Holmes; rel_978 "Lost" matched Lost by Bailey Zimmerman & The Kid LAROI; rel_982 "Cocoa Butter Kisses" matched Cocoa Butter Kisses by The Big Sip; rel_986 "GIRLS @" matched GIRLS by The Kid LAROI; rel_1011 "WUSYANAME" matched Wusyaname by DJ Youngboy; rel_1032 "Twerk" matched Twerkulator (a different City Girls song); rel_1043 "Nasty Nasty" matched Nasty (feat. Rubi Rose) by Rich The Kid, Flo Milli & Latto; rel_1068 "Sentry" matched Sentry Men by Mike Molaro; rel_1069 "Sentry" matched Sentry Men by Mike Molaro; rel_1084 "Pop Out" matched Pop Out by Lil Baby & Nardo Wick; rel_973 "Us" matched US (Edited Version): Lil Reese's solo original, not the version with Drake.

- **Dropped after review (1):** rel_1016 "No Luv". Genius has the album track on So Icy Gang, Vol. 1 (2020-08-14) led by K Shiday & Enchanting; the iTunes match is a single by Enchanting & Gucci Mane (2020-08-13) without K Shiday, so it may be a different version. No preview beats a wrong one.

**Not found in either pass: 55.** Those rows simply have no ▶ button.

## Left out or not verified

**Artists:** none left out. All 56 from the Phase 0 list are in; cuts/swaps were "none".

**How collaborations were chosen.** For each new artist, up to 2 links to existing artists (the plan's expected links first, then the most-viewed shared song on Genius), then links between new artists, at most 3 per artist, by the most-viewed shared song. Every song was checked on its Genius song page (`/songs/:id`): both artists credited as lead or featured artist, a release date, and not a cypher, snippet, demo, live or leaked version. A remix was used only when no original credited both. Producer credits were not used in this batch (performer credits only).

**Expected link from the plan not added:** City Girls → Drake. Their part on "In My Feelings" is uncredited (Wikipedia: "an uncredited feature"), so Genius doesn't list them on it and there is nothing to verify.

**Existing-artist candidates with no verifiable released song** (fallbacks the selection tried after its first picks; no edge): Sheff G–Pop Smoke, Key Glock–Playboi Carti, Sada Baby–Boldy James, Sada Baby–Eminem, Lil Nas X–XXXTentacion.

**Facts considered but not added:**
- **Fredo Santana in Glory Boyz:** his article lists guests as "Chief Keef, Peewee Longway and other members of Glory Boyz Entertainment", which doesn't say Fredo is one. He keeps the cousin link and two songs.
- **Smino and Denzel Curry:** "related to … Denzel Curry through the discovery of a shared uncle" doesn't say how they're related, so no cousin edge.
- **Young Dolph and Juice WRLD:** "a distant relative"; no familial subtype fits.
- **Saweetie and Quavo:** dating isn't a relationship type.
- **DaBaby and Roc Nation:** a short-lived distribution deal for one mixtape, not a signing.
- **Major-label deals as crews** (Def Jam for Lil Durk, Lil Reese, Vic Mensa and Navy Blue; Interscope, Atlantic, Columbia, RCA, Republic, Epic, 300, Motown): a major-label contract isn't a crew. The existing def-jam crew is not extended.
- **Crews or labels with fewer than 2 graph members:** Quality Control (City Girls), Pivot Gang (Saba), Zero Fatigue and Zoink Gang (Smino), Free Nation (Mick Jenkins), Never Broke Again (NBA YoungBoy), Bread Gang (Moneybagg Yo), Generation Now (Jack Harlow), Hit House (Rod Wave), Kids These Days (Vic Mensa), Leather Corduroys (Joey Purp).
- **Label edges without a crew:** Grizzley Gang (Tee Grizzley → Sada Baby) and RichFish Records (Mase → Fivio Foreign) are one signing each, so they're an edge only.
- **People who aren't nodes:** Yo Gotti (CMG founder; the cmg crew has no head), Lil Gotit (Lil Keed's brother), I-20 (Destroy Lonely's father), Drea Smith (Smino's cousin), A-Trak and Fool's Gold (Danny Brown).

## Proposed corrections to existing data (not made)

**Midwest region** (birthplaces from Wikidata P19, checked against the Wikipedia article):
- **freddie-gibbs: West Coast → Midwest.** Recommended. "Fredrick Jamal Tipton was born June 14, 1982, in Gary, Indiana"; he started rapping with a Gary crew ([Wikipedia](https://en.wikipedia.org/wiki/Freddie_Gibbs)).
- Considered, not recommended: metro-boomin (born in St. Louis, but "moved to Atlanta" and built his career there; South fits), babyface (born in Indianapolis; career in Los Angeles and Atlanta), sza (Wikidata gives St. Louis as birthplace, but "She grew up in Maplewood, New Jersey").

**City regions** (not Midwest, but the existing Chicago region fits better):
- **lupe-fiasco: East Coast → Chicago.** "Born and raised in Chicago" ([Wikipedia](https://en.wikipedia.org/wiki/Lupe_Fiasco)).
- **omen: East Coast → Chicago.** His tour reached "his Hometown Chicago" ([Wikipedia](https://en.wikipedia.org/wiki/Omen_(musician))).
- **lance-skiiiwalker: West Coast → Chicago.** "an American singer and record producer from Chicago, Illinois" ([Wikipedia](https://en.wikipedia.org/wiki/Lance_Skiiiwalker)). West Coast is defensible through TDE.
- da-brat: South → Chicago is optional. "Born and raised in Chicago", but she signed with Atlanta's So So Def, which may be why she is South ([Wikipedia](https://en.wikipedia.org/wiki/Da_Brat)).
- Kept as they are: earl-sweatshirt (born in Chicago, raised in Los Angeles) and smokepurpp (born in Chicago, moved to Miami at three).

**Bios:**
- **sza:** replace the bio with the Wikipedia intro. The current text isn't a Wikipedia extract and says SOS "held the #1 rap album chart for 10+ consecutive weeks — first woman to do so"; the article doesn't say that ([Wikipedia](https://en.wikipedia.org/wiki/SZA)).
- More broadly, 134 of the original artists have hand-written bios rather than Wikipedia extracts (dr-dre, drake, scarface, q-tip, …). They're not wrong as a rule, but they aren't sourced; a later pass could replace them.

## Flags

- **Region vs the plan:** Smino and Sexyy Red are Midwest (both born in St. Louis; Smino calls it his hometown), not Chicago and South.
- **Mentorship direction:** two signings point from a slightly younger label head to an older signee. Tee Grizzley (born 1994) → Sada Baby (born 1992), and Lil Baby (born December 1994) → 42 Dugg (born November 1994). Both heads were already established when they signed them, which is the "established" half of the rule.
- **Several links between one pair:** 18 pairs have a signing, crew or family link plus a song (e.g. Lil Durk → King Von: signed to OTF, and "Evil Twins"). Young Dolph–Key Glock has three: signed, cousins by marriage, and "Major".
- **Remixes (16 links):** used where the remix is the credited collaboration (e.g. "Hot Nigga (Remix)" with Fabolous and Jadakiss; "WHATS POPPIN (Remix)"; "Say So (Remix)" with Nicki Minaj).
- **Released this year:** 4 songs are dated 2026 ("ghost", "Rendezvous", "Need Luv 2", "Hang Wit a Bad Bitch").
- **Genius names:** NBA YoungBoy is "YoungBoy Never Broke Again" on Genius, stored as `metadata.geniusName`. MIKE's name is generic, but the 🎤 route finds the right MIKE ("Sentry", "allstar" with Earl Sweatshirt; tested).
- **Wikidata quirk:** Lil Keed's Wikidata description reads "(2005–2026)", but the article gives 1998–2022. The item is the right one (the article links to it); the bio follows Wikipedia.
- **Size:** 398 artists (396 drawn) and 1,100 relationships, up from 342 and 902.
