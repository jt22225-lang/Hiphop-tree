# Expansion batch 5: pioneers (80s), women in hip-hop, producers

Prepared 2026-12-27. Graph: 490 artists, 1418 relationships, 83 crews (live before this batch: 442 / 1265 / 74). New: 48 artists, 153 relationships (rel_1306–rel_1458: 34 structural, 119 songs, of which 47 are producer credits), 9 new crews, 4 existing crews extended. Every source below was fetched in this session. **Nothing is committed**: the batch is in the local `hiphop-tree-backend/graph.json` only, as a textual insertion (`git diff --diff-algorithm=patience` shows additions only, apart from the 4 last crew members that gained a comma).

## Approved 2026-12-27, with these changes

- **Seven sample and rap-over producer credits stay out** (see Rejected).
- **Biz Markie stays in the Juice Crew.** The [Juice Crew](https://en.wikipedia.org/wiki/Juice_Crew) article names him: "The Juice Crew began to expand around this time, most notably with the inclusion of two high school friends from Brooklyn: rapper Big Daddy Kane and "human beatbox" Biz Markie."
- **No I.D. and Just Blaze keep their crew links, labelled by role.** Crews can now carry `roles: { memberId: "role" }`, shown on the member's sidebar badge and checked by `validate-graph.js` (the id must be a member). GOOD Music: no-id "Label president (2008–2011)". Roc-A-Fella: just-blaze "In-house producer (early 2000s)". rel_1337 already reads "In-house producer for Roc-A-Fella Records".
- **Kept as proposed:** the regions, 40's id `noah-40-shebib`, and both same-age signings.
- **Karriem Riggins:** one audit exception (`REVIEWED_DESCRIPTION_EXCEPTIONS`); `drummer` is not added to the keywords. The audit now passes.
- **`/api/wiki-bio`** answers with the stored bio (source "stored") when Wikipedia returns 503, instead of passing the 503 on.
- **Producer ring:** `src/producer-ids.js` is unchanged; no ring producers were added in this batch.

## Gate (raw, before approval)

```
$ npm run validate
✓ JSON parsing successful
✓ Artist IDs unique (490 artists)
✓ Relationship IDs unique (1418 relationships)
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

Total artists with metadata.wikipediaUrl: 482

Checking batch 1 (50 pages)...
Checking batch 2 (50 pages)...
Checking batch 3 (50 pages)...
Checking batch 4 (50 pages)...
Checking batch 5 (50 pages)...
Checking batch 6 (50 pages)...
Checking batch 7 (50 pages)...
Checking batch 8 (50 pages)...
Checking batch 9 (50 pages)...
Checking batch 10 (32 pages)...

⚠️  Found 1 issue(s):

  karriem-riggins (Karriem Riggins): wikidataId Q6373370 ("Karriem Riggins") description has no music keyword: "American drummer"
(exit 1)
```

The one audit issue is a keyword gap, not a wrong item. Q6373370 is a human (P31 = Q5) whose English sitelink is "Karriem Riggins", the stored article. Its description, "American drummer", has none of the audit's music keywords. **Proposed (not made):** add `drummer` to `DESCRIPTION_KEYWORDS` in `scripts/audit-wikipedia.js`. The audio pass ran after the audit and changed only `audio_metadata`; validate was re-run afterwards (output above).

## Artists

Bios are the Wikipedia intro (lead section, plain text), with birth dates, pronunciations and native-script names removed in brackets only. No hand-written text. Weight follows the convention (2–3 links → 1, 4–5 → 2, 6+ → 4).

| # | id | Name | Era | Region | Role | Weight | Links | Wikipedia | Wikidata (short description) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | run-dmc | Run-DMC | 80s | East Coast | — | 2 | 4 | [Run-DMC](https://en.wikipedia.org/wiki/Run-DMC) | Q159351: American hip-hop group |
| 2 | grandmaster-flash | Grandmaster Flash | 80s | East Coast | producer | 2 | 5 | [Grandmaster Flash](https://en.wikipedia.org/wiki/Grandmaster_Flash) | Q506900: American DJ (born 1957) |
| 3 | melle-mel | Melle Mel | 80s | East Coast | rapper | 2 | 4 | [Melle Mel](https://en.wikipedia.org/wiki/Melle_Mel) | Q64549: American rapper (born 1961) |
| 4 | kurtis-blow | Kurtis Blow | 80s | East Coast | rapper | 1 | 3 | [Kurtis Blow](https://en.wikipedia.org/wiki/Kurtis_Blow) | Q961447: American rapper (born 1959) |
| 5 | afrika-bambaataa | Afrika Bambaataa | 80s | East Coast | producer | 2 | 4 | [Afrika Bambaataa](https://en.wikipedia.org/wiki/Afrika_Bambaataa) | Q316872: American DJ, rapper and producer (1957–2026) |
| 6 | kool-moe-dee | Kool Moe Dee | 80s | East Coast | rapper | 1 | 3 | [Kool Moe Dee](https://en.wikipedia.org/wiki/Kool_Moe_Dee) | Q2560145: American rapper (born 1962) |
| 7 | biz-markie | Biz Markie | 80s | East Coast | rapper | 2 | 4 | [Biz Markie](https://en.wikipedia.org/wiki/Biz_Markie) | Q505882: American rapper and singer (1964–2021) |
| 8 | kool-g-rap | Kool G Rap | 80s | East Coast | rapper | 2 | 5 | [Kool G Rap](https://en.wikipedia.org/wiki/Kool_G_Rap) | Q554168: American rapper (born 1968) |
| 9 | roxanne-shante | Roxanne Shanté | 80s | East Coast | rapper | 2 | 5 | [Roxanne Shante](https://en.wikipedia.org/wiki/Roxanne_Shante) | Q274018: American rapper (born 1970) |
| 10 | masta-ace | Masta Ace | 80s | East Coast | rapper | 4 | 6 | [Masta Ace](https://en.wikipedia.org/wiki/Masta_Ace) | Q592381: American rapper (born 1966) |
| 11 | mc-lyte | MC Lyte | 80s | East Coast | rapper | 2 | 5 | [MC Lyte](https://en.wikipedia.org/wiki/MC_Lyte) | Q455292: American rapper (born 1970) |
| 12 | salt-n-pepa | Salt-N-Pepa | 80s | East Coast | — | 1 | 2 | [Salt-N-Pepa](https://en.wikipedia.org/wiki/Salt-N-Pepa) | Q1545961: American girl group |
| 13 | queen-latifah | Queen Latifah | 80s | East Coast | rapper | 2 | 5 | [Queen Latifah](https://en.wikipedia.org/wiki/Queen_Latifah) | Q1112005: American rapper and actress (born 1970) |
| 14 | kool-keith | Kool Keith | 80s | East Coast | rapper | 2 | 4 | [Kool Keith](https://en.wikipedia.org/wiki/Kool_Keith) | Q1783775: American rapper and producer (born 1963) |
| 15 | prince-paul | Prince Paul | 80s | East Coast | producer | 4 | 6 | [Prince Paul (producer)](https://en.wikipedia.org/wiki/Prince_Paul_(producer)) | Q34269: American record producer and DJ |
| 16 | jungle-brothers | Jungle Brothers | 80s | East Coast | — | 1 | 3 | [Jungle Brothers](https://en.wikipedia.org/wiki/Jungle_Brothers) | Q42023: American hip hop trio |
| 17 | doug-e-fresh | Doug E. Fresh | 80s | East Coast | rapper | 2 | 4 | [Doug E. Fresh](https://en.wikipedia.org/wiki/Doug_E._Fresh) | Q269645: Barbadian-American rapper (born 1966) |
| 18 | heavy-d | Heavy D | 80s | East Coast | rapper | 2 | 4 | [Heavy D](https://en.wikipedia.org/wiki/Heavy_D) | Q450714: American musician and actor (1967–2011) |
| 19 | lauryn-hill | Lauryn Hill | 90s | East Coast | rapper | 2 | 5 | [Lauryn Hill](https://en.wikipedia.org/wiki/Lauryn_Hill) | Q214226: American rapper (born 1975) |
| 20 | fugees | Fugees | 90s | East Coast | — | 2 | 4 | [Fugees](https://en.wikipedia.org/wiki/Fugees) | Q159329: American hip-hop trio from New Jersey |
| 21 | wyclef-jean | Wyclef Jean | 90s | East Coast | rapper | 4 | 6 | [Wyclef Jean](https://en.wikipedia.org/wiki/Wyclef_Jean) | Q202663: Haitian rapper (born 1969) |
| 22 | remy-ma | Remy Ma | 2000s | East Coast | rapper | 4 | 6 | [Remy Ma](https://en.wikipedia.org/wiki/Remy_Ma) | Q275437: American rapper (born 1980) |
| 23 | rah-digga | Rah Digga | 90s | East Coast | rapper | 4 | 6 | [Rah Digga](https://en.wikipedia.org/wiki/Rah_Digga) | Q463621: American rapper (born 1974) |
| 24 | bahamadia | Bahamadia | 90s | East Coast | rapper | 2 | 5 | [Bahamadia](https://en.wikipedia.org/wiki/Bahamadia) | Q444961: American rapper and singer (born 1966) |
| 25 | yo-yo | Yo-Yo | 90s | West Coast | rapper | 4 | 6 | [Yo-Yo (rapper)](https://en.wikipedia.org/wiki/Yo-Yo_(rapper)) | Q4413399: American rapper and actress (born 1971) |
| 26 | rapsody | Rapsody | 2010s | South | rapper | 4 | 7 | [Rapsody](https://en.wikipedia.org/wiki/Rapsody) | Q7294351: American rapper (born 1983) |
| 27 | jean-grae | Jean Grae | 2000s | East Coast | rapper | 2 | 5 | [Jean Grae](https://en.wikipedia.org/wiki/Jean_Grae) | Q455304: South African-American musician and writer (born 1976) |
| 28 | monie-love | Monie Love | 80s | East Coast | rapper | 1 | 3 | [Monie Love](https://en.wikipedia.org/wiki/Monie_Love) | Q34084: British rapper (born 1970) |
| 29 | timbaland | Timbaland | 90s | South | producer | 1 | 2 | [Timbaland](https://en.wikipedia.org/wiki/Timbaland) | Q179257: American record producer (born 1972) |
| 30 | just-blaze | Just Blaze | 2000s | East Coast | producer | 1 | 3 | [Just Blaze](https://en.wikipedia.org/wiki/Just_Blaze) | Q956870: American record producer (born 1978) |
| 31 | no-id | No I.D. | 90s | Chicago | producer | 4 | 6 | [No I.D.](https://en.wikipedia.org/wiki/No_I.D.) | Q3342413: American record producer (born 1971) |
| 32 | dj-toomp | DJ Toomp | 2000s | Atlanta | producer | 1 | 2 | [DJ Toomp](https://en.wikipedia.org/wiki/DJ_Toomp) | Q741522: American record producer (born 1969) |
| 33 | zaytoven | Zaytoven | 2000s | Atlanta | producer | 1 | 3 | [Zaytoven](https://en.wikipedia.org/wiki/Zaytoven) | Q8067580: American record producer (born 1980) |
| 34 | lex-luger | Lex Luger | 2010s | South | producer | 1 | 3 | [Lex Luger (music producer)](https://en.wikipedia.org/wiki/Lex_Luger_(music_producer)) | Q3237326: American record producer (born 1991) |
| 35 | mike-will-made-it | Mike Will Made It | 2010s | Atlanta | producer | 1 | 3 | [Mike Will Made It](https://en.wikipedia.org/wiki/Mike_Will_Made_It) | Q6849262: American record producer, rapper and singer (born 1989) |
| 36 | pierre-bourne | Pi'erre Bourne | 2010s | South | producer | 1 | 2 | [Pi'erre Bourne](https://en.wikipedia.org/wiki/Pi'erre_Bourne) | Q50365115: American record producer and rapper (born 1993) |
| 37 | wheezy | Wheezy | 2010s | Atlanta | producer | 1 | 2 | [Wheezy](https://en.wikipedia.org/wiki/Wheezy) | Q39071509: American record producer from Mississippi |
| 38 | tay-keith | Tay Keith | 2010s | South | producer | 1 | 2 | [Tay Keith](https://en.wikipedia.org/wiki/Tay_Keith) | Q56630751: American record producer (1996–2026) |
| 39 | southside | Southside | 2010s | Atlanta | producer | 2 | 5 | [Southside (music producer)](https://en.wikipedia.org/wiki/Southside_(music_producer)) | Q16232939: American record producer, rapper and songwriter |
| 40 | boi-1da | Boi-1da | 2010s | Toronto | producer | 1 | 3 | [Boi-1da](https://en.wikipedia.org/wiki/Boi-1da) | Q2669601: Jamaican-Canadian record producer (born 1986) |
| 41 | noah-40-shebib | 40 | 2010s | Toronto | producer | 1 | 2 | [40 (music producer)](https://en.wikipedia.org/wiki/40_(music_producer)) | Q3599072: Canadian record producer (born 1983) |
| 42 | murda-beatz | Murda Beatz | 2010s | Toronto | producer | 1 | 2 | [Murda Beatz](https://en.wikipedia.org/wiki/Murda_Beatz) | Q27970613: Canadian record producer (born 1994) |
| 43 | kenny-beats | Kenny Beats | 2010s | East Coast | producer | 1 | 2 | [Kenny Beats](https://en.wikipedia.org/wiki/Kenny_Beats) | Q65580480: American music producer |
| 44 | easy-mo-bee | Easy Mo Bee | 90s | East Coast | producer | 1 | 3 | [Easy Mo Bee](https://en.wikipedia.org/wiki/Easy_Mo_Bee) | Q1278365: American record producer (born 1965) |
| 45 | ski-beatz | Ski Beatz | 90s | East Coast | producer | 1 | 3 | [Ski Beatz](https://en.wikipedia.org/wiki/Ski_Beatz) | Q7534843: American record producer from North Carolina |
| 46 | nottz | Nottz | 2000s | South | producer | 2 | 4 | [Nottz](https://en.wikipedia.org/wiki/Nottz) | Q3110109: American hip-hop producer |
| 47 | karriem-riggins | Karriem Riggins | 2000s | Detroit | producer | 2 | 5 | [Karriem Riggins](https://en.wikipedia.org/wiki/Karriem_Riggins) | Q6373370: American drummer |
| 48 | black-milk | Black Milk | 2000s | Detroit | producer | 2 | 4 | [Black Milk](https://en.wikipedia.org/wiki/Black_Milk) | Q880405: American rapper and producer (born 1983) |

## Relationships

Source → target follows the graph conventions (featured → main artist, producer → artist, crew head → member, label head → signee, mentor → protégé). A song with two lead artists runs from the second-listed to the first-listed. \* = existing artist. ♪ = has an audio preview.

| id | Type / subtype | Source → target | Year | Label | ♪ | Source |
|---|---|---|---|---|---|---|
| rel_1306 | collective / co_founded | Run-DMC → Jam Master Jay\* | 1983 | Formed Run-DMC (1983) |  | [Wikipedia](https://en.wikipedia.org/wiki/Run-DMC) |
| rel_1307 | collaborative / produced_by | Rick Rubin\* → Run-DMC | 1986 | Produced their third album, Raising Hell (1986) |  | [Wikipedia](https://en.wikipedia.org/wiki/Run-DMC) |
| rel_1308 | collective / member_of | Grandmaster Flash → Melle Mel | — | Grandmaster Flash and the Furious Five, lead vocalist |  | [Wikipedia](https://en.wikipedia.org/wiki/Melle_Mel) [Wikipedia](https://en.wikipedia.org/wiki/Grandmaster_Flash) |
| rel_1309 | collective / member_of | Marley Marl\* → Kool G Rap | — | Juice Crew |  | [Wikipedia](https://en.wikipedia.org/wiki/Kool_G_Rap) |
| rel_1310 | collective / member_of | Marley Marl\* → Roxanne Shanté | — | Juice Crew |  | [Wikipedia](https://en.wikipedia.org/wiki/Roxanne_Shante) |
| rel_1311 | collective / member_of | Marley Marl\* → Masta Ace | — | Juice Crew; debut on "The Symphony" |  | [Wikipedia](https://en.wikipedia.org/wiki/Masta_Ace) |
| rel_1312 | collaborative / produced_by | Prince Paul → De La Soul\* | 1989 | 3 Feet High and Rising (1989) |  | [Wikipedia](https://en.wikipedia.org/wiki/Prince_Paul_(producer)) |
| rel_1313 | collective / co_founded | Prince Paul → RZA\* | 1991 | Formed Gravediggaz (1991) |  | [Wikipedia](https://en.wikipedia.org/wiki/Prince_Paul_(producer)) [Wikipedia](https://en.wikipedia.org/wiki/Gravediggaz) |
| rel_1314 | collective / member_of | Doug E. Fresh → Slick Rick\* | — | Get Fresh Crew |  | [Wikipedia](https://en.wikipedia.org/wiki/Doug_E._Fresh) |
| rel_1315 | familial / cousin | Heavy D → Pete Rock\* | — | Cousins |  | [Wikipedia](https://en.wikipedia.org/wiki/Heavy_D) |
| rel_1316 | collective / co_founded | Fugees → Lauryn Hill | 1990 | Fugees (formed 1990), frontwoman |  | [Wikipedia](https://en.wikipedia.org/wiki/Fugees) [Wikipedia](https://en.wikipedia.org/wiki/Lauryn_Hill) |
| rel_1317 | collective / co_founded | Fugees → Wyclef Jean | 1990 | Fugees (formed 1990), founding member |  | [Wikipedia](https://en.wikipedia.org/wiki/Fugees) [Wikipedia](https://en.wikipedia.org/wiki/Wyclef_Jean) |
| rel_1318 | mentorship / discovered_by | Big Pun\* → Remy Ma | — | Discovered by Big Pun |  | [Wikipedia](https://en.wikipedia.org/wiki/Remy_Ma) |
| rel_1319 | mentorship / signed_to | Fat Joe\* → Remy Ma | — | Signed to Fat Joe's imprint |  | [Wikipedia](https://en.wikipedia.org/wiki/Remy_Ma) |
| rel_1320 | collective / member_of | Terror Squad\* → Remy Ma | — | Terror Squad member |  | [Wikipedia](https://en.wikipedia.org/wiki/Remy_Ma) |
| rel_1321 | collective / member_of | Flipmode Squad\* → Rah Digga | — | Flipmode Squad member |  | [Wikipedia](https://en.wikipedia.org/wiki/Rah_Digga) |
| rel_1322 | mentorship / signed_to | Guru\* → Bahamadia | — | Released through Guru's Illkid label |  | [Wikipedia](https://en.wikipedia.org/wiki/Bahamadia) |
| rel_1323 | mentorship / mentored_by | Ice Cube\* → Yo-Yo | — | Ice Cube's protégée |  | [Wikipedia](https://en.wikipedia.org/wiki/Yo-Yo_(rapper)) |
| rel_1324 | mentorship / signed_to | 9th Wonder\* → Rapsody | 2008 | Signed to It's a Wonderful World Music Group (2008) |  | [Wikipedia](https://en.wikipedia.org/wiki/Rapsody) |
| rel_1325 | mentorship / signed_to | Jay-Z\* → Rapsody | 2016 | Signed to Roc Nation (2016) |  | [Wikipedia](https://en.wikipedia.org/wiki/Rapsody) |
| rel_1326 | mentorship / mentored_by | No I.D. → Kanye West\* | — | Career mentorship |  | [Wikipedia](https://en.wikipedia.org/wiki/No_I.D.) |
| rel_1327 | mentorship / mentored_by | No I.D. → J. Cole\* | — | Career mentorship |  | [Wikipedia](https://en.wikipedia.org/wiki/No_I.D.) |
| rel_1328 | collective / co_founded | No I.D. → Common\* | 2011 | Formed Cocaine 80s (2011) |  | [Wikipedia](https://en.wikipedia.org/wiki/No_I.D.) |
| rel_1329 | mentorship / signed_to | No I.D. → Vince Staples\* | — | Signed to ARTium Records |  | [Wikipedia](https://en.wikipedia.org/wiki/No_I.D.) |
| rel_1330 | mentorship / signed_to | Gucci Mane\* → Zaytoven | — | Signed to 1017 Records as in-house producer |  | [Wikipedia](https://en.wikipedia.org/wiki/Zaytoven) |
| rel_1331 | collective / co_founded | Lex Luger → Southside | 2010 | Formed 808 Mafia (2010) |  | [Wikipedia](https://en.wikipedia.org/wiki/Lex_Luger_(music_producer)) [Wikipedia](https://en.wikipedia.org/wiki/Southside_(music_producer)) |
| rel_1332 | mentorship / discovered_by | Waka Flocka Flame\* → Southside | — | Discovered by Waka Flocka Flame |  | [Wikipedia](https://en.wikipedia.org/wiki/Southside_(music_producer)) |
| rel_1333 | mentorship / signed_to | Gucci Mane\* → Southside | — | Signed to 1017 Records |  | [Wikipedia](https://en.wikipedia.org/wiki/Southside_(music_producer)) |
| rel_1334 | mentorship / signed_to | Mike Will Made It → Rae Sremmurd\* | — | Signed to EarDrummer Records |  | [Wikipedia](https://en.wikipedia.org/wiki/Mike_Will_Made_It) |
| rel_1335 | collective / co_founded | Drake\* → 40 | 2012 | Co-founded OVO Sound (2012) |  | [Wikipedia](https://en.wikipedia.org/wiki/40_(music_producer)) |
| rel_1336 | mentorship / signed_to | Drake\* → Boi-1da | — | In-house producer for OVO Sound |  | [Wikipedia](https://en.wikipedia.org/wiki/Boi-1da) |
| rel_1337 | mentorship / signed_to | Roc-A-Fella Records\* → Just Blaze | — | In-house producer for Roc-A-Fella Records |  | [Wikipedia](https://en.wikipedia.org/wiki/Just_Blaze) |
| rel_1338 | collective / co_founded | Karriem Riggins → Common\* | 2018 | Formed August Greene (2018) |  | [Wikipedia](https://en.wikipedia.org/wiki/Karriem_Riggins) |
| rel_1339 | collective / co_founded | Karriem Riggins → Madlib\* | 2020 | Formed the Jahari Massamba Unit (2020) |  | [Wikipedia](https://en.wikipedia.org/wiki/Karriem_Riggins) |
| rel_1340 | collaborative / featured_on | Prodigy\* → Run-DMC | 1999 | Queens Day (1999) |  | [Genius](https://genius.com/Rundmc-queens-day-lyrics) |
| rel_1341 | collaborative / featured_on | Run-DMC → Public Enemy\* | 2020 | Public Enemy Number Won (2020) |  | [Genius](https://genius.com/Public-enemy-public-enemy-number-won-lyrics) |
| rel_1342 | collaborative / featured_on | Q-Tip\* → Grandmaster Flash | 2009 | Shine All Day (2009) |  | [Genius](https://genius.com/Grandmaster-flash-shine-all-day-lyrics) |
| rel_1343 | collaborative / featured_on | Afrika Bambaataa → KRS-One\* | 2004 | Rap History (2004) |  | [Genius](https://genius.com/Krs-one-rap-history-lyrics) |
| rel_1344 | collaborative / featured_on | Big Daddy Kane\* → Kool Moe Dee | 1989 | Jazz Corner of the World (Introduction to Birdland) (1989) |  | [Genius](https://genius.com/Quincy-jones-jazz-corner-of-the-world-introduction-to-birdland-lyrics) |
| rel_1345 | collaborative / featured_on | KRS-One\* → Kool Moe Dee | 1991 | Rise ‘N’ Shine (1991) | ♪ | [Genius](https://genius.com/Kool-moe-dee-rise-n-shine-lyrics) |
| rel_1346 | collaborative / featured_on | Biz Markie → Big Daddy Kane\* | 1988 | Just Rhymin’ with Biz (1988) |  | [Genius](https://genius.com/Big-daddy-kane-just-rhymin-with-biz-lyrics) |
| rel_1347 | collaborative / featured_on | Big Daddy Kane\* → Kool G Rap | 2022 | Fly Till I Die (2022) | ♪ | [Genius](https://genius.com/Kool-g-rap-and-big-daddy-kane-fly-till-i-die-lyrics) |
| rel_1348 | collaborative / featured_on | Nas\* → Kool G Rap | 1995 | Fast Life (1995) |  | [Genius](https://genius.com/Kool-g-rap-fast-life-lyrics) |
| rel_1349 | collaborative / featured_on | Roxanne Shanté → RZA\* | 2026 | Roxanne The Truth (2026) |  | [Genius](https://genius.com/Rza-roxanne-the-truth-lyrics) |
| rel_1350 | collaborative / featured_on | Big Daddy Kane\* → Masta Ace | 2012 | Think I Am (2012) |  | [Genius](https://genius.com/Masta-ace-think-i-am-lyrics) |
| rel_1351 | collaborative / featured_on | Masta Ace → Eminem\* | 2002 | Hellbound (H & H Remix) (2002) |  | [Genius](https://genius.com/Eminem-masta-ace-and-j-black-hellbound-h-and-h-remix-lyrics) |
| rel_1352 | collaborative / featured_on | MC Lyte → Common\* | 2000 | A Film Called (PIMP) (2000) | ♪ | [Genius](https://genius.com/Common-a-film-called-pimp-lyrics) |
| rel_1353 | collaborative / featured_on | MC Lyte → Missy Elliott\* | 2003 | Fighting Temptation (2003) | ♪ | [Genius](https://genius.com/Beyonce-missy-elliott-mc-lyte-and-marie-free-wright-fighting-temptation-lyrics) |
| rel_1354 | collaborative / featured_on | Salt-N-Pepa → Mia X\* | 1997 | I’ll Take Ya Man ’97 (1997) |  | [Genius](https://genius.com/Mia-x-ill-take-ya-man-97-lyrics) |
| rel_1355 | collaborative / featured_on | Salt-N-Pepa → Saweetie\* | 2021 | Hoops (2021) | ♪ | [Genius](https://genius.com/Saweetie-hoops-lyrics) |
| rel_1356 | collaborative / featured_on | Queen Latifah → Naughty by Nature\* | 1991 | Wickedest Man Alive (1991) |  | [Genius](https://genius.com/Naughty-by-nature-wickedest-man-alive-lyrics) |
| rel_1357 | collaborative / featured_on | Lil' Kim\* → Queen Latifah | 2002 | Cell Block Tango (He Had It Comin’) (2002) | ♪ | [Genius](https://genius.com/Queen-latifah-cell-block-tango-he-had-it-comin-lyrics) |
| rel_1358 | collaborative / featured_on | MF DOOM\* → Kool Keith | 2016 | Super Hero (2016) |  | [Genius](https://genius.com/Kool-keith-super-hero-lyrics) |
| rel_1359 | collaborative / featured_on | Kool Keith → Canibus\* | 2021 | Chase (2021) |  | [Genius](https://genius.com/Justin-tyme-chase-lyrics) |
| rel_1360 | collaborative / produced_by | Prince Paul → Slick Rick\* | 1994 | Behind Bars (1994) | ♪ | [Genius](https://genius.com/Slick-rick-behind-bars-lyrics) |
| rel_1361 | collaborative / featured_on | MF DOOM\* → Prince Paul | 2003 | Chubb Rock Can You Please Pay Paul the $2200 You Owe Him (People, Places and Things) (2003) |  | [Genius](https://genius.com/Prince-paul-chubb-rock-can-you-please-pay-paul-the-s2200-you-owe-him-people-places-and-things-lyrics) |
| rel_1362 | collaborative / featured_on | Q-Tip\* → Jungle Brothers | 1988 | Black Is Black (1988) | ♪ | [Genius](https://genius.com/Jungle-brothers-black-is-black-lyrics) |
| rel_1363 | collaborative / produced_by | Jungle Brothers → A Tribe Called Quest\* | 1990 | I Left My Wallet in El Segundo (1990) | ♪ | [Genius](https://genius.com/A-tribe-called-quest-i-left-my-wallet-in-el-segundo-lyrics) |
| rel_1364 | collaborative / featured_on | Doug E. Fresh → French Montana\* | 2013 | Freaks (Hip-Hop Remix) (2013) |  | [Genius](https://genius.com/French-montana-freaks-hip-hop-remix-annotated) |
| rel_1365 | collaborative / featured_on | Doug E. Fresh → Ludacris\* | 2004 | Virgo (2004) | ♪ | [Genius](https://genius.com/Nas-and-ludacris-virgo-lyrics) |
| rel_1366 | collaborative / produced_by | Heavy D → Nas\* | 2012 | The Don (2012) | ♪ | [Genius](https://genius.com/Nas-the-don-lyrics) |
| rel_1367 | collaborative / produced_by | Heavy D → Beanie Sigel\* | 2005 | Feel It In The Air (2005) | ♪ | [Genius](https://genius.com/Beanie-sigel-feel-it-in-the-air-lyrics) |
| rel_1368 | collaborative / featured_on | Lauryn Hill → Nas\* | 1996 | If I Ruled the World (Imagine That) (1996) |  | [Genius](https://genius.com/Nas-if-i-ruled-the-world-imagine-that-lyrics) |
| rel_1369 | collaborative / featured_on | Lauryn Hill → Pusha T\* | 2019 | Coming Home (2019) | ♪ | [Genius](https://genius.com/Pusha-t-coming-home-lyrics) |
| rel_1370 | collaborative / featured_on | Diamond D\* → Fugees | 1996 | The Score (1996) | ♪ | [Genius](https://genius.com/Fugees-the-score-lyrics) |
| rel_1371 | collaborative / featured_on | A Tribe Called Quest\* → Fugees | 1997 | Rumble in the Jungle (1997) |  | [Genius](https://genius.com/Fugees-rumble-in-the-jungle-lyrics) |
| rel_1372 | collaborative / featured_on | Wyclef Jean → Young Thug\* | 2016 | Kanye West (2016) |  | [Genius](https://genius.com/Young-thug-kanye-west-lyrics) |
| rel_1373 | collaborative / featured_on | Lil Wayne\* → Wyclef Jean | 2007 | Sweetest Girl (Dollar Bill) (2007) | ♪ | [Genius](https://genius.com/Wyclef-jean-sweetest-girl-dollar-bill-lyrics) |
| rel_1374 | collaborative / featured_on | French Montana\* → Remy Ma | 2016 | All the Way Up (2016) | ♪ | [Genius](https://genius.com/Fat-joe-and-remy-ma-all-the-way-up-lyrics) |
| rel_1375 | collaborative / featured_on | Lil' Kim\* → Remy Ma | 2017 | Wake Me Up (2017) | ♪ | [Genius](https://genius.com/Remy-ma-wake-me-up-lyrics) |
| rel_1376 | collaborative / featured_on | Xzibit\* → Rah Digga | 2000 | Down for the Count (2000) |  | [Genius](https://genius.com/Reflection-eternal-down-for-the-count-lyrics) |
| rel_1377 | collaborative / featured_on | Lloyd Banks\* → Rah Digga | 2003 | Party Over Here (2003) |  | [Genius](https://genius.com/Rah-digga-party-over-here-lyrics) |
| rel_1378 | collaborative / featured_on | Bahamadia → The Roots\* | 1996 | Push Up Ya Lighter (1996) |  | [Genius](https://genius.com/The-roots-push-up-ya-lighter-lyrics) |
| rel_1379 | collaborative / featured_on | Bahamadia → Inspectah Deck\* | 2026 | Anointed (2026) | ♪ | [Genius](https://genius.com/Inspectah-deck-and-pa-dre-anointed-lyrics) |
| rel_1380 | collaborative / featured_on | Yo-Yo → DJ Quik\* | 2009 | Whatcha Wan Do (2009) |  | [Genius](https://genius.com/Dj-quik-and-kurupt-whatcha-wan-do-lyrics) |
| rel_1381 | collaborative / featured_on | Yo-Yo → Da Lench Mob\* | 1994 | Environmental Terrorist (1994) |  | [Genius](https://genius.com/Da-lench-mob-environmental-terrorist-lyrics) |
| rel_1382 | collaborative / featured_on | Rapsody → Kendrick Lamar\* | 2015 | Complexion (A Zulu Love) (2015) | ♪ | [Genius](https://genius.com/Kendrick-lamar-complexion-a-zulu-love-lyrics) |
| rel_1383 | collaborative / featured_on | Rapsody → Ab-Soul\* | 2016 | The Law (2016) |  | [Genius](https://genius.com/Ab-soul-the-law-lyrics) |
| rel_1384 | collaborative / featured_on | Jean Grae → Talib Kweli\* | 2004 | Black Girl Pain (2004) | ♪ | [Genius](https://genius.com/Talib-kweli-black-girl-pain-lyrics) |
| rel_1385 | collaborative / featured_on | Jean Grae → Pharoahe Monch\* | 2011 | Assassins (2011) |  | [Genius](https://genius.com/Pharoahe-monch-assassins-lyrics) |
| rel_1386 | collaborative / featured_on | Monie Love → A Tribe Called Quest\* | 1989 | Doin’ Our Own Dang (1989) |  | [Genius](https://genius.com/Jungle-brothers-doin-our-own-dang-lyrics) |
| rel_1387 | collaborative / produced_by | Timbaland → Missy Elliott\* | 2002 | Work It (2002) | ♪ | [Genius](https://genius.com/Missy-elliott-work-it-lyrics) |
| rel_1388 | collaborative / produced_by | Timbaland → Jay-Z\* | 2013 | Holy Grail (2013) |  | [Genius](https://genius.com/Jay-z-holy-grail-lyrics) |
| rel_1389 | collaborative / produced_by | Just Blaze → Jay-Z\* | 2003 | Public Service Announcement (2003) |  | [Genius](https://genius.com/Jay-z-public-service-announcement-lyrics) |
| rel_1390 | collaborative / produced_by | Just Blaze → Eminem\* | 2010 | No Love (2010) | ♪ | [Genius](https://genius.com/Eminem-no-love-lyrics) |
| rel_1391 | collaborative / produced_by | No I.D. → Jay-Z\* | 2013 | Holy Grail (2013) |  | [Genius](https://genius.com/Jay-z-holy-grail-lyrics) |
| rel_1392 | collaborative / produced_by | No I.D. → Big Sean\* | 2013 | Control (2013) |  | [Genius](https://genius.com/Big-sean-control-lyrics) |
| rel_1393 | collaborative / produced_by | DJ Toomp → T.I.\* | 2006 | What You Know (2006) |  | [Genius](https://genius.com/Ti-what-you-know-lyrics) |
| rel_1394 | collaborative / produced_by | DJ Toomp → Kanye West\* | 2007 | Can’t Tell Me Nothing (2007) | ♪ | [Genius](https://genius.com/Kanye-west-cant-tell-me-nothing-lyrics) |
| rel_1395 | collaborative / produced_by | Zaytoven → Future\* | 2016 | Used to This (2016) | ♪ | [Genius](https://genius.com/Future-used-to-this-lyrics) |
| rel_1396 | collaborative / produced_by | Zaytoven → Travis Scott\* | 2015 | 3500 (2015) | ♪ | [Genius](https://genius.com/Travis-scott-3500-lyrics) |
| rel_1397 | collaborative / produced_by | Lex Luger → Rick Ross\* | 2010 | B.M.F. (Blowin’ Money Fast) (2010) | ♪ | [Genius](https://genius.com/Rick-ross-bmf-blowin-money-fast-lyrics) |
| rel_1398 | collaborative / produced_by | Lex Luger → Lil Uzi Vert\* | 2015 | 7AM (2015) |  | [Genius](https://genius.com/Lil-uzi-vert-7am-lyrics) |
| rel_1399 | collaborative / produced_by | Mike Will Made It → Future\* | 2018 | King’s Dead (2018) | ♪ | [Genius](https://genius.com/Jay-rock-kendrick-lamar-future-and-james-blake-kings-dead-lyrics) |
| rel_1400 | collaborative / produced_by | Mike Will Made It → Kendrick Lamar\* | 2017 | HUMBLE. (2017) | ♪ | [Genius](https://genius.com/Kendrick-lamar-humble-lyrics) |
| rel_1401 | collaborative / produced_by | Pi'erre Bourne → Playboi Carti\* | 2017 | Magnolia (2017) |  | [Genius](https://genius.com/Playboi-carti-magnolia-lyrics) |
| rel_1402 | collaborative / produced_by | Pi'erre Bourne → Kanye West\* | 2018 | Yikes (2018) | ♪ | [Genius](https://genius.com/Kanye-west-yikes-lyrics) |
| rel_1403 | collaborative / produced_by | Wheezy → Young Thug\* | 2018 | Chanel (Go Get It) (2018) |  | [Genius](https://genius.com/Young-thug-and-young-stoner-life-chanel-go-get-it-lyrics) |
| rel_1404 | collaborative / produced_by | Wheezy → Future\* | 2022 | pushin P (2022) | ♪ | [Genius](https://genius.com/Gunna-and-future-pushin-p-lyrics) |
| rel_1405 | collaborative / produced_by | Tay Keith → Drake\* | 2024 | Family Matters (2024) | ♪ | [Genius](https://genius.com/Drake-family-matters-lyrics) |
| rel_1406 | collaborative / produced_by | Tay Keith → Travis Scott\* | 2018 | SICKO MODE (2018) | ♪ | [Genius](https://genius.com/Travis-scott-sicko-mode-lyrics) |
| rel_1407 | collaborative / produced_by | Southside → Future\* | 2014 | Fuck Up Some Commas (2014) | ♪ | [Genius](https://genius.com/Future-fuck-up-some-commas-lyrics) |
| rel_1408 | collaborative / produced_by | Southside → Kodak Black\* | 2017 | Tunnel Vision (2017) | ♪ | [Genius](https://genius.com/Kodak-black-tunnel-vision-lyrics) |
| rel_1409 | collaborative / produced_by | Boi-1da → Eminem\* | 2018 | Lucky You (2018) | ♪ | [Genius](https://genius.com/Eminem-lucky-you-lyrics) |
| rel_1410 | collaborative / produced_by | Boi-1da → Kendrick Lamar\* | 2015 | The Blacker the Berry (2015) | ♪ | [Genius](https://genius.com/Kendrick-lamar-the-blacker-the-berry-lyrics) |
| rel_1411 | collaborative / produced_by | 40 → A$AP Rocky\* | 2012 | Fuckin’ Problems (2012) |  | [Genius](https://genius.com/A-ap-rocky-fuckin-problems-lyrics) |
| rel_1412 | collaborative / produced_by | Murda Beatz → Drake\* | 2018 | Nice For What (2018) | ♪ | [Genius](https://genius.com/Drake-nice-for-what-lyrics) |
| rel_1413 | collaborative / produced_by | Murda Beatz → Quavo\* | 2017 | She For Keeps (2017) |  | [Genius](https://genius.com/Quality-control-quavo-and-nicki-minaj-she-for-keeps-lyrics) |
| rel_1414 | collaborative / produced_by | Kenny Beats → Vince Staples\* | 2018 | FUN! (2018) |  | [Genius](https://genius.com/Vince-staples-fun-lyrics) |
| rel_1415 | collaborative / produced_by | Kenny Beats → Freddie Gibbs\* | 2018 | Automatic (2018) |  | [Genius](https://genius.com/Freddie-gibbs-automatic-lyrics) |
| rel_1416 | collaborative / produced_by | Easy Mo Bee → The Notorious B.I.G.\* | 1999 | Dead Wrong (1999) | ♪ | [Genius](https://genius.com/The-notorious-big-dead-wrong-lyrics) |
| rel_1417 | collaborative / produced_by | Easy Mo Bee → Craig Mack\* | 1994 | Flava in Ya Ear (1994) |  | [Genius](https://genius.com/Craig-mack-flava-in-ya-ear-lyrics) |
| rel_1418 | collaborative / produced_by | Ski Beatz → Jay-Z\* | 1996 | Dead Presidents II (1996) |  | [Genius](https://genius.com/Jay-z-dead-presidents-ii-lyrics) |
| rel_1419 | collaborative / produced_by | Ski Beatz → Camp Lo\* | 1997 | Luchini AKA This Is It (1997) |  | [Genius](https://genius.com/Camp-lo-luchini-aka-this-is-it-lyrics) |
| rel_1420 | collaborative / produced_by | Nottz → Busta Rhymes\* | 2020 | Look Over Your Shoulder (2020) | ♪ | [Genius](https://genius.com/Busta-rhymes-look-over-your-shoulder-lyrics) |
| rel_1421 | collaborative / produced_by | Nottz → Pusha T\* | 2013 | Nosetalgia (2013) | ♪ | [Genius](https://genius.com/Pusha-t-nosetalgia-lyrics) |
| rel_1422 | collaborative / produced_by | Karriem Riggins → J Dilla\* | 2001 | The Clapper (2001) |  | [Genius](https://genius.com/J-dilla-the-clapper-lyrics) |
| rel_1423 | collaborative / produced_by | Karriem Riggins → Kanye West\* | 2016 | 30 Hours (2016) | ♪ | [Genius](https://genius.com/Kanye-west-30-hours-lyrics) |
| rel_1424 | collaborative / produced_by | Black Milk → Danny Brown\* | 2016 | Really Doe (2016) |  | [Genius](https://genius.com/Danny-brown-really-doe-lyrics) |
| rel_1425 | collaborative / produced_by | Black Milk → Mick Jenkins\* | 2020 | Carefree (2020) | ♪ | [Genius](https://genius.com/Mick-jenkins-carefree-lyrics) |
| rel_1426 | collaborative / featured_on | Queen Latifah → MC Lyte | 2024 | King King (2024) | ♪ | [Genius](https://genius.com/Mc-lyte-and-queen-latifah-king-king-lyrics) |
| rel_1427 | collaborative / featured_on | Yo-Yo → MC Lyte | 1997 | Keep on Pushin’ (1997) | ♪ | [Genius](https://genius.com/Mc-lyte-keep-on-pushin-lyrics) |
| rel_1428 | collaborative / featured_on | Yo-Yo → Queen Latifah | 1994 | I Wanna Be Down (Remix) (1994) | ♪ | [Genius](https://genius.com/Brandy-i-wanna-be-down-remix-lyrics) |
| rel_1429 | collaborative / featured_on | Lauryn Hill → Wyclef Jean | 1997 | Guantanamera (1997) | ♪ | [Genius](https://genius.com/Wyclef-jean-guantanamera-lyrics) |
| rel_1430 | collaborative / featured_on | Monie Love → Queen Latifah | 1989 | Ladies First (1989) | ♪ | [Genius](https://genius.com/Queen-latifah-ladies-first-lyrics) |
| rel_1431 | collaborative / produced_by | Nottz → Rapsody | 2017 | Laila’s Wisdom (2017) | ♪ | [Genius](https://genius.com/Rapsody-lailas-wisdom-lyrics) |
| rel_1432 | collaborative / featured_on | Doug E. Fresh → Biz Markie | 1996 | Let Me Clear My Throat (Old School Reunion Remix ’96) (1996) |  | [Genius](https://genius.com/Dj-kool-let-me-clear-my-throat-old-school-reunion-remix-96-lyrics) |
| rel_1433 | collaborative / featured_on | Jean Grae → Masta Ace | 2004 | Soda and Soap (2004) |  | [Genius](https://genius.com/Masta-ace-soda-and-soap-lyrics) |
| rel_1434 | collaborative / featured_on | Rah Digga → Wyclef Jean | 2003 | Next Generation (2003) |  | [Genius](https://genius.com/Wyclef-jean-next-generation-lyrics) |
| rel_1435 | collaborative / featured_on | Biz Markie → Roxanne Shanté | 1986 | Def Fresh Crew (1986) |  | [Genius](https://genius.com/Roxanne-shante-def-fresh-crew-lyrics) |
| rel_1436 | collaborative / produced_by | Grandmaster Flash → Roxanne Shanté | 1992 | Gotta Be Free (1992) |  | [Genius](https://genius.com/Roxanne-shante-gotta-be-free-lyrics) |
| rel_1437 | collaborative / featured_on | Grandmaster Flash → Kurtis Blow | 1996 | We Funk (Therefore We Are) (1996) |  | [Genius](https://genius.com/Kurtis-blow-we-funk-therefore-we-are-lyrics) |
| rel_1438 | collaborative / featured_on | Melle Mel → Kurtis Blow | 1996 | We Funk (Therefore We Are) (1996) |  | [Genius](https://genius.com/Kurtis-blow-we-funk-therefore-we-are-lyrics) |
| rel_1439 | collaborative / featured_on | Afrika Bambaataa → Kurtis Blow | 1996 | We Funk (Therefore We Are) (1996) |  | [Genius](https://genius.com/Kurtis-blow-we-funk-therefore-we-are-lyrics) |
| rel_1440 | collaborative / featured_on | Melle Mel → Afrika Bambaataa | 1986 | Who You Funkin’ With? (Hip Hop Mix) (1986) |  | [Genius](https://genius.com/Afrika-bambaataa-and-soulsonic-force-who-you-funkin-with-hip-hop-mix-lyrics) |
| rel_1441 | collaborative / featured_on | Afrika Bambaataa → Grandmaster Flash | 1996 | We Funk (Therefore We Are) (1996) |  | [Genius](https://genius.com/Kurtis-blow-we-funk-therefore-we-are-lyrics) |
| rel_1442 | collaborative / featured_on | Biz Markie → Heavy D | 1988 | We Write the Songs (1988) |  | [Genius](https://genius.com/Marley-marl-we-write-the-songs-lyrics) |
| rel_1443 | collaborative / featured_on | Kool G Rap → Roxanne Shanté | 1992 | Deadly Rhymes (1992) |  | [Genius](https://genius.com/Roxanne-shante-deadly-rhymes-lyrics) |
| rel_1444 | collaborative / featured_on | Rah Digga → Masta Ace | 2001 | Type I Hate (2001) |  | [Genius](https://genius.com/Masta-ace-type-i-hate-lyrics) |
| rel_1445 | collaborative / featured_on | Masta Ace → Prince Paul | 2003 | So What (2003) |  | [Genius](https://genius.com/Prince-paul-so-what-lyrics) |
| rel_1446 | collaborative / featured_on | Rah Digga → MC Lyte | 2002 | Tell Me (2002) |  | [Genius](https://genius.com/Erick-sermon-tell-me-lyrics) |
| rel_1447 | collaborative / featured_on | Kool Keith → Prince Paul | 1999 | Weapon World (1999) | ♪ | [Genius](https://genius.com/Prince-paul-weapon-world-lyrics) |
| rel_1448 | collaborative / featured_on | Monie Love → Jungle Brothers | 1989 | Acknowledge Your Own History (1989) | ♪ | [Genius](https://genius.com/Jungle-brothers-acknowledge-your-own-history-lyrics) |
| rel_1449 | collaborative / featured_on | Yo-Yo → Bahamadia | 1997 | Keep on Pushin’ (1997) | ♪ | [Genius](https://genius.com/Mc-lyte-keep-on-pushin-lyrics) |
| rel_1450 | collaborative / featured_on | Rapsody → Remy Ma | 2022 | Remy Rap (2022) | ♪ | [Genius](https://genius.com/Dj-premier-remy-ma-and-rapsody-remy-rap-lyrics) |
| rel_1451 | collaborative / featured_on | Rapsody → Wyclef Jean | 2026 | 1994 - Boom Bap (2026) | ♪ | [Genius](https://genius.com/Wyclef-jean-1994-boom-bap-lyrics) |
| rel_1452 | collaborative / featured_on | Kool Keith → Jean Grae | 1999 | Hands On Experience Pt. II (1999) |  | [Genius](https://genius.com/The-high-and-mighty-hands-on-experience-pt-ii-lyrics) |
| rel_1453 | collaborative / featured_on | Kool G Rap → Easy Mo Bee | 2000 | N.Y.C. (2000) |  | [Genius](https://genius.com/Easy-mo-bee-nyc-lyrics) |
| rel_1454 | collaborative / featured_on | Black Milk → Nottz | 2012 | Blast That! (Remix Mix) (2012) |  | [Genius](https://genius.com/Nottz-blast-that-remix-mix-lyrics) |
| rel_1455 | collaborative / featured_on | Karriem Riggins → Black Milk | 2023 | Fews & Trues (2023) |  | [Genius](https://genius.com/Black-milk-fews-and-trues-lyrics) |
| rel_1456 | collaborative / featured_on | Melle Mel → Kool Moe Dee | 2015 | Downtown (2015) |  | [Genius](https://genius.com/Macklemore-and-ryan-lewis-downtown-lyrics) |
| rel_1457 | collaborative / featured_on | Jean Grae → Ski Beatz | 2010 | Prowler 2 (2010) |  | [Genius](https://genius.com/Ski-beatz-prowler-2-lyrics) |
| rel_1458 | collaborative / featured_on | Lauryn Hill → Bahamadia | 1996 | Da Ladies in Da House (1996) |  | [Genius](https://genius.com/Big-kap-da-ladies-in-da-house-lyrics) |

## Crews

Crew ids don't match any artist id, so none turns into a hub plate.

| Crew id | Name | Members | Source |
|---|---|---|---|
| furious-five (new) | Grandmaster Flash and the Furious Five | grandmaster-flash, melle-mel | [Wikipedia](https://en.wikipedia.org/wiki/Melle_Mel) [Wikipedia](https://en.wikipedia.org/wiki/Grandmaster_Flash) |
| gravediggaz (new) | Gravediggaz | prince-paul, rza | [Wikipedia](https://en.wikipedia.org/wiki/Gravediggaz) [Wikipedia](https://en.wikipedia.org/wiki/Prince_Paul_(producer)) |
| get-fresh-crew (new) | Get Fresh Crew | doug-e-fresh, slick-rick | [Wikipedia](https://en.wikipedia.org/wiki/Doug_E._Fresh) |
| 808-mafia (new) | 808 Mafia | lex-luger, southside | [Wikipedia](https://en.wikipedia.org/wiki/Lex_Luger_(music_producer)) [Wikipedia](https://en.wikipedia.org/wiki/Southside_(music_producer)) |
| 1017-records (new) | 1017 Records | gucci-mane, zaytoven, southside | [Wikipedia](https://en.wikipedia.org/wiki/Zaytoven) [Wikipedia](https://en.wikipedia.org/wiki/Southside_(music_producer)) |
| ovo (new) | OVO Sound | drake, noah-40-shebib, boi-1da | [Wikipedia](https://en.wikipedia.org/wiki/40_(music_producer)) [Wikipedia](https://en.wikipedia.org/wiki/Boi-1da) |
| cocaine-80s (new) | Cocaine 80s | no-id, common | [Wikipedia](https://en.wikipedia.org/wiki/No_I.D.) |
| august-greene (new) | August Greene | karriem-riggins, common | [Wikipedia](https://en.wikipedia.org/wiki/Karriem_Riggins) |
| jahari-massamba-unit (new) | Jahari Massamba Unit | karriem-riggins, madlib | [Wikipedia](https://en.wikipedia.org/wiki/Karriem_Riggins) |
| juice-crew (existing, extended) | Juice Crew | + kool-g-rap, roxanne-shante, masta-ace, biz-markie | [Wikipedia](https://en.wikipedia.org/wiki/Kool_G_Rap) [Wikipedia](https://en.wikipedia.org/wiki/Roxanne_Shante) [Wikipedia](https://en.wikipedia.org/wiki/Masta_Ace) [Wikipedia](https://en.wikipedia.org/wiki/Juice_Crew) |
| native-tongues (existing, extended) | Native Tongues | + jungle-brothers, queen-latifah | [Wikipedia](https://en.wikipedia.org/wiki/Jungle_Brothers) [Wikipedia](https://en.wikipedia.org/wiki/Queen_Latifah) |
| good-music (existing, extended) | GOOD Music | + no-id (role: label president, 2008–2011) | [Wikipedia](https://en.wikipedia.org/wiki/No_I.D.) |
| roc-a-fella (existing, extended) | Roc-A-Fella Records | + just-blaze (role: in-house producer) | [Wikipedia](https://en.wikipedia.org/wiki/Just_Blaze) |

## Audio

I ran a copy of `scripts/fetch-audio.js` (only its graph path changed) on a temporary graph holding just the 119 new song links, producer credits included, so no existing relationship could be touched. Each match was hand-checked against the Genius song (title, version, credited artists, year).

- **Raw result:** US pass 71 found / 43 not found / 5 skipped; GB pass 57 found / 42 not found / 5 skipped / 15 other recording (skipped by the one-recording rule).
- **Skipped as descriptions** (titles with "&" or "and"), so no preview: rel_1351 Hellbound (H & H Remix), rel_1361 Chubb Rock Can You Please Pay Paul the $2200 You Owe Him (People, Places and Things), rel_1433 Soda and Soap, rel_1434 Next Generation (also classed as a description by the strict classifier), rel_1455 Fews & Trues.

**Kept: 53 previews** (35 with US and GB, 16 US only, 2 GB only).
- rel_1407 "Fuck Up Some Commas" matched "Commas" by Future (2014), the single's clean title; same song, as with edited versions in earlier batches.
- Many iTunes entries credit only the lead artist (e.g. "Ladies First (feat. Monie Love)" by Queen Latifah). The song is right.

**Dropped: 26 matches** (not confirmed to be the same recording)
- **Instrumentals (4):** rel_1348 "Fast Life … [Instrumental]"; rel_1419 "Luchini AKA This Is It (Instrumental)"; rel_1422 "The Clapper (Instrumental)"; rel_1424 "Really Doe (Instrumental)".
- **Live versions (3):** rel_1343 "Rap History (Live)"; rel_1368 "If I Ruled the World … [iTunes Originals Live Version]"; rel_1378 "Push Up Ya Lighter (Live)".
- **Wrong version (5):** rel_1350 "Think I Am" matched the Melodiesinfonie Remix (2017); rel_1364 "Freaks (Hip-Hop Remix)" (2013) matched the 1994 original; rel_1414 "FUN!" matched the SILO x Martin Wave Remix; rel_1417 "Flava in Ya Ear" matched the remix with Biggie, LL Cool J and Busta Rhymes; rel_1440 "Who You Funkin' With? (Hip Hop Mix)" matched the plain version.
- **Year doesn't match, so it can't be confirmed (2):** rel_1340 "Queens Day" (Genius 1999, iTunes 2001); rel_1435 "Def Fresh Crew" (Genius 1986, iTunes 2026).
- **Wrong songs (12):** rel_1346 "Just Rhymin' with Biz" matched "Rhymin W/ KID"; rel_1354 "I'll Take Ya Man '97" matched "Whatta Man"; rel_1371 "Rumble in the Jungle" matched "The Pressure"; rel_1372 "Kanye West" matched Young Jeezy's "Put On"; rel_1376 "Down for the Count" matched "End Of The Day"; rel_1377 "Party Over Here" matched "Party & …"; rel_1383 "The Law" matched "The Man"; rel_1436 "Gotta Be Free" matched "Gotta Get Paid"; rel_1439 and rel_1441 "We Funk (Therefore We Are)" matched "Renegades of Funk"; rel_1442 "We Write the Songs" matched "Make the Music With Your Mouth, Biz"; rel_1445 "So What" matched Miles Davis.

**Not found in either pass: 61.** Those rows simply have no ▶ button.

## Left out or not verified

**Artists left out (3 of 51), each with only one verifiable link** (the 2-link minimum, as with Gravediggaz in batch 4):
- **Eric B.:** "he formed the group in 1986" gives Eric B. → Rakim. Every Genius credit that would add a second link was a sample or rap-over (below), and the duo's songs are credited to "Eric B. & Rakim", a separate Genius artist.
- **Ultramagnetic MCs:** "Founded by Kool Keith" gives one link. No other Genius song credits both the group and a graph artist.
- **Scott La Rock:** "The pair formed Boogie Down Productions" gives Scott La Rock → KRS-One. His Genius producer credits on other artists were all samples (Pusha T, J. Cole, Nas…), not production.

**How collaborations were chosen.** Same rules as batch 4, plus producer credits:
- For each new artist, up to 2 links to existing artists: the plan's expected links first, then the most-viewed shared song. Pairs with a structural link were skipped.
- Then links between new artists, at most 3 per artist.
- Every song was checked on its Genius song page (`/songs/:id`): a full release date; not a cypher, mixtape, live, demo, instrumental or leaked version; 6 credited artists or fewer.
- **Performer link:** both artists credited as lead or featured artist.
- **Producer link (new):** the producer is listed in the song's `producer_artists` and the other artist is a lead artist. Direction producer → artist, subtype `produced_by`, strength 0.85, as in the existing 122 produced_by edges.
- 165 candidate songs failed the credit check (the artist was credited only as a writer or sample source). Those include the Melle Mel and Kurtis Blow "credits" on songs that sample them.

**Producer credits removed after review (7 songs).** Genius lists the producer, but the song is a rap over an older beat or a sample, not production work:
- Kendrick Lamar "One Shot Kill" (2007 mixtape) credited to Eric B. & Rakim.
- J. Cole "Dead Presidents II" (The Warm Up, 2009) credited to Ski Beatz, the producer of Jay-Z's 1996 original.
- Kendrick Lamar "Wanna Be Heard" (2009 EP) credited to Black Milk.
- J. Cole "Can I Holla At Ya" credited to Lauryn Hill.
- Tyler, the Creator "LUMBERJACK" credited to Prince Paul.
- Jadakiss "Games People Play" (The Champ Is Here mixtape) credited to Kurtis Blow.
- "Doin' Our Own Dang (Do It To The JB's Edit)": an edit of a song already used for Monie Love → De La Soul.

**Expected links from the plan not added:**
- **Run-DMC and Kurtis Blow → Russell Simmons:** the sources say he managed them, and the graph has no manager subtype.
- **Kool Moe Dee → LL Cool J:** a rivalry, not a collaboration. No shared song.
- **Heavy D → Puff Daddy:** "instrumental in convincing Andre Harrell to originally hire Sean 'Diddy' Combs … as an intern" is not a mentorship as written.
- **Roxanne Shanté → Big Daddy Kane:** both are in the Juice Crew (crew and Marley Marl edges). Her 2-link cap went to RZA and the Juice Crew edge.
- **Rah Digga → Busta Rhymes:** linked through Flipmode Squad (the group node), not directly.

**Facts considered but not added:**
- **Monie Love in Native Tongues:** her article doesn't say it. Native Tongues gains only Jungle Brothers ("the Native Tongues collective that they founded") and Queen Latifah ("a member of the hip-hop collective Native Tongues").
- **Afrika Bambaataa's Zulu Nation:** no graph artist is named as a member.
- **Bahamadia in Gang Starr Foundation:** not stated; she gets the Guru/Illkid signing instead.
- **Easy Mo Bee and Bad Boy:** "affiliation with Bad Boy Records" isn't a signing; no crew change.
- **Ski Beatz and Roc-A-Fella:** "formed Roc-A-Blok Productions in affiliation with … Roc-A-Fella" isn't a signing.
- **Timbaland and Pharrell as cousins:** the sentence ("Neptunes producer, his cousin, Pharrell Williams") is ambiguous about whose cousin, so no edge.
- **Rah Digga discovered by Q-Tip:** "spotted by Q-Tip … which led to her meeting Busta Rhymes" isn't a discovery as written.

## Proposed corrections to existing data (not made)

- ~~**Audit keyword:** add `drummer` to `DESCRIPTION_KEYWORDS`.~~ Not made: a single exception for karriem-riggins instead (approved).

## Flags

- **Region vs the plan:** Pi'erre Bourne is South, not Atlanta ("Jenks was raised in Columbia, South Carolina"). Kept as in the plan, but check:
  - **Ski Beatz:** East Coast, though he is "from Greensboro, North Carolina", because he worked in New York for Jay-Z.
  - **Monie Love:** East Coast, though she is British.
  - **Murda Beatz:** Toronto, the only Canadian region, though he was raised in Fort Erie, Ontario.
- **IDs:** 40 is `noah-40-shebib`, not `40`, because an integer-like id would sort first in every JavaScript object keyed by id. His name stays "40".
- **Genius name:** Melle Mel is "Grandmaster Melle Mel" on Genius, stored as `metadata.geniusName` so the 🎤 check finds him.
- **Roles:** producer for Grandmaster Flash, Afrika Bambaataa and the 21 producers on the list (Prince Paul, Timbaland, Just Blaze, No I.D., …, Black Milk). Rapper for the MCs; no role for groups.
- **Crew extensions to check:**
  - **Biz Markie in the Juice Crew:** his article says "associated with … the Juice Crew collective", not "member".
  - **No I.D. in GOOD Music:** "served as president of West's record label GOOD Music from 2008 to 2011". He was an executive, not a signee.
  - **Just Blaze in Roc-A-Fella:** "in-house producer for Roc-A-Fella Records".
- **Mentorship direction:** two signings point from a label head to a signee born the same year:
  - Gucci Mane → Zaytoven (both 1980; 1017 Records).
  - Drake → Boi-1da (both 1986; OVO Sound in-house producer).
  Both heads ran the label, which is the "established" half of the rule.
- **"Both featured" songs (13):** both artists are guests on someone else's song, used only when no lead-artist song existed (e.g. "I Wanna Be Down (Remix)", "Keep on Pushin'", "We Funk (Therefore We Are)").
- **Remixes and mixes (6 links):** "Hellbound (H & H Remix)", "Freaks (Hip-Hop Remix)", "I Wanna Be Down (Remix)", "Let Me Clear My Throat (Old School Reunion Remix '96)", "Who You Funkin' With? (Hip Hop Mix)", "Blast That! (Remix Mix)".
- **Released this year:** 3 songs are dated 2026 ("Roxanne The Truth", "Anointed", "1994 - Boom Bap").
- **Producer links on one song:** "Holy Grail" (2013) is used twice: Timbaland → Jay-Z and No I.D. → Jay-Z. Both are credited producers.
- **Layout:** 48 new nodes and 9 crews need a new layout and a GRAPH_CACHE_VERSION bump at release. The batch adds 21 producers, so check whether any belong in `src/producer-ids.js` (the outer ring), e.g. Timbaland, Just Blaze, No I.D.
- **Size:** 490 artists (488 drawn) and 1,418 relationships, up from 442 and 1,265. The `/api/graph` payload grows from about 90 to 101 KiB (Brotli, measured locally; the live server compresses less, 119 KiB today).
