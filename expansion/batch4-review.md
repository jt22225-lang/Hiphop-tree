# Expansion batch 4: US gap artists (80s–2010s)

Prepared 2026-12-27. Graph: 442 artists, 1265 relationships, 74 crews (live before this batch: 398 / 1096 / 62). New: 44 artists, 169 relationships (rel_1137–rel_1305: 60 structural, 109 songs), 12 new crews, 3 existing crews extended. Every source below was fetched in this session. **Nothing is committed**: the batch is in the local `hiphop-tree-backend/graph.json` only, as a textual insertion (`git diff --diff-algorithm=patience` shows additions only, apart from the 3 last crew members that gained a comma).

## Gate (raw)

```
$ npm run validate
✓ JSON parsing successful
✓ Artist IDs unique (442 artists)
✓ Relationship IDs unique (1265 relationships)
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

Total artists with metadata.wikipediaUrl: 434

Checking batch 1 (50 pages)...
Checking batch 2 (50 pages)...
Checking batch 3 (50 pages)...
Checking batch 4 (50 pages)...
Checking batch 5 (50 pages)...
Checking batch 6 (50 pages)...
Checking batch 7 (50 pages)...
Checking batch 8 (50 pages)...
Checking batch 9 (34 pages)...

⚠️  Found 1 issue(s):

  evidence (Evidence, role rapper): wikidataId Q1237694 describes an organisation - review: "American MC, producer, and member of the rap group Dilated Peoples"
(exit 1)
```

The one audit issue is a false positive. Q1237694 is a human (P31 = Q5, "human") and its English sitelink is "Evidence (musician)", the article stored in `wikipediaUrl`. The organisation check matches "member of the rap group" in the description. **Proposed:** add `evidence` to `REVIEWED_DESCRIPTION_EXCEPTIONS` in `scripts/audit-wikipedia.js` before shipping (not made). The audio pass ran after the audit; it changed only `audio_metadata`, and validate was re-run afterwards (output above).

## Artists

Bios are the Wikipedia intro (lead section, plain text), with birth dates, pronunciations and native-script names removed in brackets only. No hand-written text. Weight follows the convention (2–3 links → 1, 4–5 → 2, 6+ → 4).

| # | id | Name | Era | Region | Role | Weight | Links | Wikipedia | Wikidata (short description) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | epmd | EPMD | 80s | East Coast | — | 4 | 6 | [EPMD](https://en.wikipedia.org/wiki/EPMD) | Q291286: American hip hop duo from New York |
| 2 | jam-master-jay | Jam Master Jay | 80s | East Coast | producer | 1 | 2 | [Jam Master Jay](https://en.wikipedia.org/wiki/Jam_Master_Jay) | Q462735: American hip hop musician (1965–2002) |
| 3 | marley-marl | Marley Marl | 80s | East Coast | producer | 2 | 4 | [Marley Marl](https://en.wikipedia.org/wiki/Marley_Marl) | Q1347312: American DJ, record producer and rapper (born 1962) |
| 4 | irv-gotti | Irv Gotti | 2000s | East Coast | producer | 1 | 3 | [Irv Gotti](https://en.wikipedia.org/wiki/Irv_Gotti) | Q525827: American record producer (1970–2025) |
| 5 | ice-t | Ice-T | 80s | West Coast | rapper | 1 | 3 | [Ice-T](https://en.wikipedia.org/wiki/Ice-T) | Q309941: American rapper and actor (born 1958) |
| 6 | ja-rule | Ja Rule | 2000s | East Coast | rapper | 2 | 4 | [Ja Rule](https://en.wikipedia.org/wiki/Ja_Rule) | Q309843: American rapper (born 1976) |
| 7 | jim-jones | Jim Jones | 2000s | East Coast | rapper | 4 | 6 | [Jim Jones (rapper)](https://en.wikipedia.org/wiki/Jim_Jones_(rapper)) | Q707008: American rapper (born 1976) |
| 8 | the-diplomats | The Diplomats | 2000s | East Coast | — | 4 | 6 | [The Diplomats](https://en.wikipedia.org/wiki/The_Diplomats) | Q201909: American hip hop group |
| 9 | clipse | Clipse | 2000s | East Coast | — | 4 | 8 | [Clipse](https://en.wikipedia.org/wiki/Clipse) | Q744772: American hip-hop duo |
| 10 | the-roots | The Roots | 90s | East Coast | — | 2 | 4 | [The Roots](https://en.wikipedia.org/wiki/The_Roots) | Q1052139: American hip-hop band |
| 11 | black-thought | Black Thought | 90s | East Coast | rapper | 4 | 6 | [Black Thought](https://en.wikipedia.org/wiki/Black_Thought) | Q880598: American rapper (born 1973) |
| 12 | slum-village | Slum Village | 90s | Detroit | — | 2 | 4 | [Slum Village](https://en.wikipedia.org/wiki/Slum_Village) | Q1950423: American hip-hop group |
| 13 | kmd | KMD | 90s | East Coast | — | 1 | 3 | [KMD](https://en.wikipedia.org/wiki/KMD) | Q2569242: American hip hop trio |
| 14 | u-god | U-God | 90s | East Coast | rapper | 4 | 6 | [U-God](https://en.wikipedia.org/wiki/U-God) | Q733198: American rapper (born 1970) |
| 15 | masta-killa | Masta Killa | 90s | East Coast | rapper | 4 | 6 | [Masta Killa](https://en.wikipedia.org/wiki/Masta_Killa) | Q733802: American rapper (born 1969) |
| 16 | cappadonna | Cappadonna | 90s | East Coast | rapper | 4 | 6 | [Cappadonna](https://en.wikipedia.org/wiki/Cappadonna) | Q969016: American rapper (born 1968) |
| 17 | junior-mafia | Junior M.A.F.I.A. | 90s | East Coast | — | 2 | 4 | [Junior M.A.F.I.A.](https://en.wikipedia.org/wiki/Junior_M.A.F.I.A.) | Q2735737: American hip-hop group |
| 18 | state-property | State Property | 2000s | East Coast | — | 1 | 3 | [State Property (group)](https://en.wikipedia.org/wiki/State_Property_(group)) | Q7603475: American hip hop group |
| 19 | terror-squad | Terror Squad | 90s | East Coast | — | 2 | 4 | [Terror Squad (group)](https://en.wikipedia.org/wiki/Terror_Squad_(group)) | Q749546: American hip-hop collective |
| 20 | dj-khaled | DJ Khaled | 2000s | Florida | producer | 4 | 6 | [DJ Khaled](https://en.wikipedia.org/wiki/DJ_Khaled) | Q80805: American DJ, rapper, and record producer (born 1975) |
| 21 | meek-mill | Meek Mill | 2010s | East Coast | rapper | 4 | 7 | [Meek Mill](https://en.wikipedia.org/wiki/Meek_Mill) | Q1897911: American rapper (born 1987) |
| 22 | wiz-khalifa | Wiz Khalifa | 2010s | East Coast | rapper | 2 | 5 | [Wiz Khalifa](https://en.wikipedia.org/wiki/Wiz_Khalifa) | Q117139: American rapper and singer-songwriter (born 1987) |
| 23 | t-pain | T-Pain | 2000s | Florida | rapper | 4 | 6 | [T-Pain](https://en.wikipedia.org/wiki/T-Pain) | Q221155: American singer and rapper (born 1984) |
| 24 | nelly | Nelly | 2000s | Midwest | rapper | 2 | 5 | [Nelly](https://en.wikipedia.org/wiki/Nelly) | Q218992: American rapper (born 1974) |
| 25 | royce-da-59 | Royce da 5'9" | 2000s | Detroit | rapper | 4 | 8 | [Royce da 5'9"](https://en.wikipedia.org/wiki/Royce_da_5'9%22) | Q314909: American rapper (born 1977) |
| 26 | d12 | D12 | 2000s | Detroit | — | 4 | 7 | [D12](https://en.wikipedia.org/wiki/D12) | Q154543: American hip hop group |
| 27 | proof | Proof | 2000s | Detroit | rapper | 4 | 6 | [Proof (rapper)](https://en.wikipedia.org/wiki/Proof_(rapper)) | Q314597: American rapper (1973–2006) |
| 28 | obie-trice | Obie Trice | 2000s | Detroit | rapper | 2 | 5 | [Obie Trice](https://en.wikipedia.org/wiki/Obie_Trice) | Q313146: American rapper (born 1977) |
| 29 | evidence | Evidence | 2000s | West Coast | rapper | 2 | 4 | [Evidence (musician)](https://en.wikipedia.org/wiki/Evidence_(musician)) | Q1237694: American rapper and record producer from California |
| 30 | dilated-peoples | Dilated Peoples | 2000s | West Coast | — | 2 | 4 | [Dilated Peoples](https://en.wikipedia.org/wiki/Dilated_Peoples) | Q905438: American hip-hop group |
| 31 | tech-n9ne | Tech N9ne | 2000s | Midwest | rapper | 2 | 5 | [Tech N9ne](https://en.wikipedia.org/wiki/Tech_N9ne) | Q359303: American rapper (born 1971) |
| 32 | waka-flocka-flame | Waka Flocka Flame | 2010s | Atlanta | rapper | 2 | 4 | [Waka Flocka Flame](https://en.wikipedia.org/wiki/Waka_Flocka_Flame) | Q571125: American rapper (born 1986) |
| 33 | big-krit | Big K.R.I.T. | 2010s | South | rapper | 2 | 5 | [Big K.R.I.T.](https://en.wikipedia.org/wiki/Big_K.R.I.T.) | Q2902279: American rapper and record producer (born 1986) |
| 34 | rae-sremmurd | Rae Sremmurd | 2010s | Atlanta | — | 1 | 2 | [Rae Sremmurd](https://en.wikipedia.org/wiki/Rae_Sremmurd) | Q18123226: American hip-hop duo |
| 35 | childish-gambino | Childish Gambino | 2010s | Atlanta | rapper | 1 | 2 | [Donald Glover](https://en.wikipedia.org/wiki/Donald_Glover) | Q1239933: American actor and musician (born 1983) |
| 36 | jermaine-dupri | Jermaine Dupri | 90s | Atlanta | producer | 4 | 7 | [Jermaine Dupri](https://en.wikipedia.org/wiki/Jermaine_Dupri) | Q349434: American record producer (born 1972) |
| 37 | kris-kross | Kris Kross | 90s | Atlanta | — | 1 | 3 | [Kris Kross](https://en.wikipedia.org/wiki/Kris_Kross) | Q1361074: American hip-hop group |
| 38 | hot-boys | Hot Boys | 90s | New Orleans | — | 4 | 7 | [Hot Boys](https://en.wikipedia.org/wiki/Hot_Boys) | Q1630689: American hip hop group |
| 39 | big-tymers | Big Tymers | 2000s | New Orleans | — | 2 | 5 | [Big Tymers](https://en.wikipedia.org/wiki/Big_Tymers) | Q859463: American hip hop duo |
| 40 | the-click | The Click | 90s | West Coast | — | 1 | 3 | [The Click (group)](https://en.wikipedia.org/wiki/The_Click_(group)) | Q3296430: American hip hop group |
| 41 | da-lench-mob | Da Lench Mob | 90s | West Coast | — | 1 | 2 | [Da Lench Mob](https://en.wikipedia.org/wiki/Da_Lench_Mob) | Q936288: American rap trio from California |
| 42 | consequence | Consequence | 2000s | East Coast | rapper | 2 | 4 | [Consequence (rapper)](https://en.wikipedia.org/wiki/Consequence_(rapper)) | Q517448: American rapper (born 1977) |
| 43 | flipmode-squad | Flipmode Squad | 90s | East Coast | — | 1 | 2 | [Flipmode Squad](https://en.wikipedia.org/wiki/Flipmode_Squad) | Q3073768: American hip-hop collective |
| 44 | slaughterhouse | Slaughterhouse | 2010s | East Coast | — | 2 | 5 | [Slaughterhouse (group)](https://en.wikipedia.org/wiki/Slaughterhouse_(group)) | Q574919: American hip-hop group |

## Relationships

Source → target follows the graph conventions (featured → main artist, crew head → member, label head → signee, mentor → protégé). A song with two lead artists runs from the second-listed to the first-listed. \* = existing artist. ♪ = has an audio preview.

| id | Type / subtype | Source → target | Year | Label | ♪ | Source |
|---|---|---|---|---|---|---|
| rel_1137 | collective / co_founded | EPMD → Erick Sermon\* | — | EPMD co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/EPMD) |
| rel_1138 | collective / member_of | EPMD → Redman\* | — | Hit Squad |  | [Wikipedia](https://en.wikipedia.org/wiki/EPMD) |
| rel_1139 | collective / member_of | EPMD → Das EFX\* | — | Hit Squad |  | [Wikipedia](https://en.wikipedia.org/wiki/EPMD) |
| rel_1140 | collective / member_of | EPMD → Keith Murray\* | — | Hit Squad |  | [Wikipedia](https://en.wikipedia.org/wiki/EPMD) |
| rel_1141 | mentorship / signed_to | Jam Master Jay → Onyx\* | — | Signed to JMJ Records |  | [Wikipedia](https://en.wikipedia.org/wiki/Jam_Master_Jay) |
| rel_1142 | mentorship / signed_to | Jam Master Jay → 50 Cent\* | — | Signed to JMJ Records |  | [Wikipedia](https://en.wikipedia.org/wiki/Jam_Master_Jay) |
| rel_1143 | collective / member_of | Marley Marl → Big Daddy Kane\* | — | Juice Crew |  | [Wikipedia](https://en.wikipedia.org/wiki/Marley_Marl) |
| rel_1144 | collaborative / produced_by | Marley Marl → LL Cool J\* | 1990 | Mama Said Knock You Out (1990) |  | [Wikipedia](https://en.wikipedia.org/wiki/Marley_Marl) |
| rel_1145 | mentorship / discovered_by | Irv Gotti → Ja Rule | 1991 | Discovered his group Cash Money Click (1991); signed him to Murder Inc. |  | [Wikipedia](https://en.wikipedia.org/wiki/Irv_Gotti) [Wikipedia](https://en.wikipedia.org/wiki/Ja_Rule) |
| rel_1146 | collaborative / produced_by | Irv Gotti → Jay-Z\* | 1998 | Can I Get A... (1998), co-producer |  | [Wikipedia](https://en.wikipedia.org/wiki/Irv_Gotti) |
| rel_1147 | mentorship / discovered_by | Irv Gotti → DMX\* | 1997 | Def Jam signed DMX through Gotti (1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Irv_Gotti) [Wikipedia](https://en.wikipedia.org/wiki/Ruff_Ryders_Entertainment) |
| rel_1148 | collective / co_founded | The Diplomats → Cam'ron\* | 1997 | Formed the Diplomats (1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/The_Diplomats) |
| rel_1149 | collective / co_founded | The Diplomats → Jim Jones | 1997 | Formed the Diplomats (1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/The_Diplomats) [Wikipedia](https://en.wikipedia.org/wiki/Jim_Jones_(rapper)) |
| rel_1150 | collective / member_of | The Diplomats → Juelz Santana\* | 1999 | Joined the Diplomats (1999) |  | [Wikipedia](https://en.wikipedia.org/wiki/The_Diplomats) |
| rel_1151 | mentorship / signed_to | Roc-A-Fella Records\* → The Diplomats | 2001 | Signed to Roc-A-Fella (2001) |  | [Wikipedia](https://en.wikipedia.org/wiki/The_Diplomats) |
| rel_1152 | collective / co_founded | Clipse → Pusha T\* | 1994 | Clipse (formed 1994) |  | [Wikipedia](https://en.wikipedia.org/wiki/Clipse) |
| rel_1153 | collective / co_founded | Clipse → Malice\* | 1994 | Clipse (formed 1994) |  | [Wikipedia](https://en.wikipedia.org/wiki/Clipse) |
| rel_1154 | mentorship / discovered_by | Pharrell Williams\* → Clipse | — | Discovered by Pharrell Williams |  | [Wikipedia](https://en.wikipedia.org/wiki/Clipse) |
| rel_1155 | collective / co_founded | The Roots → Black Thought | 1987 | Formed the Roots (1987) |  | [Wikipedia](https://en.wikipedia.org/wiki/The_Roots) |
| rel_1156 | collective / co_founded | Slum Village → J Dilla\* | — | Slum Village co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/Slum_Village) |
| rel_1157 | collective / member_of | KMD → MF DOOM\* | — | KMD, as Zev Love X |  | [Wikipedia](https://en.wikipedia.org/wiki/KMD) |
| rel_1158 | collective / member_of | Wu-Tang Clan\* → U-God | — | Wu-Tang Clan member |  | [Wikipedia](https://en.wikipedia.org/wiki/U-God) |
| rel_1159 | collective / member_of | Wu-Tang Clan\* → Masta Killa | — | Wu-Tang Clan member, the last to join |  | [Wikipedia](https://en.wikipedia.org/wiki/Masta_Killa) |
| rel_1160 | collective / member_of | Wu-Tang Clan\* → Cappadonna | — | Wu-Tang Clan member (debuted as an affiliate, 1995) |  | [Wikipedia](https://en.wikipedia.org/wiki/Cappadonna) |
| rel_1161 | mentorship / mentored_by | Cappadonna → U-God | — | Mentored U-God in rap |  | [Wikipedia](https://en.wikipedia.org/wiki/U-God) [Wikipedia](https://en.wikipedia.org/wiki/Cappadonna) |
| rel_1162 | mentorship / mentored_by | GZA\* → Masta Killa | — | Mentored Masta Killa |  | [Wikipedia](https://en.wikipedia.org/wiki/Masta_Killa) |
| rel_1163 | collective / member_of | Ghostface Killah\* → Cappadonna | — | Theodore Unit |  | [Wikipedia](https://en.wikipedia.org/wiki/Cappadonna) |
| rel_1164 | mentorship / mentored_by | The Notorious B.I.G.\* → Junior M.A.F.I.A. | — | The Notorious B.I.G. was the group's "godfather" |  | [Wikipedia](https://en.wikipedia.org/wiki/Junior_M.A.F.I.A.) |
| rel_1165 | collective / member_of | Junior M.A.F.I.A. → Lil' Kim\* | — | Junior M.A.F.I.A. |  | [Wikipedia](https://en.wikipedia.org/wiki/Junior_M.A.F.I.A.) |
| rel_1166 | collective / member_of | State Property → Beanie Sigel\* | 2000 | Leads State Property (formed 2000) |  | [Wikipedia](https://en.wikipedia.org/wiki/State_Property_(group)) |
| rel_1167 | collective / member_of | State Property → Freeway\* | 2000 | State Property (formed 2000) |  | [Wikipedia](https://en.wikipedia.org/wiki/State_Property_(group)) |
| rel_1168 | mentorship / signed_to | Roc-A-Fella Records\* → State Property | — | Signed to Roc-A-Fella |  | [Wikipedia](https://en.wikipedia.org/wiki/State_Property_(group)) |
| rel_1169 | collective / co_founded | Terror Squad → Fat Joe\* | — | Terror Squad founding member |  | [Wikipedia](https://en.wikipedia.org/wiki/Terror_Squad_(group)) |
| rel_1170 | collective / member_of | Terror Squad → DJ Khaled | — | DJ and producer for Terror Squad |  | [Wikipedia](https://en.wikipedia.org/wiki/DJ_Khaled) |
| rel_1171 | mentorship / signed_to | Rick Ross\* → Meek Mill | 2011 | Signed to Maybach Music Group (2011) |  | [Wikipedia](https://en.wikipedia.org/wiki/Meek_Mill) |
| rel_1172 | mentorship / signed_to | T.I.\* → Meek Mill | 2008 | Signed to Grand Hustle (2008) |  | [Wikipedia](https://en.wikipedia.org/wiki/Meek_Mill) |
| rel_1173 | collective / co_founded | T-Pain → Lil Wayne\* | 2008 | Formed the duo T-Wayne (2008) |  | [Wikipedia](https://en.wikipedia.org/wiki/T-Pain) |
| rel_1174 | collective / co_founded | Royce da 5'9" → Eminem\* | 1998 | Formed Bad Meets Evil (1998) |  | [Wikipedia](https://en.wikipedia.org/wiki/Royce_da_5'9") |
| rel_1175 | collective / co_founded | Royce da 5'9" → DJ Premier\* | 2014 | Formed PRhyme (2014) |  | [Wikipedia](https://en.wikipedia.org/wiki/Royce_da_5'9") |
| rel_1176 | collective / co_founded | Slaughterhouse → Royce da 5'9" | 2008 | Formed Slaughterhouse (2008) |  | [Wikipedia](https://en.wikipedia.org/wiki/Slaughterhouse_(group)) [Wikipedia](https://en.wikipedia.org/wiki/Royce_da_5'9") |
| rel_1177 | mentorship / signed_to | Eminem\* → Slaughterhouse | — | Signed to Shady Records (Welcome to: Our House, 2012) |  | [Wikipedia](https://en.wikipedia.org/wiki/Slaughterhouse_(group)) |
| rel_1178 | collective / co_founded | D12 → Proof | 1996 | Formed D12 (1996) |  | [Wikipedia](https://en.wikipedia.org/wiki/D12) [Wikipedia](https://en.wikipedia.org/wiki/Proof_(rapper)) |
| rel_1179 | collective / member_of | D12 → Eminem\* | — | D12 |  | [Wikipedia](https://en.wikipedia.org/wiki/D12) |
| rel_1180 | mentorship / signed_to | Eminem\* → Obie Trice | 2000 | Signed to Shady Records (2000) |  | [Wikipedia](https://en.wikipedia.org/wiki/Obie_Trice) |
| rel_1181 | collective / co_founded | Dilated Peoples → Evidence | 1992 | Formed Dilated Peoples (1992) |  | [Wikipedia](https://en.wikipedia.org/wiki/Dilated_Peoples) |
| rel_1182 | collective / co_founded | Evidence → The Alchemist\* | — | Step Brothers |  | [Wikipedia](https://en.wikipedia.org/wiki/Evidence_(musician)) |
| rel_1183 | mentorship / signed_to | Gucci Mane\* → Waka Flocka Flame | 2009 | Signed to 1017 Records (2009) |  | [Wikipedia](https://en.wikipedia.org/wiki/Waka_Flocka_Flame) |
| rel_1184 | mentorship / discovered_by | Jermaine Dupri → Kris Kross | — | Discovered and formed Kris Kross |  | [Wikipedia](https://en.wikipedia.org/wiki/Jermaine_Dupri) [Wikipedia](https://en.wikipedia.org/wiki/Kris_Kross) |
| rel_1185 | mentorship / signed_to | Jermaine Dupri → Da Brat\* | — | Signed to So So Def (Funkdafied, 1994) |  | [Wikipedia](https://en.wikipedia.org/wiki/Jermaine_Dupri) |
| rel_1186 | collective / co_founded | Hot Boys → B.G.\* | 1997 | Hot Boys (formed 1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Hot_Boys) |
| rel_1187 | collective / co_founded | Hot Boys → Lil Wayne\* | 1997 | Hot Boys (formed 1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Hot_Boys) |
| rel_1188 | collective / co_founded | Hot Boys → Juvenile\* | 1997 | Hot Boys (formed 1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Hot_Boys) |
| rel_1189 | collective / co_founded | Hot Boys → Turk\* | 1997 | Hot Boys (formed 1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Hot_Boys) |
| rel_1190 | collective / co_founded | Big Tymers → Birdman\* | 1997 | Big Tymers (formed 1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Big_Tymers) |
| rel_1191 | collective / co_founded | Big Tymers → Mannie Fresh\* | 1997 | Big Tymers (formed 1997) |  | [Wikipedia](https://en.wikipedia.org/wiki/Big_Tymers) |
| rel_1192 | collective / member_of | The Click → E-40\* | — | The Click, with his siblings and cousin |  | [Wikipedia](https://en.wikipedia.org/wiki/The_Click_(group)) |
| rel_1193 | collaborative / produced_by | Ice Cube\* → Da Lench Mob | 1992 | Guerillas in tha Mist (1992), executive producer |  | [Wikipedia](https://en.wikipedia.org/wiki/Da_Lench_Mob) |
| rel_1194 | familial / cousin | Q-Tip\* → Consequence | — | Cousins |  | [Wikipedia](https://en.wikipedia.org/wiki/Consequence_(rapper)) |
| rel_1195 | mentorship / signed_to | Kanye West\* → Consequence | 2007 | Debut album on GOOD Music (2007) |  | [Wikipedia](https://en.wikipedia.org/wiki/Consequence_(rapper)) |
| rel_1196 | collective / co_founded | Busta Rhymes\* → Flipmode Squad | 1993 | Formed and fronted Flipmode Squad (1993) |  | [Wikipedia](https://en.wikipedia.org/wiki/Flipmode_Squad) |
| rel_1197 | collaborative / featured_on | EPMD → Nas\* | 2021 | EPMD 2 (2021) | ♪ | [Genius](https://genius.com/Nas-epmd-2-lyrics) |
| rel_1198 | collaborative / featured_on | Method Man\* → EPMD | 1999 | Symphony 2000 (1999) | ♪ | [Genius](https://genius.com/Epmd-symphony-2000-lyrics) |
| rel_1199 | collaborative / featured_on | Marley Marl → KRS-One\* | 2007 | Hip Hop Lives (I Come Back) (2007) |  | [Genius](https://genius.com/Krs-one-and-marley-marl-hip-hop-lives-i-come-back-lyrics) |
| rel_1200 | collaborative / featured_on | Tragedy Khadafi\* → Marley Marl | 1991 | America Eats the Young (1991) |  | [Genius](https://genius.com/Marley-marl-america-eats-the-young-lyrics) |
| rel_1201 | collaborative / featured_on | Ice-T → The Game\* | 2022 | One Time (2022) |  | [Genius](https://genius.com/The-game-one-time-lyrics) |
| rel_1202 | collaborative / featured_on | Ice-T → The Alchemist\* | 2022 | The Horns of Abraxas (2022) |  | [Genius](https://genius.com/Roc-marciano-and-the-alchemist-the-horns-of-abraxas-lyrics) |
| rel_1203 | collaborative / featured_on | Ja Rule → Jay-Z\* | 1998 | Can I Get A… (1998) |  | [Genius](https://genius.com/Jay-z-can-i-get-a-lyrics) |
| rel_1204 | collaborative / featured_on | Ja Rule → Fat Joe\* | 2002 | What’s Luv? (2002) | ♪ | [Genius](https://genius.com/Fat-joe-whats-luv-lyrics) |
| rel_1205 | collaborative / featured_on | Cam'ron\* → Jim Jones | 2004 | Crunk Muzik (2004) |  | [Genius](https://genius.com/The-diplomats-and-jim-jones-crunk-muzik-lyrics) |
| rel_1206 | collaborative / featured_on | Juelz Santana\* → Jim Jones | 2008 | Pop Champagne (2008) | ♪ | [Genius](https://genius.com/Jim-jones-and-ron-browz-pop-champagne-lyrics) |
| rel_1207 | collaborative / featured_on | Freeway\* → The Diplomats | 2003 | My Love (2003) | ♪ | [Genius](https://genius.com/The-diplomats-my-love-lyrics) |
| rel_1208 | collaborative / featured_on | The Diplomats → Twista\* | 2004 | Get Retarded (2004) |  | [Genius](https://genius.com/Dj-kay-slay-get-retarded-lyrics) |
| rel_1209 | collaborative / featured_on | Kendrick Lamar\* → Clipse | 2025 | Chains & Whips (2025) |  | [Genius](https://genius.com/Clipse-and-kendrick-lamar-chains-and-whips-lyrics) |
| rel_1210 | collaborative / featured_on | Clipse → Kanye West\* | 2019 | Use This Gospel (2019) | ♪ | [Genius](https://genius.com/Kanye-west-use-this-gospel-lyrics) |
| rel_1211 | collaborative / featured_on | Common\* → The Roots | 1999 | Act Too (Love of My Life) (1999) |  | [Genius](https://genius.com/The-roots-act-too-love-of-my-life-lyrics) |
| rel_1212 | collaborative / featured_on | Talib Kweli\* → The Roots | 2002 | Rolling with Heat (2002) |  | [Genius](https://genius.com/The-roots-rolling-with-heat-lyrics) |
| rel_1213 | collaborative / featured_on | Black Thought → Freddie Gibbs\* | 2019 | Education (2019) |  | [Genius](https://genius.com/Freddie-gibbs-and-madlib-education-lyrics) |
| rel_1214 | collaborative / featured_on | Black Thought → Benny the Butcher\* | 2019 | Crowns for Kings (2019) |  | [Genius](https://genius.com/Benny-the-butcher-crowns-for-kings-lyrics) |
| rel_1215 | collaborative / featured_on | Kanye West\* → Slum Village | 2004 | Selfish (2004) | ♪ | [Genius](https://genius.com/Slum-village-selfish-lyrics) |
| rel_1216 | collaborative / featured_on | Slum Village → Common\* | 2000 | Thelonius (2000) | ♪ | [Genius](https://genius.com/Common-thelonius-lyrics) |
| rel_1217 | collaborative / featured_on | Brand Nubian\* → KMD | 1991 | Nitty Gritty (1991) | ♪ | [Genius](https://genius.com/Kmd-nitty-gritty-lyrics) |
| rel_1218 | collaborative / featured_on | Busta Rhymes\* → KMD | 1991 | Nitty Gritty (Dog Spelled Backwards Mix) (1991) |  | [Genius](https://genius.com/Kmd-nitty-gritty-dog-spelled-backwards-mix-lyrics) |
| rel_1219 | collaborative / featured_on | Method Man\* → U-God | 2009 | Wu-Tang (2009) |  | [Genius](https://genius.com/U-god-wu-tang-lyrics) |
| rel_1220 | collaborative / featured_on | U-God → RZA\* | 1998 | Domestic Violence (1998) |  | [Genius](https://genius.com/Rza-domestic-violence-lyrics) |
| rel_1221 | collaborative / featured_on | Masta Killa → RZA\* | 2003 | Grits (2003) | ♪ | [Genius](https://genius.com/Rza-grits-lyrics) |
| rel_1222 | collaborative / featured_on | Masta Killa → Raekwon\* | 1995 | Glaciers of Ice (1995) |  | [Genius](https://genius.com/Raekwon-glaciers-of-ice-lyrics) |
| rel_1223 | collaborative / featured_on | Cappadonna → Raekwon\* | 1995 | Ice Cream (1995) |  | [Genius](https://genius.com/Raekwon-ice-cream-lyrics) |
| rel_1224 | collaborative / featured_on | Cappadonna → Redman\* | 2000 | Buck 50 (2000) | ♪ | [Genius](https://genius.com/Ghostface-killah-buck-50-lyrics) |
| rel_1225 | collaborative / featured_on | Cam'ron\* → Junior M.A.F.I.A. | 1997 | Young Casanovas (1997) |  | [Genius](https://genius.com/Junior-mafia-young-casanovas-lyrics) |
| rel_1226 | collaborative / featured_on | Method Man\* → Junior M.A.F.I.A. | 2005 | Nothing Wrong (2005) |  | [Genius](https://genius.com/Junior-mafia-nothing-wrong-lyrics) |
| rel_1227 | collaborative / featured_on | Big Pun\* → Terror Squad | 1999 | Watcha Gonna Do? (1999) | ♪ | [Genius](https://genius.com/Terror-squad-watcha-gonna-do-lyrics) |
| rel_1228 | collaborative / featured_on | Big L\* → Terror Squad | 2004 | Bring ’Em Back (2004) | ♪ | [Genius](https://genius.com/Terror-squad-bring-em-back-lyrics) |
| rel_1229 | collaborative / featured_on | Lil Wayne\* → DJ Khaled | 2011 | I’m On One (2011) | ♪ | [Genius](https://genius.com/Dj-khaled-im-on-one-lyrics) |
| rel_1230 | collaborative / featured_on | Drake\* → DJ Khaled | 2016 | For Free (2016) | ♪ | [Genius](https://genius.com/Dj-khaled-for-free-lyrics) |
| rel_1231 | collaborative / featured_on | Drake\* → Meek Mill | 2018 | Going Bad (2018) | ♪ | [Genius](https://genius.com/Meek-mill-going-bad-lyrics) |
| rel_1232 | collaborative / featured_on | Meek Mill → Wale\* | 2011 | Ambition (2011) | ♪ | [Genius](https://genius.com/Wale-ambition-lyrics) |
| rel_1233 | collaborative / featured_on | Wiz Khalifa → Snoop Dogg\* | 2011 | Young, Wild & Free (2011) |  | [Genius](https://genius.com/Snoop-dogg-and-wiz-khalifa-young-wild-and-free-lyrics) |
| rel_1234 | collaborative / featured_on | Wiz Khalifa → Mac Miller\* | 2011 | Keep Floatin’ (2011) |  | [Genius](https://genius.com/Mac-miller-keep-floatin-lyrics) |
| rel_1235 | collaborative / featured_on | T-Pain → Rick Ross\* | 2009 | Maybach Music 2 (2009) | ♪ | [Genius](https://genius.com/Rick-ross-maybach-music-2-lyrics) |
| rel_1236 | collaborative / featured_on | T-Pain → Kanye West\* | 2007 | Good Life (2007) | ♪ | [Genius](https://genius.com/Kanye-west-good-life-lyrics) |
| rel_1237 | collaborative / featured_on | Paul Wall\* → Nelly | 2005 | Grillz (2005) | ♪ | [Genius](https://genius.com/Nelly-grillz-lyrics) |
| rel_1238 | collaborative / featured_on | Nicki Minaj\* → Nelly | 2013 | Get Like Me (2013) | ♪ | [Genius](https://genius.com/Nelly-get-like-me-lyrics) |
| rel_1239 | collaborative / featured_on | J. Cole\* → Royce da 5'9" | 2018 | Boblo Boat (2018) | ♪ | [Genius](https://genius.com/Royce-da-59-boblo-boat-lyrics) |
| rel_1240 | collaborative / featured_on | Royce da 5'9" → Big Sean\* | 2012 | 100 (2012) | ♪ | [Genius](https://genius.com/Big-sean-100-lyrics) |
| rel_1241 | collaborative / featured_on | 50 Cent\* → D12 | 2002 | Rap Game (2002) |  | [Genius](https://genius.com/D12-rap-game-lyrics) |
| rel_1242 | collaborative / featured_on | B-Real\* → D12 | 2004 | American Psycho II (2004) | ♪ | [Genius](https://genius.com/D12-american-psycho-ii-lyrics) |
| rel_1243 | collaborative / featured_on | Proof → Eminem\* | 1995 | F#@!in’ Backstabber (1995) |  | [Genius](https://genius.com/Eminem-f-in-backstabber-lyrics) |
| rel_1244 | collaborative / featured_on | 50 Cent\* → Proof | 2005 | Forgive Me (2005) |  | [Genius](https://genius.com/Proof-forgive-me-lyrics) |
| rel_1245 | collaborative / featured_on | DMX\* → Obie Trice | 2003 | Go To Sleep (2003) |  | [Genius](https://genius.com/Eminem-obie-trice-and-dmx-go-to-sleep-lyrics) |
| rel_1246 | collaborative / featured_on | 50 Cent\* → Obie Trice | 2003 | We All Die One Day (2003) | ♪ | [Genius](https://genius.com/Obie-trice-we-all-die-one-day-lyrics) |
| rel_1247 | collaborative / featured_on | Raekwon\* → Evidence | 2011 | The Red Carpet (2011) | ♪ | [Genius](https://genius.com/Evidence-the-red-carpet-lyrics) |
| rel_1248 | collaborative / featured_on | Evidence → Boldy James\* | 2020 | Grey October (2020) |  | [Genius](https://genius.com/Boldy-james-and-the-alchemist-grey-october-lyrics) |
| rel_1249 | collaborative / featured_on | Dilated Peoples → The Alchemist\* | 2004 | For the Record (2004) |  | [Genius](https://genius.com/The-alchemist-for-the-record-lyrics) |
| rel_1250 | collaborative / featured_on | Kanye West\* → Dilated Peoples | 2004 | This Way (2004) | ♪ | [Genius](https://genius.com/Dilated-peoples-this-way-lyrics) |
| rel_1251 | collaborative / featured_on | Kendrick Lamar\* → Tech N9ne | 2013 | Fragile (2013) |  | [Genius](https://genius.com/Tech-n9ne-fragile-lyrics) |
| rel_1252 | collaborative / featured_on | Eminem\* → Tech N9ne | 2015 | Speedom (Wwc2) (2015) | ♪ | [Genius](https://genius.com/Tech-n9ne-speedom-wwc2-lyrics) |
| rel_1253 | collaborative / featured_on | Wale\* → Waka Flocka Flame | 2010 | No Hands (2010) | ♪ | [Genius](https://genius.com/Waka-flocka-flame-no-hands-lyrics) |
| rel_1254 | collaborative / featured_on | Waka Flocka Flame → A$AP Ferg\* | 2013 | Murda Something (2013) | ♪ | [Genius](https://genius.com/A-ap-ferg-murda-something-lyrics) |
| rel_1255 | collaborative / featured_on | Bun B\* → Big K.R.I.T. | 2013 | Shine On (2013) |  | [Genius](https://genius.com/Big-krit-shine-on-lyrics) |
| rel_1256 | collaborative / featured_on | Kendrick Lamar\* → Big K.R.I.T. | 2012 | They Ready (2012) |  | [Genius](https://genius.com/Dj-khaled-they-ready-lyrics) |
| rel_1257 | collaborative / featured_on | Gucci Mane\* → Rae Sremmurd | 2016 | Black Beatles (2016) | ♪ | [Genius](https://genius.com/Rae-sremmurd-black-beatles-lyrics) |
| rel_1258 | collaborative / featured_on | Juicy J\* → Rae Sremmurd | 2018 | Powerglide (2018) | ♪ | [Genius](https://genius.com/Rae-sremmurd-swae-lee-and-slim-jxmmi-powerglide-lyrics) |
| rel_1259 | collaborative / featured_on | Childish Gambino → Chance The Rapper\* | 2013 | Favorite Song (2013) |  | [Genius](https://genius.com/Chance-the-rapper-favorite-song-lyrics) |
| rel_1260 | collaborative / featured_on | Childish Gambino → 21 Savage\* | 2018 | monster (2018) | ♪ | [Genius](https://genius.com/21-savage-monster-lyrics) |
| rel_1261 | collaborative / featured_on | Ludacris\* → Jermaine Dupri | 2001 | Welcome To Atlanta (2001) |  | [Genius](https://genius.com/Jermaine-dupri-welcome-to-atlanta-lyrics) |
| rel_1262 | collaborative / featured_on | Jermaine Dupri → Young Thug\* | 2014 | New Atlanta (2014) |  | [Genius](https://genius.com/Migos-new-atlanta-lyrics) |
| rel_1263 | collaborative / featured_on | Da Brat\* → Kris Kross | 1994 | Da Bomb (1994) |  | [Genius](https://genius.com/Kris-kross-da-bomb-lyrics) |
| rel_1264 | collaborative / featured_on | Redman\* → Kris Kross | 1995 | Tonite’s tha Night (Redman Remix) (1995) | ♪ | [Genius](https://genius.com/Kris-kross-tonites-tha-night-redman-remix-lyrics) |
| rel_1265 | collaborative / featured_on | Hot Boys → The Notorious B.I.G.\* | 1999 | Hope You Niggas Sleep (1999) | ♪ | [Genius](https://genius.com/The-notorious-big-hope-you-niggas-sleep-lyrics) |
| rel_1266 | collaborative / featured_on | Birdman\* → Hot Boys | 1997 | Blood Thicker (1997) |  | [Genius](https://genius.com/Hot-boys-blood-thicker-lyrics) |
| rel_1267 | collaborative / featured_on | Juvenile\* → Big Tymers | 2000 | #1 Stunna (2000) |  | [Genius](https://genius.com/Big-tymers-1-stunna-lyrics) |
| rel_1268 | collaborative / featured_on | Lil Wayne\* → Big Tymers | 1998 | Millionaire Dream (1998) |  | [Genius](https://genius.com/Big-tymers-millionaire-dream-lyrics) |
| rel_1269 | collaborative / featured_on | The Click → Mack 10\* | 2000 | Nigga Shit (2000) |  | [Genius](https://genius.com/E-40-nigga-shit-lyrics) |
| rel_1270 | collaborative / featured_on | The Click → Spice 1\* | 1996 | Why You Wanna Funk? (1996) | ♪ | [Genius](https://genius.com/Spice-1-why-you-wanna-funk-lyrics) |
| rel_1271 | collaborative / featured_on | B-Real\* → Da Lench Mob | 1992 | Ain’t Got No Class (1992) |  | [Genius](https://genius.com/Da-lench-mob-aint-got-no-class-lyrics) |
| rel_1272 | collaborative / featured_on | Cam'ron\* → Consequence | 2005 | Gone (2005) |  | [Genius](https://genius.com/Kanye-west-gone-lyrics) |
| rel_1273 | collaborative / featured_on | Consequence → A Tribe Called Quest\* | 2016 | The Killing Season (2016) | ♪ | [Genius](https://genius.com/A-tribe-called-quest-the-killing-season-lyrics) |
| rel_1274 | collaborative / featured_on | Buckshot\* → Flipmode Squad | 1998 | We Got U Opin (Part 2) (1998) | ♪ | [Genius](https://genius.com/Flipmode-squad-we-got-u-opin-part-2-lyrics) |
| rel_1275 | collaborative / featured_on | CeeLo Green\* → Slaughterhouse | 2012 | My Life (2012) |  | [Genius](https://genius.com/Slaughterhouse-my-life-lyrics) |
| rel_1276 | collaborative / featured_on | Slaughterhouse → T.I.\* | 2012 | Hard White (Remix) (2012) |  | [Genius](https://genius.com/Yelawolf-hard-white-remix-lyrics) |
| rel_1277 | collaborative / featured_on | Meek Mill → T-Pain | 2012 | Bag of Money (2012) | ♪ | [Genius](https://genius.com/Wale-bag-of-money-lyrics) |
| rel_1278 | collaborative / featured_on | T-Pain → Wiz Khalifa | 2010 | Black and Yellow (G-Mix) (2010) |  | [Genius](https://genius.com/Wiz-khalifa-black-and-yellow-g-mix-lyrics) |
| rel_1279 | collaborative / featured_on | T-Pain → Tech N9ne | 2013 | B.I.T.C.H. (2013) |  | [Genius](https://genius.com/Tech-n9ne-bitch-lyrics) |
| rel_1280 | collaborative / featured_on | Big K.R.I.T. → DJ Khaled | 2012 | They Ready (2012) | ♪ | [Genius](https://genius.com/Dj-khaled-they-ready-lyrics) |
| rel_1281 | collaborative / featured_on | Big Tymers → Hot Boys | 1999 | I Need A Hot Girl (1999) | ♪ | [Genius](https://genius.com/Hot-boys-i-need-a-hot-girl-lyrics) |
| rel_1282 | collaborative / featured_on | Big K.R.I.T. → The Roots | 2011 | Make My (2011) | ♪ | [Genius](https://genius.com/The-roots-make-my-lyrics) |
| rel_1283 | collaborative / featured_on | Wiz Khalifa → Tech N9ne | 2013 | See Me (2013) | ♪ | [Genius](https://genius.com/Tech-n9ne-see-me-lyrics) |
| rel_1284 | collaborative / featured_on | Meek Mill → DJ Khaled | 2019 | Weather the Storm (2019) | ♪ | [Genius](https://genius.com/Dj-khaled-weather-the-storm-lyrics) |
| rel_1285 | collaborative / featured_on | Wiz Khalifa → DJ Khaled | 2016 | Forgive Me Father (2016) | ♪ | [Genius](https://genius.com/Dj-khaled-forgive-me-father-lyrics) |
| rel_1286 | collaborative / featured_on | Obie Trice → D12 | 2004 | Loyalty (2004) | ♪ | [Genius](https://genius.com/D12-loyalty-lyrics) |
| rel_1287 | collaborative / featured_on | Big K.R.I.T. → Tech N9ne | 2013 | That’s My Kid (2013) |  | [Genius](https://genius.com/Tech-n9ne-thats-my-kid-lyrics) |
| rel_1288 | collaborative / featured_on | Jermaine Dupri → Nelly | 2008 | Stepped On My J’z (2008) | ♪ | [Genius](https://genius.com/Nelly-stepped-on-my-jz-lyrics) |
| rel_1289 | collaborative / featured_on | Black Thought → Royce da 5'9" | 2016 | Rap on Steroids (2016) |  | [Genius](https://genius.com/Royce-da-59-rap-on-steroids-lyrics) |
| rel_1290 | collaborative / featured_on | Waka Flocka Flame → Jim Jones | 2011 | 848 (2011) | ♪ | [Genius](https://genius.com/Jim-jones-848-lyrics) |
| rel_1291 | collaborative / featured_on | Black Thought → Meek Mill | 2010 | Philadelphia Born and Raised (2010) |  | [Genius](https://genius.com/Meek-mill-philadelphia-born-and-raised-lyrics) |
| rel_1292 | collaborative / featured_on | Jermaine Dupri → Clipse | 2002 | Let’s Talk About It (2002) | ♪ | [Genius](https://genius.com/Clipse-lets-talk-about-it-lyrics) |
| rel_1293 | collaborative / featured_on | U-God → Masta Killa | 2006 | Iron God Chamber (2006) |  | [Genius](https://genius.com/Masta-killa-iron-god-chamber-lyrics) |
| rel_1294 | collaborative / featured_on | Obie Trice → Proof | 2005 | 72nd & Central (2005) |  | [Genius](https://genius.com/Proof-72nd-and-central-lyrics) |
| rel_1295 | collaborative / featured_on | Slaughterhouse → D12 | 2013 | Beat Goes On (2013) |  | [Genius](https://genius.com/D-k-king-doka-beat-goes-on-lyrics) |
| rel_1296 | collaborative / featured_on | Ice-T → D12 | 2026 | Nightmare Walking (2026) | ♪ | [Genius](https://genius.com/D12-xzibit-and-ice-t-nightmare-walking-lyrics) |
| rel_1297 | collaborative / featured_on | Ja Rule → Jermaine Dupri | 2000 | Girl is Mine (2000) |  | [Genius](https://genius.com/Jagged-edge-girl-is-mine-lyrics) |
| rel_1298 | collaborative / featured_on | Clipse → Royce da 5'9" | 2002 | Mr. Baller (2002) |  | [Genius](https://genius.com/Royce-da-59-mr-baller-lyrics) |
| rel_1299 | collaborative / featured_on | Clipse → Nelly | 2003 | #1 (Wally Remix) (2003) |  | [Genius](https://genius.com/Nelly-1-wally-remix-lyrics) |
| rel_1300 | collaborative / featured_on | Proof → Slum Village | 2006 | Ez Up (Remix) (2006) |  | [Genius](https://genius.com/Slum-village-ez-up-remix-lyrics) |
| rel_1301 | collaborative / featured_on | Jim Jones → U-God | 2009 | Magnum Force (2009) |  | [Genius](https://genius.com/U-god-magnum-force-lyrics) |
| rel_1302 | collaborative / featured_on | Cappadonna → Masta Killa | 2025 | Eagle Claw (2025) |  | [Genius](https://genius.com/Masta-killa-raekwon-and-cappadonna-eagle-claw-lyrics) |
| rel_1303 | collaborative / featured_on | Royce da 5'9" → Proof | 2006 | When I Was Young (2006) |  | [Genius](https://genius.com/Proof-when-i-was-young-lyrics) |
| rel_1304 | collaborative / featured_on | Black Thought → Dilated Peoples | 2001 | Hard Hitters (2001) | ♪ | [Genius](https://genius.com/Dilated-peoples-hard-hitters-lyrics) |
| rel_1305 | collaborative / featured_on | Nelly → Jim Jones | 2006 | Throw Some D’s (Remix) (2006) | ♪ | [Genius](https://genius.com/Rich-boy-throw-some-ds-remix-lyrics) |

## Crews

Crew ids don't match any artist id, so none turns into a hub plate.

| Crew id | Name | Members | Source |
|---|---|---|---|
| hit-squad (new) | Hit Squad | epmd, redman, das-efx, keith-murray | [Wikipedia](https://en.wikipedia.org/wiki/EPMD) |
| juice-crew (new) | Juice Crew | marley-marl, big-daddy-kane | [Wikipedia](https://en.wikipedia.org/wiki/Marley_Marl) |
| murder-inc (new) | Murder Inc. | irv-gotti, ja-rule | [Wikipedia](https://en.wikipedia.org/wiki/Irv_Gotti) [Wikipedia](https://en.wikipedia.org/wiki/Ja_Rule) |
| dipset (new) | The Diplomats (Dipset) | the-diplomats, cam-ron, jim-jones, juelz-santana | [Wikipedia](https://en.wikipedia.org/wiki/The_Diplomats) |
| ruff-ryders (new) | Ruff Ryders | dmx, eve, jadakiss, sheek-louch, styles-p, swizz-beatz | [Wikipedia](https://en.wikipedia.org/wiki/Ruff_Ryders_Entertainment) |
| no-limit (new) | No Limit Records | master-p, snoop-dogg, mystikal, c-murder, fiend, silkk-the-shocker, mia-x | [Wikipedia](https://en.wikipedia.org/wiki/No_Limit_Records) |
| rap-a-lot (new) | Rap-A-Lot Records | scarface, willie-d, bun-b, pimp-c, do-or-die, z-ro, devin-the-dude (the last five from the article's roster list, added on approval) | [Wikipedia](https://en.wikipedia.org/wiki/Rap-A-Lot_Records) |
| bad-meets-evil (new) | Bad Meets Evil | royce-da-59, eminem | [Wikipedia](https://en.wikipedia.org/wiki/Royce_da_5%279%22) |
| prhyme (new) | PRhyme | royce-da-59, dj-premier | [Wikipedia](https://en.wikipedia.org/wiki/Royce_da_5%279%22) |
| step-brothers (new) | Step Brothers | evidence, the-alchemist | [Wikipedia](https://en.wikipedia.org/wiki/Evidence_(musician)) |
| t-wayne (new) | T-Wayne | t-pain, lil-wayne | [Wikipedia](https://en.wikipedia.org/wiki/T-Pain) |
| theodore-unit (new) | Theodore Unit | ghostface-killah, cappadonna | [Wikipedia](https://en.wikipedia.org/wiki/Cappadonna) |
| wu-tang (existing, extended) | Wu-Tang Clan | + u-god, masta-killa, cappadonna | [Wikipedia](https://en.wikipedia.org/wiki/U-God) [Wikipedia](https://en.wikipedia.org/wiki/Masta_Killa) [Wikipedia](https://en.wikipedia.org/wiki/Cappadonna) |
| good-music (existing, extended) | GOOD Music | + consequence | [Wikipedia](https://en.wikipedia.org/wiki/Consequence_(rapper)) |
| roc-a-fella (existing, extended) | Roc-A-Fella Records | + the-diplomats, state-property | [Wikipedia](https://en.wikipedia.org/wiki/The_Diplomats) [Wikipedia](https://en.wikipedia.org/wiki/State_Property_(group)) |

## Audio

I ran a copy of `scripts/fetch-audio.js` (only its graph path changed) on a temporary graph that held just the 109 new song links, so no existing relationship could be touched. Then I hand-checked each match against the Genius song (title, version, credited artists, year).

- **Raw result:** US pass 66 found / 38 not found / 5 skipped; GB pass 45 found / 42 not found / 5 skipped / 17 other recording (skipped by the one-recording rule).
- **Skipped as descriptions** (titles with "&" or "and"), so no preview: rel_1209 Chains & Whips, rel_1233 Young, Wild & Free, rel_1278 Black and Yellow (G-Mix), rel_1291 Philadelphia Born and Raised, rel_1294 72nd & Central.

**Kept: 52 previews** (33 with US and GB, 18 US only, 1 GB only).
- Edited, radio and remastered versions of the same recording were accepted, as in earlier batches: rel_1215 "Selfish (Radio)", rel_1288 "Stepped On My J'z (Edited)", rel_1265 "Hope You N****s Sleep … [2005 Remaster]".
- Album-year differences of one year were accepted where the title, version and credits match: rel_1292 "Let's Talk About It" (iTunes 2001, Genius 2002) and rel_1305 "Throw Some D's Remix" (iTunes 2007, Genius 2006; same remix credits).
- Many iTunes entries credit only the lead artist (e.g. "I'm On One (feat. Drake, Rick Ross & Lil Wayne)" by DJ Khaled). The song is right.

**Dropped: 16 matches** (not confirmed to be the same recording)
- **Instrumentals (3):** rel_1199 "Hip Hop Lives (Instrumental)"; rel_1213 "Education (Instrumental)"; rel_1241 "Rap Game (Instrumental)".
- **Wrong version (4):** rel_1218 "Nitty Gritty (Dog Spelled Backwards Mix)" matched the original "Nitty Gritty"; rel_1261 "Welcome To Atlanta" matched the "Coast 2 Coast Radio Remix" with P. Diddy and Snoop Dogg; rel_1263 "Da Bomb" matched "Da Bomb (The Explosive Mix)" (1996); rel_1211 "Act Too (Love of My Life)" matched a 2005 release, while the song is from 1999 and the GB pass found a different track id.
- **Year doesn't match, so it can't be confirmed (2):** rel_1219 "Wu-Tang" (Genius 2009, iTunes 2014); rel_1301 "Magnum Force" (Genius 2009, iTunes 2014, credits also add Sheek Louch).
- **Wrong songs (7):** rel_1205 "Crunk Muzik" (Cam'ron, 2004) matched "Crunk Muzik" by Jim Jones, DJ Drama, Fivio Foreign & Ditta (2022); rel_1226 "Nothing Wrong" matched "Wrong Method" by Method; rel_1234 "Keep Floatin'" matched "Floating" by Mac Miller; rel_1249 "For the Record" matched "The Release Party"; rel_1262 "New Atlanta" matched "Welcome to Atlanta"; rel_1287 "That's My Kid" matched "Close Your Eyes (feat. Kiddo A.I.)"; rel_1293 "Iron God Chamber" matched Ghostface Killah's "Winter Warz".

**Not found in either pass: 41.** Those rows simply have no ▶ button.

## Left out or not verified

**Artists left out (5 of 49):**
- **No Limit Records, Rap-A-Lot Records, Ruff Ryders:** modelled as crews only (`no-limit`, `rap-a-lot`, `ruff-ryders`), with no artist node, the same as Bad Boy, Death Row and Def Jam. This needs no audit exception (record labels aren't groups), and their members still group together. **Decision for you:** if you want them as nodes, they need audit exceptions like roc-a-fella and griselda.
- **Flavor Unit:** the article names only Queen Latifah (not a node) and doesn't mention Naughty by Nature, so it has no sourced link.
- **Gravediggaz:** only one sourced link (RZA). Under the 2-link minimum (the DJ Dahi precedent) it isn't added.

**How collaborations were chosen.** Same rules as batch 3:
- For each new artist, up to 2 links to existing artists: the plan's expected links first, then the most-viewed shared song on Genius. Pairs that already had a structural link were skipped.
- Then links between new artists, at most 3 per artist.
- Every song was checked on its Genius song page (`/songs/:id`): both artists credited as lead or featured, a full release date, not a cypher, mixtape, live, demo or leaked version, and 6 credited artists or fewer.
- A remix was used only when no original credited both artists.
- Producer credits weren't used.

**Expected links from the plan not added:**
- The Roots → Mos Def and J Dilla. The 2-link cap was used by Common and Talib Kweli; Black Thought is linked structurally.
- State Property → Memphis Bleek. The State Property article doesn't name him.
- DJ Khaled → Fat Joe and Rick Ross. Their shared songs are posse cuts over the 6-credit limit, and Fat Joe is linked through Terror Squad.
- Rap-A-Lot roster: on approval (27 Dec), a label article's roster list counts as a source. Bun B, Pimp C, Do or Die, Z-Ro and Devin the Dude (listed under "Rap-A-Lot 4 Life (J Prince Sr)") are now in the rap-a-lot crew. The other names on the list (Geto Boys, Mike Dean, Trae tha Truth, Yukmouth, Outlawz, Tela, Baby Mobb, Finesse2tymes, Almighty Jay, YBN Nahmir) aren't in the graph.

**Facts considered but not added:**
- **Wiz Khalifa signing Juicy J and Ty Dolla Sign to Taylor Gang:** both signees are older than Wiz, which breaks the mentorship rule.
- **Big Pun in Terror Squad:** the article doesn't state his membership, so he gets the song "Watcha Gonna Do?" instead.
- **Kris Kross discovery year:** sources disagree (1990 vs 1991), so the edge has no year.

## Corrections to existing data (made on approval, 27 Dec)

- **rel_ds20** Master P → Mia X: the label was "No Limit Records — First Lady of No Limit" (1994), with no source. Now "First female rapper signed to No Limit Records (1995)", year 1995, source [Wikipedia: Mia X](https://en.wikipedia.org/wiki/Mia_X): "In 1995, Mia X was signed to Master P's label No Limit Records…" and "She was the first female rapper to be signed by No Limit Records." The year was wrong too.
- **Audit exception for evidence** added to `REVIEWED_DESCRIPTION_EXCEPTIONS`; the audit now prints "All Wikipedia metadata is valid!".

## Flags

- **Regions vs the plan:** Nelly and Tech N9ne are Midwest (St. Louis and Kansas City), not South. Detroit for D12, Proof, Royce da 5'9", Obie Trice and Slum Village. Wiz Khalifa and Clipse are East Coast (Pittsburgh; Virginia Beach).
- **Roles:** producer for Marley Marl, Jam Master Jay, Irv Gotti, Jermaine Dupri and DJ Khaled. Groups have no role, as before.
- **Cappadonna in Wu-Tang Clan:** his article's lead says he is a member. Check you agree before he goes into the wu-tang crew.
- **Kanye West → Consequence (signed to GOOD Music):** both were born in 1977. Kanye was the established one, which is the "established" half of the mentorship rule.
- **The Diplomats** is an artist node (the group) and also the crew `dipset`, with the members Cam'ron, Jim Jones and Juelz Santana. The crew id doesn't match the artist id, so there's no hub plate.
- **Jam Master Jay** has only 2 links (JMJ Records signed Onyx and 50 Cent). He has no Genius artist page, so the 🎤 check will always say "No collaboration found" for him.
- **"Both featured" songs (11):** both artists are guests on someone else's song, used only when no lead-artist song existed (e.g. "Buck 50", "They Ready", "Bag of Money"). The direction runs from the second-listed guest to the first.
- **Remixes (7 links):** "Nitty Gritty (Dog Spelled Backwards Mix)", "Tonite's tha Night (Redman Remix)", "Hard White (Remix)", "Black and Yellow (G-Mix)", "#1 (Wally Remix)", "Ez Up (Remix)", "Throw Some D's (Remix)".
- **Released this year:** 1 song is dated 2026 ("Nightmare Walking", D12 with Ice-T).
- **Not connected (pre-existing):** Bones and Sesh form a component with no path to the rest of the graph. nines and knucks are hidden. Every new artist reaches the main graph.
- **Layout:** this adds 44 nodes and new crews, so it needs a new layout and a GRAPH_CACHE_VERSION bump at release. No new ring producers were added to `producer-ids.js`; Marley Marl, Irv Gotti and Jermaine Dupri are candidates if you want them on the ring.
- **Size:** 442 artists (440 drawn) and 1,265 relationships, up from 398 and 1,096.
