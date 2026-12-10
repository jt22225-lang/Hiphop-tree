# Batch 1 review: 90s East Coast golden era

Generated 2026-12-10. Not pushed. graph.json: 237 → 290 artists, 567 → 733 relationships (rel_604–rel_769), 40 → 46 collectives.

## Gate output (raw)

```

> hiphop-tree-backend@1.0.0 validate
> node validate-graph.js

✓ JSON parsing successful
✓ Artist IDs unique (290 artists)
✓ Relationship IDs unique (733 relationships)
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
---
🔍 Auditing Wikipedia metadata for all artists...

Total artists with metadata.wikipediaUrl: 282

Checking batch 1 (50 pages)...
Checking batch 2 (50 pages)...
Checking batch 3 (50 pages)...
Checking batch 4 (50 pages)...
Checking batch 5 (50 pages)...
Checking batch 6 (32 pages)...

✅ All Wikipedia metadata is valid!
exit 0
```

## New artists (53)

Links = total new relationships (of which to artists already in the graph).

| # | id | Wikipedia title | Wikidata | Era | Region | Role | Links (to existing) |
|---|---|---|---|---|---|---|---|
| 1 | naughty-by-nature | [Naughty by Nature](https://en.wikipedia.org/wiki/Naughty_by_Nature) | Q785051: Naughty by Nature, American hip hop trio | 90s | East Coast | group | 4 (3) |
| 2 | group-home | [Group Home](https://en.wikipedia.org/wiki/Group_Home) | Q1547725: Group Home, American rap duo | 90s | East Coast | group | 5 (1) |
| 3 | da-youngstas | [Da Youngsta's](https://en.wikipedia.org/wiki/Da_Youngsta%27s) | Q3011549: Da Youngstas, American hip hop group | 90s | East Coast | group | 4 (2) |
| 4 | da-bush-babees | [Da Bush Babees](https://en.wikipedia.org/wiki/Da_Bush_Babees) | Q1156378: Da Bush Babees, band | 90s | East Coast | group | 3 (2) |
| 5 | mic-geronimo | [Mic Geronimo](https://en.wikipedia.org/wiki/Mic_Geronimo) | Q3307944: Mic Geronimo, American rapper | 90s | East Coast | rapper | 4 (3) |
| 6 | gang-starr | [Gang Starr](https://en.wikipedia.org/wiki/Gang_Starr) | Q844524: Gang Starr, East Coast hip hop duo | 90s | East Coast | group | 6 (1) |
| 7 | guru | [Guru (rapper)](https://en.wikipedia.org/wiki/Guru_(rapper)) | Q974795: Guru, American rapper (1961–2010) | 90s | East Coast | rapper | 6 (1) |
| 8 | the-beatnuts | [The Beatnuts](https://en.wikipedia.org/wiki/The_Beatnuts) | Q1389109: The Beatnuts, American hip hop group | 90s | East Coast | group | 5 (1) |
| 9 | jeru-the-damaja | [Jeru the Damaja](https://en.wikipedia.org/wiki/Jeru_the_Damaja) | Q693586: Jeru the Damaja, American rapper | 90s | East Coast | rapper | 4 (1) |
| 10 | big-shug | [Big Shug](https://en.wikipedia.org/wiki/Big_Shug) | Q2902337: Big Shug, American rapper | 90s | East Coast | rapper | 4 (1) |
| 11 | a-tribe-called-quest | [A Tribe Called Quest](https://en.wikipedia.org/wiki/A_Tribe_Called_Quest) | Q300602: A Tribe Called Quest, American hip hop group | 90s | East Coast | group | 6 (1) |
| 12 | phife-dawg | [Phife Dawg](https://en.wikipedia.org/wiki/Phife_Dawg) | Q1370892: Phife Dawg, American rapper (1970–2016) | 90s | East Coast | rapper | 5 (2) |
| 13 | ali-shaheed-muhammad | [Ali Shaheed Muhammad](https://en.wikipedia.org/wiki/Ali_Shaheed_Muhammad) | Q579206: Ali Shaheed Muhammad, American hip hop DJ and producer | 90s | East Coast | producer | 4 (1) |
| 14 | de-la-soul | [De La Soul](https://en.wikipedia.org/wiki/De_La_Soul) | Q685595: De La Soul, American hip hop group | 90s | East Coast | group | 5 (3) |
| 15 | redman | [Redman (rapper)](https://en.wikipedia.org/wiki/Redman_(rapper)) | Q313138: (no en label), American rapper, record producer and actor (born 1970) | 90s | East Coast | rapper | 6 (1) |
| 16 | erick-sermon | [Erick Sermon](https://en.wikipedia.org/wiki/Erick_Sermon) | Q1347285: Erick Sermon, American rapper and record producer (born 1968) | 90s | East Coast | producer | 5 (1) |
| 17 | keith-murray | [Keith Murray](https://en.wikipedia.org/wiki/Keith_Murray) | Q185364: Keith Murray, American rapper | 90s | East Coast | rapper | 4 (2) |
| 18 | black-moon | [Black Moon (group)](https://en.wikipedia.org/wiki/Black_Moon_(group)) | Q880422: Black Moon, American musical group | 90s | East Coast | group | 4 (1) |
| 19 | buckshot | [Buckshot (rapper)](https://en.wikipedia.org/wiki/Buckshot_(rapper)) | Q259850: Buckshot, American rapper | 90s | East Coast | rapper | 5 (2) |
| 20 | smif-n-wessun | [Smif-N-Wessun](https://en.wikipedia.org/wiki/Smif-N-Wessun) | Q2002410: Smif-n-Wessun, American musical duo | 90s | East Coast | group | 4 (1) |
| 21 | heltah-skeltah | [Heltah Skeltah](https://en.wikipedia.org/wiki/Heltah_Skeltah) | Q1604599: Heltah Skeltah, band | 90s | East Coast | group | 4 (2) |
| 22 | boot-camp-clik | [Boot Camp Clik](https://en.wikipedia.org/wiki/Boot_Camp_Clik) | Q2335828: Boot Camp Clik, hip hop supergroup from Brooklyn, New York | 90s | East Coast | group | 5 (1) |
| 23 | onyx | [Onyx (hip-hop group)](https://en.wikipedia.org/wiki/Onyx_(hip-hop_group)) | Q936693: Onyx, American hip hop group | 90s | East Coast | group | 4 (3) |
| 24 | mop | [M.O.P.](https://en.wikipedia.org/wiki/M.O.P.) | Q1052019: M.O.P., American hip hop duo from New York | 90s | East Coast | group | 5 (2) |
| 25 | lords-of-the-underground | [Lords of the Underground](https://en.wikipedia.org/wiki/Lords_of_the_Underground) | Q1650969: Lords of the Underground, American hip-hop trio | 90s | East Coast | group | 4 (3) |
| 26 | brand-nubian | [Brand Nubian](https://en.wikipedia.org/wiki/Brand_Nubian) | Q897757: Brand Nubian, American hip hop group | 90s | East Coast | group | 5 (1) |
| 27 | grand-puba | [Grand Puba](https://en.wikipedia.org/wiki/Grand_Puba) | Q250287: Grand Puba, American rapper | 90s | East Coast | rapper | 5 (1) |
| 28 | sadat-x | [Sadat X](https://en.wikipedia.org/wiki/Sadat_X) | Q772762: Sadat X, American rapper | 90s | East Coast | rapper | 4 (1) |
| 29 | das-efx | [Das EFX](https://en.wikipedia.org/wiki/Das_EFX) | Q1167627: Das EFX, American hip hop/rap duo | 90s | East Coast | group | 4 (2) |
| 30 | leaders-of-the-new-school | [Leaders of the New School](https://en.wikipedia.org/wiki/Leaders_of_the_New_School) | Q127259: Leaders of the New School, band | 90s | East Coast | group | 2 (1) |
| 31 | organized-konfusion | [Organized Konfusion](https://en.wikipedia.org/wiki/Organized_Konfusion) | Q15069660: Organized Konfusion, American hip hop duo | 90s | East Coast | group | 4 (1) |
| 32 | pharoahe-monch | [Pharoahe Monch](https://en.wikipedia.org/wiki/Pharoahe_Monch) | Q1382233: Pharoahe Monch, American rapper and record producer | 90s | East Coast | rapper | 6 (2) |
| 33 | main-source | [Main Source](https://en.wikipedia.org/wiki/Main_Source) | Q645639: Main Source, Canadian/American hip hop group | 90s | East Coast | group | 3 (1) |
| 34 | large-professor | [Large Professor](https://en.wikipedia.org/wiki/Large_Professor) | Q179026: Large Professor, American rapper and producer | 90s | East Coast | producer | 4 (2) |
| 35 | diamond-d | [Diamond D](https://en.wikipedia.org/wiki/Diamond_D) | Q716928: Diamond D, American hip hop producer | 90s | East Coast | producer | 5 (2) |
| 36 | oc | [O.C. (rapper)](https://en.wikipedia.org/wiki/O.C._(rapper)) | Q629402: O.C., American rapper | 90s | East Coast | rapper | 4 (2) |
| 37 | showbiz-and-ag | [Showbiz and A.G.](https://en.wikipedia.org/wiki/Showbiz_and_A.G.) | Q2572739: Showbiz and A.G., American hip hop duo | 90s | East Coast | group | 4 (3) |
| 38 | buckwild | [Buckwild (music producer)](https://en.wikipedia.org/wiki/Buckwild_(music_producer)) | Q4305279: Buckwild, American hip hop producer | 90s | East Coast | producer | 4 (2) |
| 39 | hi-tek | [Hi-Tek](https://en.wikipedia.org/wiki/Hi-Tek) | Q718856: Hi-Tek, American rapper and producer | 90s | Ohio | producer | 4 (3) |
| 40 | mase | [Mase](https://en.wikipedia.org/wiki/Mase) | Q126927: Mase, American rapper (born 1975) | 90s | East Coast | rapper | 4 (4) |
| 41 | black-rob | [Black Rob](https://en.wikipedia.org/wiki/Black_Rob) | Q2905457: Black Rob, American rapper (1968–2021) | 90s | East Coast | rapper | 4 (3) |
| 42 | craig-mack | [Craig Mack](https://en.wikipedia.org/wiki/Craig_Mack) | Q1138600: Craig Mack, American rapper (1970–2018) | 90s | East Coast | rapper | 3 (3) |
| 43 | lost-boyz | [Lost Boyz](https://en.wikipedia.org/wiki/Lost_Boyz) | Q1815973: Lost Boyz, American band that plays Gangsta rap | 90s | East Coast | group | 4 (2) |
| 44 | camp-lo | [Camp Lo](https://en.wikipedia.org/wiki/Camp_Lo) | Q5027359: Camp Lo, American Hip hop duo | 90s | East Coast | group | 4 (3) |
| 45 | nice-and-smooth | [Nice & Smooth](https://en.wikipedia.org/wiki/Nice_%26_Smooth) | Q2790794: Nice & Smooth, American rap group | 90s | East Coast | group | 4 (3) |
| 46 | cl-smooth | [CL Smooth](https://en.wikipedia.org/wiki/CL_Smooth) | Q938592: CL Smooth, American rapper | 90s | East Coast | rapper | 4 (3) |
| 47 | nore | [N.O.R.E.](https://en.wikipedia.org/wiki/N.O.R.E.) | Q53549: N.O.R.E., American rapper (born 1977) | 90s | East Coast | rapper | 4 (3) |
| 48 | capone-n-noreaga | [Capone-N-Noreaga](https://en.wikipedia.org/wiki/Capone-N-Noreaga) | Q769259: Capone-N-Noreaga, American hip hop duo | 90s | East Coast | group | 4 (2) |
| 49 | tragedy-khadafi | [Tragedy Khadafi](https://en.wikipedia.org/wiki/Tragedy_Khadafi) | Q3536463: Tragedy Khadafi, American rapper | 90s | East Coast | rapper | 4 (2) |
| 50 | cormega | [Cormega](https://en.wikipedia.org/wiki/Cormega) | Q691076: Cormega, American rapper | 90s | East Coast | rapper | 4 (1) |
| 51 | nature | [Nature (rapper)](https://en.wikipedia.org/wiki/Nature_(rapper)) | Q6003519: Nature, American rapper | 90s | East Coast | rapper | 4 (4) |
| 52 | foxy-brown | [Foxy Brown (rapper)](https://en.wikipedia.org/wiki/Foxy_Brown_(rapper)) | Q242620: Foxy Brown, American rapper from New York | 90s | East Coast | rapper | 4 (3) |
| 53 | canibus | [Canibus](https://en.wikipedia.org/wiki/Canibus) | Q734481: Canibus, Jamaican-American rapper and actor | 90s | East Coast | rapper | 4 (2) |

## New relationships (166)

| id | source → target | type / subtype | year | label | audio | source URL |
|---|---|---|---|---|---|---|
| rel_604 | gang-starr → guru | collective / co_founded | 1986 | Gang Starr co-founder |  | https://en.wikipedia.org/wiki/Gang_Starr |
| rel_605 | gang-starr → big-shug | collective / co_founded | 1986 | Gang Starr co-founder |  | https://en.wikipedia.org/wiki/Big_Shug |
| rel_606 | gang-starr → dj-premier | collective / member_of | 1989 | Gang Starr |  | https://en.wikipedia.org/wiki/Gang_Starr |
| rel_607 | gang-starr → jeru-the-damaja | collective / member_of | 1994 | Gang Starr Foundation |  | https://en.wikipedia.org/wiki/Gang_Starr |
| rel_608 | gang-starr → group-home | collective / member_of | 1995 | Gang Starr Foundation |  | https://en.wikipedia.org/wiki/Group_Home |
| rel_609 | gang-starr → mop | collective / member_of | 1994 | Gang Starr Foundation |  | https://en.wikipedia.org/wiki/Gang_Starr |
| rel_610 | a-tribe-called-quest → q-tip | collective / co_founded | 1985 | A Tribe Called Quest co-founder |  | https://en.wikipedia.org/wiki/A_Tribe_Called_Quest |
| rel_611 | a-tribe-called-quest → phife-dawg | collective / co_founded | 1985 | A Tribe Called Quest co-founder |  | https://en.wikipedia.org/wiki/A_Tribe_Called_Quest |
| rel_612 | a-tribe-called-quest → ali-shaheed-muhammad | collective / co_founded | 1985 | A Tribe Called Quest co-founder |  | https://en.wikipedia.org/wiki/A_Tribe_Called_Quest |
| rel_613 | a-tribe-called-quest → de-la-soul | collective / member_of | 1988 | Native Tongues |  | https://en.wikipedia.org/wiki/De_La_Soul |
| rel_614 | black-moon → buckshot | collective / co_founded | 1992 | Black Moon co-founder |  | https://en.wikipedia.org/wiki/Black_Moon_(group) |
| rel_615 | boot-camp-clik → buckshot | collective / member_of | 1993 | Boot Camp Clik |  | https://en.wikipedia.org/wiki/Boot_Camp_Clik |
| rel_616 | boot-camp-clik → smif-n-wessun | collective / member_of | 1993 | Boot Camp Clik |  | https://en.wikipedia.org/wiki/Smif-N-Wessun |
| rel_617 | boot-camp-clik → heltah-skeltah | collective / member_of | 1995 | Boot Camp Clik |  | https://en.wikipedia.org/wiki/Heltah_Skeltah |
| rel_618 | boot-camp-clik → black-moon | collective / member_of | 1993 | Boot Camp Clik |  | https://en.wikipedia.org/wiki/Black_Moon_(group) |
| rel_619 | brand-nubian → grand-puba | collective / co_founded | 1988 | Brand Nubian founder |  | https://en.wikipedia.org/wiki/Brand_Nubian |
| rel_620 | brand-nubian → sadat-x | collective / member_of | 1988 | Brand Nubian |  | https://en.wikipedia.org/wiki/Brand_Nubian |
| rel_621 | leaders-of-the-new-school → busta-rhymes | collective / member_of | 1989 | Leaders of the New School |  | https://en.wikipedia.org/wiki/Leaders_of_the_New_School |
| rel_622 | organized-konfusion → pharoahe-monch | collective / co_founded | 1987 | Organized Konfusion co-founder |  | https://en.wikipedia.org/wiki/Organized_Konfusion |
| rel_623 | main-source → large-professor | collective / co_founded | 1989 | Main Source co-founder |  | https://en.wikipedia.org/wiki/Main_Source |
| rel_624 | large-professor → nas | mentorship / discovered_by | 1991 | Discovered and mentored Nas |  | https://en.wikipedia.org/wiki/Large_Professor |
| rel_625 | lord-finesse → diamond-d | collective / member_of | 1992 | D.I.T.C. |  | https://en.wikipedia.org/wiki/D.I.T.C. |
| rel_626 | lord-finesse → oc | collective / member_of | 1992 | D.I.T.C. |  | https://en.wikipedia.org/wiki/O.C._(rapper) |
| rel_627 | lord-finesse → buckwild | collective / member_of | 1992 | D.I.T.C. |  | https://en.wikipedia.org/wiki/Buckwild_(music_producer) |
| rel_628 | lord-finesse → showbiz-and-ag | collective / member_of | 1992 | D.I.T.C. |  | https://en.wikipedia.org/wiki/Showbiz_and_A.G. |
| rel_629 | nas → foxy-brown | collective / member_of | 1996 | The Firm |  | https://en.wikipedia.org/wiki/The_Firm_(hip-hop_group) |
| rel_630 | nas → cormega | collective / member_of | 1996 | The Firm |  | https://en.wikipedia.org/wiki/The_Firm_(hip-hop_group) |
| rel_631 | nas → nature | collective / former_member | 1997 | The Firm (replaced Cormega) |  | https://en.wikipedia.org/wiki/The_Firm_(hip-hop_group) |
| rel_632 | erick-sermon → redman | mentorship / discovered_by | 1990 | Discovered by Erick Sermon of EPMD |  | https://en.wikipedia.org/wiki/Redman_(rapper) |
| rel_633 | erick-sermon → keith-murray | collective / member_of | 1993 | Def Squad |  | https://en.wikipedia.org/wiki/Def_Squad |
| rel_634 | erick-sermon → das-efx | mentorship / signed_to | 1991 | Signed by EPMD to the Hit Squad |  | https://en.wikipedia.org/wiki/Das_EFX |
| rel_635 | puff-daddy → craig-mack | mentorship / signed_to | 1994 | Bad Boy's first signee |  | https://en.wikipedia.org/wiki/Craig_Mack |
| rel_636 | puff-daddy → mase | mentorship / signed_to | 1996 | Signed to Bad Boy |  | https://en.wikipedia.org/wiki/Mase |
| rel_637 | puff-daddy → black-rob | mentorship / signed_to | 1996 | Signed to Bad Boy |  | https://en.wikipedia.org/wiki/Black_Rob |
| rel_638 | mase → cam-ron | collective / co_founded | 1993 | Children of the Corn |  | https://en.wikipedia.org/wiki/Mase |
| rel_639 | hi-tek → talib-kweli | collective / co_founded | 1997 | Reflection Eternal |  | https://en.wikipedia.org/wiki/Hi-Tek |
| rel_640 | pete-rock → cl-smooth | collective / co_founded | 1991 | Pete Rock & CL Smooth |  | https://en.wikipedia.org/wiki/CL_Smooth |
| rel_641 | lords-of-the-underground → redman | collective / member_of | 1990 | DJ for Lords of the Underground |  | https://en.wikipedia.org/wiki/Redman_(rapper) |
| rel_642 | big-pun → naughty-by-nature | collaborative / featured_on | 1999 | We Could Do It (1999) |  | https://genius.com/Naughty-by-nature-we-could-do-it-lyrics |
| rel_643 | dj-premier → group-home | collaborative / produced_by | 1995 | Livin’ Proof (1995) |  | https://genius.com/Group-home-livin-proof-lyrics |
| rel_644 | mobb-deep → da-youngstas | collaborative / featured_on | 1995 | Bloodshed and War (1995) |  | https://genius.com/Da-youngstas-bloodshed-and-war-lyrics |
| rel_645 | mos-def → da-bush-babees | collaborative / featured_on | 1996 | The Love Song (1996) | ✓ | https://genius.com/Da-bush-babees-the-love-song-lyrics |
| rel_646 | mic-geronimo → dmx | collaborative / featured_on | 2001 | Usual Suspects (Part 2) (2001) |  | https://genius.com/Dmx-usual-suspects-part-2-lyrics |
| rel_647 | guru → big-l | collaborative / featured_on | 2000 | Games (2000) |  | https://genius.com/Big-l-games-lyrics |
| rel_648 | big-pun → the-beatnuts | collaborative / featured_on | 1997 | Off the Books (1997) |  | https://genius.com/The-beatnuts-off-the-books-lyrics |
| rel_649 | dj-premier → jeru-the-damaja | collaborative / produced_by | 1997 | Me Or The Papes (1997) |  | https://genius.com/Jeru-the-damaja-me-or-the-papes-lyrics |
| rel_650 | fat-joe → big-shug | collaborative / featured_on | 2012 | Hardbody (2012) | ✓ | https://genius.com/Big-shug-hardbody-lyrics |
| rel_651 | q-tip → phife-dawg | collaborative / featured_on | 2014 | Dear Dilla (2014) | ✓ | https://genius.com/Phife-dawg-dear-dilla-lyrics |
| rel_652 | ali-shaheed-muhammad → kendrick-lamar | collaborative / produced_by | 2016 | untitled 06 \| 06.30.2014. (2016) | ✓ | https://genius.com/Kendrick-lamar-untitled-06-06302014-lyrics |
| rel_653 | mf-doom → de-la-soul | collaborative / featured_on | 2004 | Rock Co.Kane Flow (2004) |  | https://genius.com/De-la-soul-rock-cokane-flow-lyrics |
| rel_654 | redman → wu-tang-clan | collaborative / featured_on | 2017 | People Say (2017) | ✓ | https://genius.com/Wu-tang-clan-people-say-lyrics |
| rel_655 | erick-sermon → dj-quik | collaborative / featured_on | 2000 | U Ain’t Fresh (2000) |  | https://genius.com/Dj-quik-u-aint-fresh-lyrics |
| rel_656 | keith-murray → ll-cool-j | collaborative / featured_on | 1995 | I Shot Ya (1995) | ✓ | https://genius.com/Ll-cool-j-i-shot-ya-lyrics |
| rel_657 | busta-rhymes → black-moon | collaborative / featured_on | 1999 | The Onslaught (1999) |  | https://genius.com/Black-moon-the-onslaught-lyrics |
| rel_658 | buckshot → eminem | collaborative / featured_on | 2014 | Don’t Front (2014) |  | https://genius.com/Eminem-dont-front-lyrics |
| rel_659 | smif-n-wessun → tupac | collaborative / featured_on | 2002 | Military Minds (2002) |  | https://genius.com/2pac-military-minds-lyrics |
| rel_660 | method-man → heltah-skeltah | collaborative / featured_on | 1998 | Gunz ’N Onez (Iz U Wit Me) (1998) |  | https://genius.com/Heltah-skeltah-gunz-n-onez-iz-u-wit-me-lyrics |
| rel_661 | boot-camp-clik → tupac | collaborative / featured_on | 2005 | Where There Is A Will... (2005) |  | https://genius.com/2pac-where-there-is-a-will-lyrics |
| rel_662 | dmx → onyx | collaborative / featured_on | 1998 | Shut ’Em Down (1998) |  | https://genius.com/Onyx-shut-em-down-lyrics |
| rel_663 | 50-cent → mop | collaborative / featured_on | 2005 | When Death Becomes You (2005) | ✓ | https://genius.com/Mop-when-death-becomes-you-lyrics |
| rel_664 | lords-of-the-underground → pete-rock | collaborative / featured_on | 2008 | The Best Secret (2008) |  | https://genius.com/Pete-rock-the-best-secret-lyrics |
| rel_665 | brand-nubian → beanie-sigel | collaborative / featured_on | 2005 | Bread and Butter (2005) |  | https://genius.com/Beanie-sigel-bread-and-butter-lyrics |
| rel_666 | grand-puba → missy-elliott | collaborative / featured_on | 2005 | My Struggles (2005) | ✓ | https://genius.com/Missy-elliott-my-struggles-lyrics |
| rel_667 | sadat-x → biggie | collaborative / featured_on | 1999 | Come On (1999) | ✓ | https://genius.com/The-notorious-big-come-on-lyrics |
| rel_668 | das-efx → ice-cube | collaborative / featured_on | 1993 | Check Yo Self (1993) |  | https://genius.com/Ice-cube-check-yo-self-lyrics |
| rel_669 | q-tip → organized-konfusion | collaborative / featured_on | 1994 | Let’s Organize (1994) | ✓ | https://genius.com/Organized-konfusion-lets-organize-lyrics |
| rel_670 | talib-kweli → pharoahe-monch | collaborative / featured_on | 2014 | D.R.E.A.M. (2014) |  | https://genius.com/Pharoahe-monch-dream-lyrics |
| rel_671 | pete-rock → main-source | collaborative / produced_by | 1991 | Vamos a Rapiar (1991) |  | https://genius.com/Main-source-vamos-a-rapiar-lyrics |
| rel_672 | pete-rock → lost-boyz | collaborative / featured_on | 1996 | The Yearn (1996) | ✓ | https://genius.com/Lost-boyz-the-yearn-lyrics |
| rel_673 | styles-p → camp-lo | collaborative / featured_on | 2009 | On Smash (2009) |  | https://genius.com/Camp-lo-on-smash-lyrics |
| rel_674 | nice-and-smooth → big-daddy-kane | collaborative / featured_on | 1989 | Pimpin’ Ain’t Easy (1989) |  | https://genius.com/Big-daddy-kane-pimpin-aint-easy-lyrics |
| rel_675 | pharrell-williams → nore | collaborative / featured_on | 1998 | Superthug (1998) |  | https://genius.com/Nore-superthug-lyrics |
| rel_676 | havoc → capone-n-noreaga | collaborative / featured_on | 1996 | Illegal Life (1996) |  | https://genius.com/Capone-n-noreaga-illegal-life-lyrics |
| rel_677 | tragedy-khadafi → nas | collaborative / featured_on | 1997 | Calm Down (1997) |  | https://genius.com/Capone-n-noreaga-calm-down-lyrics |
| rel_678 | canibus → common | collaborative / featured_on | 1997 | Making a Name for Ourselves (1997) | ✓ | https://genius.com/Common-making-a-name-for-ourselves-lyrics |
| rel_679 | method-man → naughty-by-nature | collaborative / featured_on | 2002 | Rock & Roll (2002) |  | https://genius.com/Naughty-by-nature-rock-and-roll-lyrics |
| rel_680 | redman → naughty-by-nature | collaborative / featured_on | 2002 | Rock & Roll (2002) |  | https://genius.com/Naughty-by-nature-rock-and-roll-lyrics |
| rel_681 | naughty-by-nature → eazy-e | collaborative / produced_by | 1996 | Nutz on Ya Chin (1996) | ✓ | https://genius.com/Eazy-e-nutz-on-ya-chin-lyrics |
| rel_682 | jeru-the-damaja → group-home | collaborative / featured_on | 2010 | G.U.R.U. (2010) | ✓ | https://genius.com/Group-home-guru-lyrics |
| rel_683 | big-shug → group-home | collaborative / featured_on | 1995 | So Called Friends (1995) |  | https://genius.com/Group-home-so-called-friends-lyrics |
| rel_684 | pete-rock → da-youngstas | collaborative / featured_on | 1993 | Who’s the Mic Wrecka (1993) | ✓ | https://genius.com/Da-youngstas-whos-the-mic-wrecka-lyrics |
| rel_685 | cl-smooth → da-youngstas | collaborative / featured_on | 1993 | Who’s the Mic Wrecka (1993) | ✓ | https://genius.com/Da-youngstas-whos-the-mic-wrecka-lyrics |
| rel_686 | the-beatnuts → da-youngstas | collaborative / produced_by | 1993 | Wild Child (1993) | ✓ | https://genius.com/Da-youngstas-wild-child-lyrics |
| rel_687 | q-tip → da-bush-babees | collaborative / featured_on | 1996 | 3 MCs (1996) |  | https://genius.com/Da-bush-babees-3-mcs-lyrics |
| rel_688 | ali-shaheed-muhammad → da-bush-babees | collaborative / produced_by | 1994 | We Run Things (It’s Like Dat) (1994) |  | https://genius.com/Da-bush-babees-we-run-things-its-like-dat-lyrics |
| rel_689 | jay-z → mic-geronimo | collaborative / featured_on | 1997 | Single Life (1997) |  | https://genius.com/Mic-geronimo-single-life-lyrics |
| rel_690 | puff-daddy → mic-geronimo | collaborative / featured_on | 1998 | Nothin’ Move But The Money (1998) |  | https://genius.com/Mic-geronimo-nothin-move-but-the-money-lyrics |
| rel_691 | oc → mic-geronimo | collaborative / featured_on | 1995 | Men Vs Many (1995) |  | https://genius.com/Mic-geronimo-men-vs-many-lyrics |
| rel_692 | guru → group-home | collaborative / featured_on | 1995 | Serious Rap Shit (1995) |  | https://genius.com/Group-home-serious-rap-shit-lyrics |
| rel_693 | guru → sadat-x | collaborative / featured_on | 2000 | Games (2000) |  | https://genius.com/Big-l-games-lyrics |
| rel_694 | grand-puba → the-beatnuts | collaborative / featured_on | 1994 | Are You Ready (1994) |  | https://genius.com/The-beatnuts-are-you-ready-lyrics |
| rel_695 | cormega → the-beatnuts | collaborative / featured_on | 2002 | U Crazy (2002) |  | https://genius.com/The-beatnuts-u-crazy-lyrics |
| rel_696 | the-beatnuts → jeru-the-damaja | collaborative / featured_on | 2014 | A.R.M.E.D. (2014) |  | https://genius.com/Jeru-the-damaja-armed-lyrics |
| rel_697 | guru → big-shug | collaborative / featured_on | 1995 | Serious Rap Shit (1995) |  | https://genius.com/Group-home-serious-rap-shit-lyrics |
| rel_698 | hi-tek → phife-dawg | collaborative / featured_on | 2000 | D.R.U.G.S. (2000) |  | https://genius.com/Phife-dawg-drugs-lyrics |
| rel_699 | phife-dawg → cj-fly | collaborative / featured_on | 2013 | Seek Well (2013) |  | https://genius.com/Cj-fly-seek-well-lyrics |
| rel_700 | ali-shaheed-muhammad → phife-dawg | collaborative / produced_by | 1993 | Where Ya At? (1993) |  | https://genius.com/Shaquille-oneal-where-ya-at-lyrics |
| rel_701 | snoop-dogg → de-la-soul | collaborative / featured_on | 2016 | Pain (2016) | ✓ | https://genius.com/De-la-soul-pain-lyrics |
| rel_702 | common → de-la-soul | collaborative / featured_on | 1996 | The Bizness (1996) | ✓ | https://genius.com/De-la-soul-the-bizness-lyrics |
| rel_703 | keith-murray → redman | collaborative / featured_on | 1996 | Da Ill Out (1996) |  | https://genius.com/Redman-da-ill-out-lyrics |
| rel_704 | dj-quik → keith-murray | collaborative / produced_by | 1998 | Home Alone (1998) |  | https://genius.com/R-kelly-home-alone-lyrics |
| rel_705 | smif-n-wessun → black-moon | collaborative / featured_on | 1993 | Black Smif-N-Wessun (1993) |  | https://genius.com/Black-moon-black-smif-n-wessun-lyrics |
| rel_706 | buckshot → cj-fly | collaborative / featured_on | 2013 | Side (2013) |  | https://genius.com/Cj-fly-side-lyrics |
| rel_707 | buckshot → smif-n-wessun | collaborative / featured_on | 2002 | Military Minds (2002) |  | https://genius.com/2pac-military-minds-lyrics |
| rel_708 | heltah-skeltah → statik-selektah | collaborative / featured_on | 2014 | Heltah Selektah (2014) |  | https://genius.com/Statik-selektah-heltah-selektah-lyrics |
| rel_709 | heltah-skeltah → erick-sermon | collaborative / featured_on | 2025 | Spectacle (2025) |  | https://genius.com/Erick-sermon-spectacle-lyrics |
| rel_710 | onyx → dead-prez | collaborative / featured_on | 2003 | Last Days Reloaded (2003) |  | https://genius.com/Dead-prez-last-days-reloaded-lyrics |
| rel_711 | asap-ferg → onyx | collaborative / featured_on | 2014 | We Don’t Fuckin’ Care (2014) |  | https://genius.com/Onyx-we-dont-fuckin-care-lyrics |
| rel_712 | cormega → onyx | collaborative / featured_on | 2014 | The Tunnel (2014) |  | https://genius.com/Onyx-the-tunnel-lyrics |
| rel_713 | mop → pharoahe-monch | collaborative / featured_on | 1999 | No Mercy (1999) |  | https://genius.com/Pharoahe-monch-no-mercy-lyrics |
| rel_714 | mop → fat-joe | collaborative / featured_on | 2003 | Who Got Gunz (2003) |  | https://genius.com/Gang-starr-who-got-gunz-lyrics |
| rel_715 | lords-of-the-underground → ll-cool-j | collaborative / featured_on | 1993 | (NFA) No Frontin Allowed (1993) | ✓ | https://genius.com/Ll-cool-j-nfa-no-frontin-allowed-lyrics |
| rel_716 | da-brat → lords-of-the-underground | collaborative / featured_on | 1999 | One Day (1999) |  | https://genius.com/Lords-of-the-underground-one-day-lyrics |
| rel_717 | brand-nubian → a-tribe-called-quest | collaborative / featured_on | 1991 | Georgie Porgie (1991) |  | https://genius.com/A-tribe-called-quest-georgie-porgie-lyrics |
| rel_718 | sadat-x → grand-puba | collaborative / featured_on | 1995 | Play It Cool (1995) |  | https://genius.com/Grand-puba-play-it-cool-lyrics |
| rel_719 | krs-one → das-efx | collaborative / featured_on | 1995 | Represent the Real (1995) | ✓ | https://genius.com/Das-efx-represent-the-real-lyrics |
| rel_720 | redman → das-efx | collaborative / featured_on | 1998 | Rap Scholar (1998) | ✓ | https://genius.com/Das-efx-rap-scholar-lyrics |
| rel_721 | leaders-of-the-new-school → a-tribe-called-quest | collaborative / featured_on | 1991 | Scenario (1991) | ✓ | https://genius.com/A-tribe-called-quest-scenario-lyrics |
| rel_722 | oc → organized-konfusion | collaborative / featured_on | 1991 | Fudge Pudge (1991) | ✓ | https://genius.com/Organized-konfusion-fudge-pudge-lyrics |
| rel_723 | buckwild → organized-konfusion | collaborative / produced_by | 1994 | Stress (1994) |  | https://genius.com/Organized-konfusion-stress-lyrics |
| rel_724 | pharoahe-monch → j-dilla | collaborative / featured_on | 2006 | Love (2006) |  | https://genius.com/J-dilla-love-lyrics |
| rel_725 | main-source → grand-puba | collaborative / featured_on | 1992 | Heavy Rhyme Experience Theme (1992) |  | https://genius.com/The-brand-new-heavies-heavy-rhyme-experience-theme-lyrics |
| rel_726 | large-professor → nore | collaborative / featured_on | 2013 | Built Pyramids (2013) |  | https://genius.com/Nore-built-pyramids-lyrics |
| rel_727 | q-tip → large-professor | collaborative / featured_on | 2002 | In the Sun (2002) |  | https://genius.com/Large-professor-in-the-sun-lyrics |
| rel_728 | busta-rhymes → diamond-d | collaborative / featured_on | 1997 | This One (1997) |  | https://genius.com/Diamond-d-this-one-lyrics |
| rel_729 | brand-nubian → diamond-d | collaborative / featured_on | 1991 | Show Business (1991) |  | https://genius.com/A-tribe-called-quest-show-business-lyrics |
| rel_730 | pharoahe-monch → diamond-d | collaborative / featured_on | 2014 | Rap Life (2014) |  | https://genius.com/Diamond-d-rap-life-lyrics |
| rel_731 | big-l → oc | collaborative / featured_on | 1997 | Dangerous (1997) |  | https://genius.com/Oc-dangerous-lyrics |
| rel_732 | diamond-d → showbiz-and-ag | collaborative / featured_on | 1992 | Soul Clap (1992) |  | https://genius.com/Showbiz-and-ag-soul-clap-lyrics |
| rel_733 | dj-premier → showbiz-and-ag | collaborative / featured_on | 2012 | South Bronx Shit (2012) |  | https://genius.com/Showbiz-and-ag-south-bronx-shit-lyrics |
| rel_734 | krs-one → showbiz-and-ag | collaborative / featured_on | 1998 | Drop it Heavy (1998) |  | https://genius.com/Showbiz-and-ag-drop-it-heavy-lyrics |
| rel_735 | buckwild → biggie | collaborative / produced_by | 1997 | I Got A Story To Tell (1997) |  | https://genius.com/The-notorious-big-i-got-a-story-to-tell-lyrics |
| rel_736 | buckwild → black-rob | collaborative / produced_by | 2000 | Whoa! (2000) | ✓ | https://genius.com/Black-rob-whoa-lyrics |
| rel_737 | common → hi-tek | collaborative / featured_on | 2000 | Tekzilla (2000) |  | https://genius.com/Hi-tek-tekzilla-lyrics |
| rel_738 | mos-def → hi-tek | collaborative / featured_on | 2001 | Get Ta Steppin’ (2001) |  | https://genius.com/Hi-tek-get-ta-steppin-lyrics |
| rel_739 | mase → biggie | collaborative / featured_on | 1997 | Mo’ Money Mo’ Problems (1997) |  | https://genius.com/The-notorious-big-mo-money-mo-problems-lyrics |
| rel_740 | mase → dmx | collaborative / featured_on | 1998 | Niggaz Done Started Something (1998) | ✓ | https://genius.com/Dmx-niggaz-done-started-something-lyrics |
| rel_741 | black-rob → ol-dirty-bastard | collaborative / featured_on | 2005 | High in the Clouds (2005) |  | https://genius.com/Ol-dirty-bastard-high-in-the-clouds-lyrics |
| rel_742 | lil-kim → black-rob | collaborative / featured_on | 2000 | Espacio (2000) | ✓ | https://genius.com/Black-rob-espacio-lyrics |
| rel_743 | craig-mack → biggie | collaborative / featured_on | 1999 | Let Me Get Down (1999) | ✓ | https://genius.com/The-notorious-big-let-me-get-down-lyrics |
| rel_744 | craig-mack → missy-elliott | collaborative / featured_on | 1999 | Let Me Get Down (1999) |  | https://genius.com/The-notorious-big-let-me-get-down-lyrics |
| rel_745 | lost-boyz → ll-cool-j | collaborative / featured_on | 1997 | Wanna Get Paid (1997) | ✓ | https://genius.com/Ll-cool-j-wanna-get-paid-lyrics |
| rel_746 | canibus → lost-boyz | collaborative / featured_on | 1997 | My Crew (1997) | ✓ | https://genius.com/Lost-boyz-my-crew-lyrics |
| rel_747 | lost-boyz → mop | collaborative / featured_on | 1997 | Focus (1997) |  | https://genius.com/Frankie-cutlass-focus-lyrics |
| rel_748 | camp-lo → de-la-soul | collaborative / featured_on | 2000 | So Good (2000) |  | https://genius.com/De-la-soul-so-good-lyrics |
| rel_749 | camp-lo → rick-ross | collaborative / featured_on | 2016 | Money Dance II (2016) |  | https://genius.com/Justice-league-money-dance-ii-lyrics |
| rel_750 | mac-miller → camp-lo | collaborative / featured_on | 2013 | Meagan Good (2013) |  | https://genius.com/Pete-rock-and-camp-lo-meagan-good-lyrics |
| rel_751 | dj-premier → nice-and-smooth | collaborative / produced_by | 1992 | DWYCK (1992) |  | https://genius.com/Gang-starr-dwyck-lyrics |
| rel_752 | guru → nice-and-smooth | collaborative / produced_by | 1992 | DWYCK (1992) |  | https://genius.com/Gang-starr-dwyck-lyrics |
| rel_753 | slick-rick → nice-and-smooth | collaborative / featured_on | 1994 | Let’s All Get Down (1994) |  | https://genius.com/Nice-and-smooth-lets-all-get-down-lyrics |
| rel_754 | cl-smooth → az | collaborative / featured_on | 2005 | Magic Hour (2005) |  | https://genius.com/Az-magic-hour-lyrics |
| rel_755 | cl-smooth → method-man | collaborative / featured_on | 2006 | They Say (2006) |  | https://genius.com/Method-man-they-say-lyrics |
| rel_756 | nore → french-montana | collaborative / featured_on | 2015 | Off the Rip (2015) | ✓ | https://genius.com/French-montana-off-the-rip-lyrics |
| rel_757 | nore → big-pun | collaborative / featured_on | 1998 | You Came Up (1998) | ✓ | https://genius.com/Big-pun-you-came-up-lyrics |
| rel_758 | tragedy-khadafi → capone-n-noreaga | collaborative / featured_on | 1997 | T.O.N.Y. (Top of New York) (1997) |  | https://genius.com/Capone-n-noreaga-tony-top-of-new-york-lyrics |
| rel_759 | foxy-brown → capone-n-noreaga | collaborative / featured_on | 2000 | Bang Bang (2000) |  | https://genius.com/Capone-n-noreaga-bang-bang-lyrics |
| rel_760 | busta-rhymes → capone-n-noreaga | collaborative / featured_on | 1997 | Driver’s Seat (1997) |  | https://genius.com/Capone-n-noreaga-drivers-seat-lyrics |
| rel_761 | tragedy-khadafi → cormega | collaborative / featured_on | 2001 | They Forced My Hand (2001) | ✓ | https://genius.com/Cormega-they-forced-my-hand-lyrics |
| rel_762 | tragedy-khadafi → havoc | collaborative / featured_on | 1997 | Parole Violators (1997) |  | https://genius.com/Capone-n-noreaga-parole-violators-lyrics |
| rel_763 | nature → 50-cent | collaborative / featured_on | 2002 | Too Hot (2002) |  | https://genius.com/50-cent-too-hot-lyrics |
| rel_764 | nature → az | collaborative / featured_on | 1998 | Love Is Love (1998) |  | https://genius.com/Az-love-is-love-lyrics |
| rel_765 | nature → dr-dre | collaborative / featured_on | 2015 | Everyday (2015) |  | https://genius.com/Nas-everyday-lyrics |
| rel_766 | foxy-brown → nicki-minaj | collaborative / featured_on | 2018 | Coco Chanel (2018) | ✓ | https://genius.com/Nicki-minaj-coco-chanel-lyrics |
| rel_767 | foxy-brown → jay-z | collaborative / featured_on | 1996 | Ain’t No Nigga (1996) |  | https://genius.com/Jay-z-aint-no-nigga-lyrics |
| rel_768 | rakim → canibus | collaborative / featured_on | 2000 | I’ll Buss ’Em U Punish ’Em (2000) | ✓ | https://genius.com/Canibus-ill-buss-em-u-punish-em-lyrics |
| rel_769 | canibus → pharoahe-monch | collaborative / featured_on | 1999 | Hell (1999) |  | https://genius.com/Pharoahe-monch-hell-lyrics |

## Changes after review (approved Dec 2026, commit 59b6a1af)

1. `bad-boy` crew gains mase, black-rob, craig-mack. Source: https://en.wikipedia.org/wiki/Bad_Boy_Records. Fetched sentences: Mase is "Combs's newest protégé"; Black Rob is a "Bad Boy signee"; Craig Mack is "The first signee".
2. Buckwild bio: "Anthony Best known professionally as" → "Anthony Best, known professionally as".
3. `scripts/audit-wikipedia.js` now accepts any Wikidata item whose P31 is musical group (Q215380), or a subclass of it within 5 levels of P279. The reviewed exceptions shrink to slim-williams, roc-a-fella and griselda; with no exceptions at all, these are the only 3 the audit flags. Temp-copy proof: an artist carrying Bad Boy Records (Q798658, "American hip hop record label") is still flagged, and the 10 new groups pass, all P31 Q215380. Subclass walk test: musical duo (Q9212979) is accepted; hip-hop collective, record label, business and human are not.
4. Weight proposal: see the stop report. It is not applied.
5. Later-batch items are logged in expansion/backlog.md.
