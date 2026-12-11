# Expansion batch 2: 90s–2000s regional scenes (West Coast, South, Midwest)

Prepared 2026-12-11. Graph: 341 artists, 895 relationships, 53 crews (batch 1 live: 290 / 733 / 46). New: 51 artists, 162 relationships (rel_770–rel_931), 7 new crews, 4 existing crews extended.

## Gate (raw)

```
$ npm run validate
✓ JSON parsing successful
✓ Artist IDs unique (341 artists)
✓ Relationship IDs unique (895 relationships)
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
Total artists with metadata.wikipediaUrl: 333
Checking batch 1 (50 pages)...
Checking batch 2 (50 pages)...
Checking batch 3 (50 pages)...
Checking batch 4 (50 pages)...
Checking batch 5 (50 pages)...
Checking batch 6 (50 pages)...
Checking batch 7 (33 pages)...
✅ All Wikipedia metadata is valid!
(exit 0)
```

## Artists

| # | id | Name | Era | Region | Role | Weight | Links | Wikipedia | Wikidata (label: description) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | too-short | Too Short | 90s | West Coast | rapper | 4 | 6 | [Too Short](https://en.wikipedia.org/wiki/Too_Short) | Q158223: Too Short: American rapper |
| 2 | e-40 | E-40 | 90s | West Coast | rapper | 4 | 6 | [E-40](https://en.wikipedia.org/wiki/E-40) | Q162634: E-40: American rapper |
| 3 | mac-dre | Mac Dre | 90s | West Coast | rapper | 2 | 4 | [Mac Dre](https://en.wikipedia.org/wiki/Mac_Dre) | Q1368449: Mac Dre: American rapper (1970–2004) |
| 4 | spice-1 | Spice 1 | 90s | West Coast | rapper | 4 | 6 | [Spice 1](https://en.wikipedia.org/wiki/Spice_1) | Q1277055: Spice 1: American rapper |
| 5 | digital-underground | Digital Underground | 90s | West Coast | group | 2 | 4 | [Digital Underground](https://en.wikipedia.org/wiki/Digital_Underground) | Q605778: Digital Underground: American hip hop group |
| 6 | shock-g | Shock G | 90s | West Coast | rapper | 2 | 4 | [Shock G](https://en.wikipedia.org/wiki/Shock_G) | Q922830: Shock G: American rapper (1963–2021) |
| 7 | mc-eiht | MC Eiht | 90s | West Coast | rapper | 2 | 4 | [MC Eiht](https://en.wikipedia.org/wiki/MC_Eiht) | Q531913: MC Eiht: American rapper |
| 8 | comptons-most-wanted | Compton's Most Wanted | 90s | West Coast | group | 1 | 2 | [Compton's Most Wanted](https://en.wikipedia.org/wiki/Compton%27s_Most_Wanted) | Q1122058: Compton's Most Wanted: American hip-hop group |
| 9 | above-the-law | Above the Law | 90s | West Coast | group | 2 | 4 | [Above the Law (group)](https://en.wikipedia.org/wiki/Above_the_Law_(group)) | Q323178: Above the Law: American hip hop group |
| 10 | the-doc | The D.O.C. | 90s | West Coast | rapper | 2 | 4 | [The D.O.C.](https://en.wikipedia.org/wiki/The_D.O.C.) | Q502998: The D.O.C.: American rapper |
| 11 | nate-dogg | Nate Dogg | 90s | West Coast | rapper | 2 | 5 | [Nate Dogg](https://en.wikipedia.org/wiki/Nate_Dogg) | Q47159: (no English label): American singer and rapper (1969-2011) |
| 12 | the-lady-of-rage | The Lady of Rage | 90s | West Coast | rapper | 2 | 4 | [The Lady of Rage](https://en.wikipedia.org/wiki/The_Lady_of_Rage) | Q963740: The Lady of Rage: American actor and rapper (born 1966) |
| 13 | rbx | RBX | 90s | West Coast | rapper | 2 | 4 | [RBX](https://en.wikipedia.org/wiki/RBX) | Q1041341: RBX: American rapper |
| 14 | wc | WC | 90s | West Coast | rapper | 2 | 4 | [WC (rapper)](https://en.wikipedia.org/wiki/WC_(rapper)) | Q443065: WC: American rapper and actor |
| 15 | mack-10 | Mack 10 | 90s | West Coast | rapper | 2 | 4 | [Mack 10](https://en.wikipedia.org/wiki/Mack_10) | Q445417: Mack 10: American rapper and actor |
| 16 | westside-connection | Westside Connection | 90s | West Coast | group | 2 | 4 | [Westside Connection](https://en.wikipedia.org/wiki/Westside_Connection) | Q1143920: Westside Connection: American musical group |
| 17 | xzibit | Xzibit | 90s | West Coast | rapper | 2 | 4 | [Xzibit](https://en.wikipedia.org/wiki/Xzibit) | Q189078: Xzibit: American rapper and actor (born 1974) |
| 18 | the-pharcyde | The Pharcyde | 90s | West Coast | group | 1 | 2 | [The Pharcyde](https://en.wikipedia.org/wiki/The_Pharcyde) | Q1856396: The Pharcyde: American hip hop group |
| 19 | del-the-funky-homosapien | Del the Funky Homosapien | 90s | West Coast | rapper | 2 | 4 | [Del the Funky Homosapien](https://en.wikipedia.org/wiki/Del_the_Funky_Homosapien) | Q608452: Del the Funky Homosapien: American rapper |
| 20 | souls-of-mischief | Souls of Mischief | 90s | West Coast | group | 2 | 4 | [Souls of Mischief](https://en.wikipedia.org/wiki/Souls_of_Mischief) | Q1516678: Souls of Mischief: band |
| 21 | devin-the-dude | Devin the Dude | 90s | Houston | rapper | 2 | 5 | [Devin the Dude](https://en.wikipedia.org/wiki/Devin_the_Dude) | Q1206920: Devin the Dude: American rapper |
| 22 | bone-thugs-n-harmony | Bone Thugs-n-Harmony | 90s | Cleveland | group | 2 | 5 | [Bone Thugs-n-Harmony](https://en.wikipedia.org/wiki/Bone_Thugs-n-Harmony) | Q4444669: Bone Thugs-n-Harmony: American hip hop group |
| 23 | krayzie-bone | Krayzie Bone | 90s | Cleveland | rapper | 2 | 4 | [Krayzie Bone](https://en.wikipedia.org/wiki/Krayzie_Bone) | Q529555: Krayzie Bone: American rapper |
| 24 | twista | Twista | 90s | Chicago | rapper | 2 | 4 | [Twista](https://en.wikipedia.org/wiki/Twista) | Q448638: Twista: American rapper (born 1973) |
| 25 | do-or-die | Do or Die | 90s | Chicago | group | 2 | 4 | [Do or Die (group)](https://en.wikipedia.org/wiki/Do_or_Die_(group)) | Q2398582: Do or Die: American rap trio |
| 26 | 8ball-and-mjg | 8Ball & MJG | 90s | South | group | 2 | 4 | [8Ball & MJG](https://en.wikipedia.org/wiki/8Ball_%26_MJG) | Q1360723: 8Ball & MJG: American hip-hop duo |
| 27 | project-pat | Project Pat | 90s | South | rapper | 2 | 4 | [Project Pat](https://en.wikipedia.org/wiki/Project_Pat) | Q593741: Project Pat: American rapper |
| 28 | gangsta-boo | Gangsta Boo | 90s | South | rapper | 2 | 5 | [Gangsta Boo](https://en.wikipedia.org/wiki/Gangsta_Boo) | Q301988: Gangsta Boo: American rapper (1979–2023) |
| 29 | lord-infamous | Lord Infamous | 90s | South | rapper | 2 | 4 | [Lord Infamous](https://en.wikipedia.org/wiki/Lord_Infamous) | Q975612: Lord Infamous: American rapper (1975-2013) |
| 30 | dj-screw | DJ Screw | 90s | Houston | producer | 8 | 4 | [DJ Screw](https://en.wikipedia.org/wiki/DJ_Screw) | Q743478: DJ Screw: American hip hop DJ (1971-2000) |
| 31 | fat-pat | Fat Pat | 90s | Houston | rapper | 2 | 4 | [Fat Pat](https://en.wikipedia.org/wiki/Fat_Pat) | Q1397912: Fat Pat: American rapper (1970–1998) |
| 32 | lil-keke | Lil' Keke | 90s | Houston | rapper | 2 | 4 | [Lil' Keke](https://en.wikipedia.org/wiki/Lil%27_Keke) | Q1824899: Lil' Keke: American rapper |
| 33 | big-hawk | Big Hawk | 90s | Houston | rapper | 2 | 4 | [Big Hawk](https://en.wikipedia.org/wiki/Big_Hawk) | Q858908: Big Hawk: American rapper (1969–2006) |
| 34 | z-ro | Z-Ro | 2000s | Houston | rapper | 4 | 6 | [Z-Ro](https://en.wikipedia.org/wiki/Z-Ro) | Q135794: Z-Ro: American rapper |
| 35 | paul-wall | Paul Wall | 2000s | Houston | rapper | 2 | 4 | [Paul Wall](https://en.wikipedia.org/wiki/Paul_Wall) | Q709640: Paul Wall: American rapper, actor, jewelry designer and DJ from Texas (born 1981) |
| 36 | slim-thug | Slim Thug | 2000s | Houston | rapper | 2 | 4 | [Slim Thug](https://en.wikipedia.org/wiki/Slim_Thug) | Q512592: Slim Thug: American rapper (born 1980) |
| 37 | chamillionaire | Chamillionaire | 2000s | Houston | rapper | 2 | 4 | [Chamillionaire](https://en.wikipedia.org/wiki/Chamillionaire) | Q299132: Chamillionaire: American rapper (born 1979) |
| 38 | mike-jones | Mike Jones | 2000s | Houston | rapper | 2 | 4 | [Mike Jones (rapper)](https://en.wikipedia.org/wiki/Mike_Jones_(rapper)) | Q954623: Mike Jones: American rapper |
| 39 | willie-d | Willie D | 90s | Houston | rapper | 2 | 4 | [Willie D](https://en.wikipedia.org/wiki/Willie_D) | Q3244998: Willie D: American rapper |
| 40 | bushwick-bill | Bushwick Bill | 90s | Houston | rapper | 1 | 2 | [Bushwick Bill](https://en.wikipedia.org/wiki/Bushwick_Bill) | Q607978: Bushwick Bill: Jamaican rapper (1966–2019) |
| 41 | lil-jon | Lil Jon | 2000s | Atlanta | producer | 8 | 5 | [Lil Jon](https://en.wikipedia.org/wiki/Lil_Jon) | Q294449: (no English label): American rapper and record producer |
| 42 | ying-yang-twins | Ying Yang Twins | 2000s | Atlanta | group | 2 | 4 | [Ying Yang Twins](https://en.wikipedia.org/wiki/Ying_Yang_Twins) | Q942668: Ying Yang Twins: American hip hop duo |
| 43 | young-dro | Young Dro | 2000s | Atlanta | rapper | 2 | 4 | [Young Dro](https://en.wikipedia.org/wiki/Young_Dro) | Q177736: Young Dro: American rapper |
| 44 | pastor-troy | Pastor Troy | 2000s | Atlanta | rapper | 2 | 4 | [Pastor Troy](https://en.wikipedia.org/wiki/Pastor_Troy) | Q2056297: Pastor Troy: American rapper (born 1977) |
| 45 | trick-daddy | Trick Daddy | 2000s | Florida | rapper | 2 | 4 | [Trick Daddy](https://en.wikipedia.org/wiki/Trick_Daddy) | Q919386: Trick Daddy: American rapper and actor from Florida |
| 46 | trina | Trina | 2000s | Florida | rapper | 2 | 4 | [Trina](https://en.wikipedia.org/wiki/Trina) | Q257150: Trina: American rapper |
| 47 | plies | Plies | 2000s | Florida | rapper | 2 | 4 | [Plies (rapper)](https://en.wikipedia.org/wiki/Plies_(rapper)) | Q361649: Plies: American rapper |
| 48 | boosie-badazz | Boosie Badazz | 2000s | South | rapper | 2 | 4 | [Boosie Badazz](https://en.wikipedia.org/wiki/Boosie_Badazz) | Q166454: Boosie Badazz: American rapper from Louisiana |
| 49 | webbie | Webbie | 2000s | South | rapper | 2 | 4 | [Webbie](https://en.wikipedia.org/wiki/Webbie) | Q2605514: Webbie: American rapper |
| 50 | tru | TRU | 90s | New Orleans | group | 2 | 4 | [TRU (group)](https://en.wikipedia.org/wiki/TRU_(group)) | Q1317079: TRU: American hip hop group |
| 51 | fiend | Fiend | 90s | New Orleans | rapper | 2 | 4 | [Fiend (rapper)](https://en.wikipedia.org/wiki/Fiend_(rapper)) | Q5447245: (no English label): American rapper and producer |

## Relationships

Source → target follows the graph conventions (featured → main artist, producer → artist, group/crew head → member, mentor/label → protégé). ♪ = has an audio preview.

| id | Type / subtype | Source → target | Year | Label | ♪ | Source |
|---|---|---|---|---|---|---|
| rel_770 | collective / co_founded | Digital Underground → Shock G | 1987 | Digital Underground co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/Digital_Underground) |
| rel_771 | collective / member_of | Digital Underground → Tupac Shakur * | — | Digital Underground member |  | [Wikipedia](https://en.wikipedia.org/wiki/Digital_Underground) |
| rel_772 | collective / co_founded | Compton's Most Wanted → MC Eiht | — | Compton's Most Wanted founding member |  | [Wikipedia](https://en.wikipedia.org/wiki/Compton%27s_Most_Wanted) |
| rel_773 | mentorship / signed_to | Eazy-E * → Above the Law | 1989 | Signed to Ruthless Records (1989) |  | [Wikipedia](https://en.wikipedia.org/wiki/Above_the_Law_(group)) |
| rel_774 | mentorship / signed_to | Eazy-E * → The D.O.C. | — | Signed to Ruthless Records |  | [Wikipedia](https://en.wikipedia.org/wiki/The_D.O.C.) |
| rel_775 | collective / co_founded | Dr. Dre * → The D.O.C. | 1991 | Death Row Records co-founders (1991) |  | [Wikipedia](https://en.wikipedia.org/wiki/The_D.O.C.) |
| rel_776 | familial / cousin | Snoop Dogg * → Nate Dogg | 1990 | Cousins; formed 213 together (1990) |  | [Wikipedia](https://en.wikipedia.org/wiki/Nate_Dogg) |
| rel_777 | familial / cousin | Snoop Dogg * → RBX | 1992 | Cousins; joined Death Row together (1992) |  | [Wikipedia](https://en.wikipedia.org/wiki/RBX) |
| rel_778 | familial / cousin | Daz Dillinger * → RBX | 1992 | Cousins; joined Death Row together (1992) |  | [Wikipedia](https://en.wikipedia.org/wiki/RBX) |
| rel_779 | collective / co_founded | Westside Connection → Ice Cube * | 1995 | Westside Connection co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/Westside_Connection) |
| rel_780 | collective / co_founded | Westside Connection → Mack 10 | 1995 | Westside Connection co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/Westside_Connection) |
| rel_781 | collective / co_founded | Westside Connection → WC | 1995 | Westside Connection co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/Westside_Connection) |
| rel_782 | collective / member_of | Del the Funky Homosapien → Souls of Mischief | — | Hieroglyphics |  | [Wikipedia](https://en.wikipedia.org/wiki/Del_the_Funky_Homosapien) |
| rel_783 | familial / cousin | Ice Cube * → Del the Funky Homosapien | — | Cousins; Del wrote for Ice Cube's Da Lench Mob |  | [Wikipedia](https://en.wikipedia.org/wiki/Del_the_Funky_Homosapien) |
| rel_784 | mentorship / signed_to | Eazy-E * → Bone Thugs-n-Harmony | 1993 | Signed to Ruthless Records (1993) |  | [Wikipedia](https://en.wikipedia.org/wiki/Bone_Thugs-n-Harmony) |
| rel_785 | collective / co_founded | Bone Thugs-n-Harmony → Krayzie Bone | 1991 | Bone Thugs-n-Harmony founding member |  | [Wikipedia](https://en.wikipedia.org/wiki/Bone_Thugs-n-Harmony) [Wikipedia](https://en.wikipedia.org/wiki/Krayzie_Bone) |
| rel_786 | mentorship / signed_to | Puff Daddy * → 8Ball & MJG | 2004 | Signed to Bad Boy (Living Legends, 2004) |  | [Wikipedia](https://en.wikipedia.org/wiki/8Ball_%26_MJG) |
| rel_787 | familial / sibling | Juicy J * → Project Pat | 1999 | Brothers; Ghetty Green on Juicy J's Hypnotize Minds (1999) |  | [Wikipedia](https://en.wikipedia.org/wiki/Project_Pat) |
| rel_788 | mentorship / discovered_by | DJ Paul * → Gangsta Boo | — | Discovered by DJ Paul; joined Three 6 Mafia |  | [Wikipedia](https://en.wikipedia.org/wiki/Gangsta_Boo) |
| rel_789 | collective / co_founded | DJ Paul * → Lord Infamous | 1991 | Three 6 Mafia co-founder |  | [Wikipedia](https://en.wikipedia.org/wiki/Lord_Infamous) |
| rel_790 | mentorship / influenced | DJ Screw → Travis Scott * | — | Travis Scott cites DJ Screw as a major influence |  | [Wikipedia](https://en.wikipedia.org/wiki/DJ_Screw) |
| rel_791 | collective / member_of | DJ Screw → Fat Pat | — | Screwed Up Click |  | [Wikipedia](https://en.wikipedia.org/wiki/DJ_Screw) |
| rel_792 | collective / member_of | DJ Screw → Lil' Keke | — | Screwed Up Click |  | [Wikipedia](https://en.wikipedia.org/wiki/DJ_Screw) |
| rel_793 | collective / member_of | DJ Screw → Big Hawk | — | Screwed Up Click |  | [Wikipedia](https://en.wikipedia.org/wiki/DJ_Screw) |
| rel_794 | familial / sibling | Big Hawk → Fat Pat | — | Brothers; Dead End Alliance and the Screwed Up Click |  | [Wikipedia](https://en.wikipedia.org/wiki/Fat_Pat) |
| rel_795 | collective / co_founded | Chamillionaire → Paul Wall | 2002 | The Color Changin' Click (2002) |  | [Wikipedia](https://en.wikipedia.org/wiki/Chamillionaire) |
| rel_796 | collective / co_founded | Scarface * → Willie D | 1986 | Geto Boys |  | [Wikipedia](https://en.wikipedia.org/wiki/Willie_D) |
| rel_797 | collective / member_of | Scarface * → Bushwick Bill | 1986 | Geto Boys |  | [Wikipedia](https://en.wikipedia.org/wiki/Bushwick_Bill) |
| rel_798 | mentorship / signed_to | T.I. * → Young Dro | 2003 | Signed to Grand Hustle (2003) |  | [Wikipedia](https://en.wikipedia.org/wiki/Young_Dro) |
| rel_799 | mentorship / signed_to | Pimp C * → Boosie Badazz | 2001 | Signed to Trill Entertainment (2001) |  | [Wikipedia](https://en.wikipedia.org/wiki/Boosie_Badazz) |
| rel_800 | collective / co_founded | TRU → Master P * | 1992 | TRU original member |  | [Wikipedia](https://en.wikipedia.org/wiki/TRU_(group)) |
| rel_801 | collective / co_founded | TRU → C-Murder * | 1992 | TRU original member |  | [Wikipedia](https://en.wikipedia.org/wiki/TRU_(group)) |
| rel_802 | collective / co_founded | TRU → Silkk the Shocker * | 1992 | TRU original member |  | [Wikipedia](https://en.wikipedia.org/wiki/TRU_(group)) |
| rel_803 | mentorship / signed_to | Master P * → Fiend | 1998 | Signed to No Limit (1998) |  | [Wikipedia](https://en.wikipedia.org/wiki/Fiend_(rapper)) |
| rel_804 | collaborative / featured_on | Too Short → Kid Cudi * | 2013 | Girls (2013) | ♪ | [Genius](https://genius.com/Kid-cudi-girls-lyrics) |
| rel_805 | collaborative / featured_on | E-40 → Big Sean * | 2014 | I Don’t Fuck with You (2014) |  | [Genius](https://genius.com/Big-sean-i-dont-fuck-with-you-lyrics) |
| rel_806 | collaborative / featured_on | Warren G * → Mac Dre | 1999 | Fast Money (1999) |  | [Genius](https://genius.com/Mac-dre-fast-money-lyrics) |
| rel_807 | collaborative / featured_on | Tupac Shakur * → Spice 1 | 1994 | Jealous Got Me Strapped (1994) |  | [Genius](https://genius.com/Spice-1-jealous-got-me-strapped-lyrics) |
| rel_808 | collaborative / featured_on | Shock G → Tupac Shakur * | 1991 | Trapped (1991) |  | [Genius](https://genius.com/2pac-trapped-lyrics) |
| rel_809 | collaborative / featured_on | MC Eiht → Kendrick Lamar * | 2012 | m.A.A.d city (2012) | ♪ | [Genius](https://genius.com/Kendrick-lamar-maad-city-lyrics) |
| rel_810 | collaborative / featured_on | Scarface * → Compton's Most Wanted | 1992 | N 2 Deep (1992) |  | [Genius](https://genius.com/Comptons-most-wanted-n-2-deep-lyrics) |
| rel_811 | collaborative / featured_on | Snoop Dogg * → The Lady of Rage | 1994 | Afro Puffs (1994) | ♪ | [Genius](https://genius.com/The-lady-of-rage-afro-puffs-lyrics) |
| rel_812 | collaborative / featured_on | The Game * → WC | 2007 | West Coast Voodoo (2007) |  | [Genius](https://genius.com/Wc-west-coast-voodoo-lyrics) |
| rel_813 | collaborative / featured_on | Mack 10 → Warren G * | 1999 | I Want it All (1999) |  | [Genius](https://genius.com/Warren-g-i-want-it-all-lyrics) |
| rel_814 | collaborative / featured_on | Eminem * → Xzibit | 2000 | Don’t Approach Me (2000) | ♪ | [Genius](https://genius.com/Xzibit-dont-approach-me-lyrics) |
| rel_815 | collaborative / featured_on | The Pharcyde → Diamond D * | 2014 | Hard Days (2014) |  | [Genius](https://genius.com/Diamond-d-hard-days-lyrics) |
| rel_816 | collaborative / featured_on | Snoop Dogg * → Souls of Mischief | 2014 | There Is Only Now (2014) |  | [Genius](https://genius.com/Souls-of-mischief-there-is-only-now-lyrics) |
| rel_817 | collaborative / featured_on | Devin the Dude → Dr. Dre * | 1999 | Fuck You (1999) |  | [Genius](https://genius.com/Dr-dre-fuck-you-lyrics) |
| rel_818 | collaborative / featured_on | Krayzie Bone → Ice Cube * | 2000 | Until We Rich (2000) | ♪ | [Genius](https://genius.com/Ice-cube-until-we-rich-lyrics) |
| rel_819 | collaborative / featured_on | Twista → Busta Rhymes * | 2011 | Can You Keep Up? (2011) | ♪ | [Genius](https://genius.com/Busta-rhymes-can-you-keep-up-lyrics) |
| rel_820 | collaborative / featured_on | Scarface * → Do or Die | 1998 | Who Am I? (1998) |  | [Genius](https://genius.com/Do-or-die-who-am-i-lyrics) |
| rel_821 | collaborative / featured_on | Pimp C * → Fat Pat | 2025 | Trill Type (2025) | ♪ | [Genius](https://genius.com/Fat-pat-trill-type-lyrics) |
| rel_822 | collaborative / featured_on | Lil' Keke → Bun B * | 2005 | Draped Up (2005) | ♪ | [Genius](https://genius.com/Bun-b-draped-up-lyrics) |
| rel_823 | collaborative / featured_on | Big Hawk → Killer Mike * | 2004 | Dat’s What Dat Is (2004) |  | [Genius](https://genius.com/Paul-wall-dats-what-dat-is-lyrics) |
| rel_824 | collaborative / featured_on | Z-Ro → Rick Ross * | 2014 | Blessing In Disguise (2014) | ♪ | [Genius](https://genius.com/Rick-ross-blessing-in-disguise-lyrics) |
| rel_825 | collaborative / featured_on | Paul Wall → Kanye West * | 2005 | Drive Slow (2005) | ♪ | [Genius](https://genius.com/Kanye-west-drive-slow-lyrics) |
| rel_826 | collaborative / featured_on | Slim Thug → The Notorious B.I.G. * | 2005 | Breakin’ Old Habits (2005) |  | [Genius](https://genius.com/The-notorious-big-breakin-old-habits-lyrics) |
| rel_827 | collaborative / featured_on | Slick Rick * → Chamillionaire | 2007 | Hip Hop Police (2007) | ♪ | [Genius](https://genius.com/Chamillionaire-hip-hop-police-lyrics) |
| rel_828 | collaborative / featured_on | Mike Jones → Mac Miller * | 2014 | Uber (2014) |  | [Genius](https://genius.com/Mac-miller-uber-lyrics) |
| rel_829 | collaborative / featured_on | Tyga * → Lil Jon | 2014 | Bend Ova (2014) | ♪ | [Genius](https://genius.com/Lil-jon-bend-ova-lyrics) |
| rel_830 | collaborative / featured_on | Ying Yang Twins → Bun B * | 2005 | Git It (2005) | ♪ | [Genius](https://genius.com/Bun-b-git-it-lyrics) |
| rel_831 | collaborative / featured_on | Pastor Troy → Ludacris * | 1999 | Get Off Me (1999) | ♪ | [Genius](https://genius.com/Ludacris-get-off-me-lyrics) |
| rel_832 | collaborative / featured_on | Ludacris * → Trick Daddy | 2004 | Sugar (Gimme Some) (2004) | ♪ | [Genius](https://genius.com/Trick-daddy-sugar-gimme-some-lyrics) |
| rel_833 | collaborative / featured_on | Trina → Lil Wayne * | 2013 | Wowzers (2013) |  | [Genius](https://genius.com/Lil-wayne-wowzers-lyrics) |
| rel_834 | collaborative / featured_on | Plies → Gucci Mane * | 2009 | Wasted (2009) | ♪ | [Genius](https://genius.com/Gucci-mane-wasted-lyrics) |
| rel_835 | collaborative / featured_on | Bun B * → Webbie | 2004 | Give Me That (2004) |  | [Genius](https://genius.com/Webbie-give-me-that-lyrics) |
| rel_836 | collaborative / featured_on | Too Short → Jay-Z * | 1998 | A Week Ago (1998) |  | [Genius](https://genius.com/Jay-z-a-week-ago-lyrics) |
| rel_837 | collaborative / featured_on | Shock G → Too Short | 1995 | Funk Session (1995) |  | [Genius](https://genius.com/Too-short-funk-session-lyrics) |
| rel_838 | collaborative / featured_on | Too Short → The Notorious B.I.G. * | 1999 | Big Booty Hoes (1999) | ♪ | [Genius](https://genius.com/The-notorious-big-big-booty-hoes-lyrics) |
| rel_839 | collaborative / featured_on | E-40 → Ty Dolla $ign * | 2015 | Saved (2015) | ♪ | [Genius](https://genius.com/Ty-dolla-sign-saved-lyrics) |
| rel_840 | collaborative / featured_on | E-40 → Schoolboy Q * | 2016 | Dope Dealer (2016) | ♪ | [Genius](https://genius.com/Schoolboy-q-dope-dealer-lyrics) |
| rel_841 | collaborative / featured_on | Gangsta Boo → E-40 | 2012 | Let’s Fuck (2012) |  | [Genius](https://genius.com/E-40-lets-fuck-lyrics) |
| rel_842 | collaborative / featured_on | Too Short → Mac Dre | 2004 | Out of Range (2004) |  | [Genius](https://genius.com/Mac-dre-out-of-range-lyrics) |
| rel_843 | collaborative / featured_on | Spice 1 → Mac Dre | 1998 | Hoez Love It (1998) |  | [Genius](https://genius.com/Mac-dre-hoez-love-it-lyrics) |
| rel_844 | collaborative / featured_on | Mac Dre → Lil Jon | 2019 | Ain’t No Tellin’ (2019) | ♪ | [Genius](https://genius.com/Lil-jon-and-mac-dre-aint-no-tellin-lyrics) |
| rel_845 | collaborative / featured_on | MC Eiht → Spice 1 | 1993 | The Murda Show (1993) | ♪ | [Genius](https://genius.com/Spice-1-the-murda-show-lyrics) |
| rel_846 | collaborative / featured_on | E-40 → Spice 1 | 1994 | D-Boyz Got Love for Me (1994) |  | [Genius](https://genius.com/Spice-1-d-boyz-got-love-for-me-lyrics) |
| rel_847 | collaborative / featured_on | Del the Funky Homosapien → Digital Underground | 1996 | Food Fight (1996) |  | [Genius](https://genius.com/Digital-underground-food-fight-lyrics) |
| rel_848 | collaborative / featured_on | KRS-One * → Digital Underground | 1998 | Cyber Teeth Tigers (1998) |  | [Genius](https://genius.com/Digital-underground-cyber-teeth-tigers-lyrics) |
| rel_849 | collaborative / featured_on | Shock G → KRS-One * | 2003 | Smilin’ Faces (2003) | ♪ | [Genius](https://genius.com/Krs-one-smilin-faces-lyrics) |
| rel_850 | collaborative / featured_on | MC Eiht → Mack 10 | 1998 | Get Yo Ride On (1998) | ♪ | [Genius](https://genius.com/Mack-10-get-yo-ride-on-lyrics) |
| rel_851 | collaborative / featured_on | Above the Law → Tupac Shakur * | 2001 | Words 2 My First Born (2001) |  | [Genius](https://genius.com/2pac-words-2-my-first-born-lyrics) |
| rel_852 | collaborative / featured_on | N.W.A * → Above the Law | 1990 | The Last Song (1990) | ♪ | [Genius](https://genius.com/Above-the-law-the-last-song-lyrics) |
| rel_853 | collaborative / featured_on | MC Ren * → Above the Law | 1993 | Process Of Elimination (Untouchakickamurdaqtion) (1993) |  | [Genius](https://genius.com/Above-the-law-process-of-elimination-untouchakickamurdaqtion-lyrics) |
| rel_854 | collaborative / featured_on | N.W.A * → The D.O.C. | 1989 | The Grand Finale (1989) |  | [Genius](https://genius.com/The-doc-the-grand-finale-lyrics) |
| rel_855 | collaborative / featured_on | The D.O.C. → Snoop Dogg * | 1993 | Serial Killa (1993) |  | [Genius](https://genius.com/Snoop-dogg-serial-killa-lyrics) |
| rel_856 | collaborative / featured_on | Nate Dogg → Westside Connection | 2003 | Gangsta Nation (2003) | ♪ | [Genius](https://genius.com/Westside-connection-gangsta-nation-lyrics) |
| rel_857 | collaborative / featured_on | Nate Dogg → Eminem * | 2002 | Till I Collapse (2002) | ♪ | [Genius](https://genius.com/Eminem-till-i-collapse-lyrics) |
| rel_858 | collaborative / featured_on | Nate Dogg → 50 Cent * | 2003 | 21 Questions (2003) | ♪ | [Genius](https://genius.com/50-cent-21-questions-lyrics) |
| rel_859 | collaborative / featured_on | The Lady of Rage → Dr. Dre * | 1993 | Puffin’ On Blunts And Drankin’ Tanqueray (1993) |  | [Genius](https://genius.com/Dr-dre-puffin-on-blunts-and-drankin-tanqueray-lyrics) |
| rel_860 | collaborative / featured_on | RBX → The Lady of Rage | 2002 | Batman & Robin (2002) |  | [Genius](https://genius.com/Snoop-dogg-batman-and-robin-lyrics) |
| rel_861 | collaborative / featured_on | The Lady of Rage → Kurupt * | 1992 | Lyrical Gangbang (1992) |  | [Genius](https://genius.com/Dr-dre-lyrical-gangbang-lyrics) |
| rel_862 | collaborative / featured_on | RBX → Eminem * | 2000 | Remember Me? (2000) | ♪ | [Genius](https://genius.com/Eminem-remember-me-lyrics) |
| rel_863 | collaborative / featured_on | Ice Cube * → WC | 2011 | You Know Me (2011) |  | [Genius](https://genius.com/Wc-you-know-me-lyrics) |
| rel_864 | collaborative / featured_on | WC → Scarface * | 2002 | I Ain’t the One (2002) | ♪ | [Genius](https://genius.com/Scarface-i-aint-the-one-lyrics) |
| rel_865 | collaborative / featured_on | Mack 10 → Ice Cube * | 1999 | You Can Do It (1999) | ♪ | [Genius](https://genius.com/Ice-cube-you-can-do-it-lyrics) |
| rel_866 | collaborative / featured_on | Xzibit → Dr. Dre * | 1999 | What’s the Difference (1999) |  | [Genius](https://genius.com/Dr-dre-whats-the-difference-lyrics) |
| rel_867 | collaborative / featured_on | Xzibit → The Game * | 2006 | California Vacation (2006) | ♪ | [Genius](https://genius.com/The-game-california-vacation-lyrics) |
| rel_868 | collaborative / featured_on | Nate Dogg → Xzibit | 2002 | My Name (2002) | ♪ | [Genius](https://genius.com/Xzibit-my-name-lyrics) |
| rel_869 | collaborative / produced_by | J Dilla * → The Pharcyde | 1995 | Runnin’ (1995) |  | [Genius](https://genius.com/The-pharcyde-runnin-lyrics) |
| rel_870 | collaborative / featured_on | El-P * → Del the Funky Homosapien | 2000 | Offspring (2000) |  | [Genius](https://genius.com/Del-the-funky-homosapien-offspring-lyrics) |
| rel_871 | collaborative / featured_on | Souls of Mischief → Statik Selektah * | 2010 | Laughin’ (2010) |  | [Genius](https://genius.com/Statik-selektah-laughin-lyrics) |
| rel_872 | collaborative / featured_on | Ali Shaheed Muhammad * → Souls of Mischief | 2014 | The Synopsis (2014) |  | [Genius](https://genius.com/Souls-of-mischief-the-synopsis-lyrics) |
| rel_873 | collaborative / featured_on | André 3000 * → Devin the Dude | 2007 | What a Job? (2007) |  | [Genius](https://genius.com/Devin-the-dude-what-a-job-lyrics) |
| rel_874 | collaborative / featured_on | Devin the Dude → Freddie Gibbs * | 2009 | Sumthin U Should Know (2009) |  | [Genius](https://genius.com/Freddie-gibbs-sumthin-u-should-know-lyrics) |
| rel_875 | collaborative / featured_on | Devin the Dude → Pimp C * | 2005 | Everytime (2005) |  | [Genius](https://genius.com/Pimp-c-everytime-lyrics) |
| rel_876 | collaborative / featured_on | Bone Thugs-n-Harmony → The Notorious B.I.G. * | 1997 | Notorious Thugs (1997) | ♪ | [Genius](https://genius.com/The-notorious-big-notorious-thugs-lyrics) |
| rel_877 | collaborative / featured_on | Tupac Shakur * → Bone Thugs-n-Harmony | 1997 | Thug Luv (1997) | ♪ | [Genius](https://genius.com/Bone-thugs-n-harmony-thug-luv-lyrics) |
| rel_878 | collaborative / featured_on | Krayzie Bone → Chamillionaire | 2005 | Ridin’ (2005) |  | [Genius](https://genius.com/Chamillionaire-ridin-lyrics) |
| rel_879 | collaborative / featured_on | Krayzie Bone → Dead Prez * | 2000 | Walk Like a Warrior (2000) | ♪ | [Genius](https://genius.com/Dead-prez-walk-like-a-warrior-lyrics) |
| rel_880 | collaborative / featured_on | Bone Thugs-n-Harmony → Twista | 2007 | Ain’t No Hoes (2007) | ♪ | [Genius](https://genius.com/Twista-aint-no-hoes-lyrics) |
| rel_881 | collaborative / featured_on | Twista → Do or Die | 1996 | Po Pimp (1996) |  | [Genius](https://genius.com/Do-or-die-po-pimp-lyrics) |
| rel_882 | collaborative / featured_on | Twista → Chance The Rapper * | 2013 | Cocoa Butter Kisses (2013) |  | [Genius](https://genius.com/Chance-the-rapper-cocoa-butter-kisses-lyrics) |
| rel_883 | collaborative / featured_on | E-40 → Do or Die | 2000 | Already Know (2000) |  | [Genius](https://genius.com/Do-or-die-already-know-lyrics) |
| rel_884 | collaborative / featured_on | DJ Quik * → Do or Die | 2005 | Church (2005) |  | [Genius](https://genius.com/Do-or-die-church-lyrics) |
| rel_885 | collaborative / featured_on | 8Ball & MJG → Mase * | 1997 | The Player Way (1997) | ♪ | [Genius](https://genius.com/Ma-e-the-player-way-lyrics) |
| rel_886 | collaborative / featured_on | 8Ball & MJG → Pimp C * | 2006 | Bobby & Whitney (2006) |  | [Genius](https://genius.com/Pimp-c-bobby-and-whitney-lyrics) |
| rel_887 | collaborative / featured_on | 8Ball & MJG → Young Buck * | 2005 | Stay Fly (2005) |  | [Genius](https://genius.com/Three-6-mafia-stay-fly-lyrics) |
| rel_888 | collaborative / featured_on | Gangsta Boo → Project Pat | 1999 | Ballers (1999) |  | [Genius](https://genius.com/Project-pat-ballers-lyrics) |
| rel_889 | collaborative / featured_on | Lord Infamous → Project Pat | 2001 | So Hi (2001) |  | [Genius](https://genius.com/Project-pat-so-hi-lyrics) |
| rel_890 | collaborative / featured_on | Project Pat → 21 Savage * | 2018 | good day (2018) | ♪ | [Genius](https://genius.com/21-savage-good-day-lyrics) |
| rel_891 | collaborative / featured_on | Gangsta Boo → Eminem * | 2011 | Throw It Up (2011) |  | [Genius](https://genius.com/Yelawolf-throw-it-up-lyrics) |
| rel_892 | collaborative / featured_on | Lord Infamous → Juicy J * | 2002 | Smoke Dat Weed (2002) |  | [Genius](https://genius.com/Juicy-j-smoke-dat-weed-lyrics) |
| rel_893 | collaborative / featured_on | Gangsta Boo → Lord Infamous | 1998 | Throw Them Thangs (1998) |  | [Genius](https://genius.com/Indo-g-throw-them-thangs-lyrics) |
| rel_894 | collaborative / featured_on | Fat Pat → Lil' Keke | 1998 | 25 Lighters (1998) | ♪ | [Genius](https://genius.com/Dj-dmd-25-lighters-lyrics) |
| rel_895 | collaborative / featured_on | Lil' Keke → Z-Ro | 2006 | Let the Truth Be Told (2006) |  | [Genius](https://genius.com/Z-ro-let-the-truth-be-told-lyrics) |
| rel_896 | collaborative / featured_on | Big Hawk → Z-Ro | 2000 | Steady Ballin’ (2000) |  | [Genius](https://genius.com/Z-ro-steady-ballin-lyrics) |
| rel_897 | collaborative / featured_on | Z-Ro → Boosie Badazz | 2017 | Trust Nobody (2017) | ♪ | [Genius](https://genius.com/Boosie-badazz-trust-nobody-lyrics) |
| rel_898 | collaborative / featured_on | Paul Wall → Mike Jones | 2004 | Still Tippin’ (2004) | ♪ | [Genius](https://genius.com/Mike-jones-still-tippin-lyrics) |
| rel_899 | collaborative / featured_on | Paul Wall → Slim Thug | 2004 | Still Tippin’ (2004) | ♪ | [Genius](https://genius.com/Mike-jones-still-tippin-lyrics) |
| rel_900 | collaborative / featured_on | Slim Thug → Z-Ro | 2008 | Call My Phone (2008) |  | [Genius](https://genius.com/Z-ro-call-my-phone-lyrics) |
| rel_901 | collaborative / featured_on | Slim Thug → Mike Jones | 2004 | Still Tippin’ (2004) | ♪ | [Genius](https://genius.com/Mike-jones-still-tippin-lyrics) |
| rel_902 | collaborative / featured_on | Ludacris * → Chamillionaire | 2009 | Creepin’ (Solo) (2009) | ♪ | [Genius](https://genius.com/Chamillionaire-creepin-solo-lyrics) |
| rel_903 | collaborative / featured_on | Mike Jones → Pimp C * | 2006 | Pourin’ Up (2006) | ♪ | [Genius](https://genius.com/Pimp-c-pourin-up-lyrics) |
| rel_904 | collaborative / featured_on | Devin the Dude → Willie D | 1997 | Pussy, Weed & Alcohol (1997) |  | [Genius](https://genius.com/5th-ward-boyz-pussy-weed-and-alcohol-lyrics) |
| rel_905 | collaborative / featured_on | Willie D → Z-Ro | 2011 | One Mo Time (2011) |  | [Genius](https://genius.com/Z-ro-one-mo-time-lyrics) |
| rel_906 | collaborative / featured_on | Spice 1 → Willie D | 2000 | Gun Talk (2000) |  | [Genius](https://genius.com/Willie-d-gun-talk-lyrics) |
| rel_907 | collaborative / featured_on | Bushwick Bill → Spice 1 | 2017 | Strapped (2017) |  | [Genius](https://genius.com/Spice-1-strapped-lyrics) |
| rel_908 | collaborative / featured_on | Lil Jon → Ying Yang Twins | 2003 | Salt Shaker (2003) | ♪ | [Genius](https://genius.com/Ying-yang-twins-salt-shaker-lyrics) |
| rel_909 | collaborative / featured_on | Lil Jon → Too Short | 2003 | Shake That Monkey (2003) |  | [Genius](https://genius.com/Too-short-shake-that-monkey-lyrics) |
| rel_910 | collaborative / featured_on | Trick Daddy → Ying Yang Twins | 2003 | What’s Happnin! (2003) | ♪ | [Genius](https://genius.com/Ying-yang-twins-whats-happnin-lyrics) |
| rel_911 | collaborative / featured_on | Ying Yang Twins → B.G. * | 2004 | Get Wild With It (2004) |  | [Genius](https://genius.com/Bg-get-wild-with-it-lyrics) |
| rel_912 | collaborative / featured_on | Young Dro → Young Thug * | 2015 | Peanut Butter Jelly (2015) |  | [Genius](https://genius.com/Ti-peanut-butter-jelly-lyrics) |
| rel_913 | collaborative / featured_on | Young Dro → Webbie | 2008 | I Know (2008) | ♪ | [Genius](https://genius.com/Webbie-i-know-lyrics) |
| rel_914 | collaborative / featured_on | Gucci Mane * → Young Dro | 2010 | Freeze Me (2010) |  | [Genius](https://genius.com/Young-dro-freeze-me-lyrics) |
| rel_915 | collaborative / featured_on | Pastor Troy → Young Thug * | 2025 | 1 Hunnit (2025) |  | [Genius](https://genius.com/Keri-hilson-1-hunnit-lyrics) |
| rel_916 | collaborative / featured_on | Pastor Troy → Killer Mike * | 2005 | Southern Takeover (2005) |  | [Genius](https://genius.com/Chamillionaire-southern-takeover-lyrics) |
| rel_917 | collaborative / featured_on | Pastor Troy → Big Boi * | 2007 | And I Love You (2007) | ♪ | [Genius](https://genius.com/Rich-boy-and-i-love-you-lyrics) |
| rel_918 | collaborative / featured_on | Trina → Trick Daddy | 1998 | Nann Nigga (1998) | ♪ | [Genius](https://genius.com/Trick-daddy-nann-nigga-lyrics) |
| rel_919 | collaborative / featured_on | Lil Jon → Trick Daddy | 2004 | Let’s Go (2004) | ♪ | [Genius](https://genius.com/Trick-daddy-lets-go-lyrics) |
| rel_920 | collaborative / featured_on | Killer Mike * → Trina | 2008 | Look Back At Me (2008) | ♪ | [Genius](https://genius.com/Trina-look-back-at-me-lyrics) |
| rel_921 | collaborative / featured_on | Nicki Minaj * → Trina | 2019 | BAPS (2019) | ♪ | [Genius](https://genius.com/Trina-baps-lyrics) |
| rel_922 | collaborative / featured_on | Kodak Black * → Plies | 2017 | Real Hitta (2017) | ♪ | [Genius](https://genius.com/Plies-real-hitta-lyrics) |
| rel_923 | collaborative / featured_on | Tyga * → Plies | 2014 | Baking Soda (2014) |  | [Genius](https://genius.com/Plies-baking-soda-lyrics) |
| rel_924 | collaborative / featured_on | Plies → Ludacris * | 2009 | Nasty Girl (2009) | ♪ | [Genius](https://genius.com/Ludacris-nasty-girl-lyrics) |
| rel_925 | collaborative / featured_on | Webbie → Boosie Badazz | 2010 | Betrayed (2010) | ♪ | [Genius](https://genius.com/Boosie-badazz-betrayed-lyrics) |
| rel_926 | collaborative / featured_on | Boosie Badazz → Tyga * | 2015 | Pleazer (2015) |  | [Genius](https://genius.com/Tyga-pleazer-lyrics) |
| rel_927 | collaborative / featured_on | Webbie → Gucci Mane * | 2011 | I Don’t Love Her (2011) | ♪ | [Genius](https://genius.com/Gucci-mane-i-dont-love-her-lyrics) |
| rel_928 | collaborative / featured_on | Mia X * → TRU | 1995 | I’m Bout It, Bout It (1995) | ♪ | [Genius](https://genius.com/Tru-im-bout-it-bout-it-lyrics) |
| rel_929 | collaborative / featured_on | Fiend → Silkk the Shocker * | 1998 | If I Don’t Gotta (1998) | ♪ | [Genius](https://genius.com/Silkk-the-shocker-if-i-dont-gotta-lyrics) |
| rel_930 | collaborative / featured_on | Fiend → Mystikal * | 1998 | Woof (1998) | ♪ | [Genius](https://genius.com/Snoop-dogg-woof-lyrics) |
| rel_931 | collaborative / featured_on | Fiend → Jadakiss * | 2009 | Something Else (2009) | ♪ | [Genius](https://genius.com/Jadakiss-something-else-lyrics) |

\* = artist already in the graph.

## Crews

| Crew id | Name | Members | Source |
|---|---|---|---|
| 213-group (new) | 213 | snoop-dogg, warren-g, nate-dogg | [Wikipedia](https://en.wikipedia.org/wiki/Nate_Dogg) |
| hieroglyphics (new) | Hieroglyphics | del-the-funky-homosapien, souls-of-mischief | [Wikipedia](https://en.wikipedia.org/wiki/Souls_of_Mischief) |
| screwed-up-click (new) | Screwed Up Click | dj-screw, fat-pat, lil-keke, big-hawk | [Wikipedia](https://en.wikipedia.org/wiki/DJ_Screw) |
| swishahouse (new) | Swishahouse | paul-wall, chamillionaire, slim-thug, mike-jones | [Wikipedia](https://en.wikipedia.org/wiki/Paul_Wall) [Wikipedia](https://en.wikipedia.org/wiki/Chamillionaire) [Wikipedia](https://en.wikipedia.org/wiki/Slim_Thug) [Wikipedia](https://en.wikipedia.org/wiki/Mike_Jones_(rapper)) |
| slip-n-slide (new) | Slip-n-Slide Records | trick-daddy, trina, plies | [Wikipedia](https://en.wikipedia.org/wiki/Trick_Daddy) [Wikipedia](https://en.wikipedia.org/wiki/Trina) [Wikipedia](https://en.wikipedia.org/wiki/Plies_(rapper)) |
| trill-entertainment (new) | Trill Entertainment | pimp-c, boosie-badazz, webbie | [Wikipedia](https://en.wikipedia.org/wiki/Boosie_Badazz) [Wikipedia](https://en.wikipedia.org/wiki/Webbie) |
| ruthless-records (new) | Ruthless Records | eazy-e, above-the-law, the-doc, bone-thugs-n-harmony | [Wikipedia](https://en.wikipedia.org/wiki/Above_the_Law_(group)) [Wikipedia](https://en.wikipedia.org/wiki/The_D.O.C.) [Wikipedia](https://en.wikipedia.org/wiki/Bone_Thugs-n-Harmony) |
| death-row (existing, extended) | Death Row Records | + the-doc, rbx, the-lady-of-rage | [Wikipedia](https://en.wikipedia.org/wiki/The_D.O.C.) [Wikipedia](https://en.wikipedia.org/wiki/RBX) [Wikipedia](https://en.wikipedia.org/wiki/The_Lady_of_Rage) |
| three-6-mafia (existing, extended) | Three 6 Mafia | + gangsta-boo, lord-infamous | [Wikipedia](https://en.wikipedia.org/wiki/Gangsta_Boo) [Wikipedia](https://en.wikipedia.org/wiki/Lord_Infamous) |
| geto-boys (existing, extended) | Geto Boys | + willie-d, bushwick-bill | [Wikipedia](https://en.wikipedia.org/wiki/Willie_D) [Wikipedia](https://en.wikipedia.org/wiki/Bushwick_Bill) |
| bad-boy (existing, extended) | Bad Boy Records | + 8ball-and-mjg | [Wikipedia](https://en.wikipedia.org/wiki/8Ball_%26_MJG) |

## Audio

I ran `scripts/fetch-audio.js` unchanged (only its graph path) on a temporary graph holding just the 128 new collaborations, so no existing relationship could be touched. The strict classifier was used.

- **Raw result:** US pass 73 found / 51 not found / 4 skipped; GB pass 71 / 53 / 4.
- **Skipped as descriptions** (titles with "&", and "Session"): "Batman & Robin", "Bobby & Whitney", "Pussy, Weed & Alcohol", "Funk Session".
- **Checked per pass this time.** The script keeps the track id, artwork and year from the first (US) match but the track name from the last (GB) one. So each pass was judged on its own match, and only the right pass was kept.

**Kept: 61 previews**
- **Both passes (46).** Includes these doubtful ones:
  - rel_856 "Gangsta Nation (2007 Edit)"
  - rel_918 "Nann" (clean title of "Nann Nigga")
  - rel_919 "Let's Go": the album track from Thug Matrimony (2004); iTunes credits "Big D" in place of Lil Jon
  - rel_811 "Afro Puffs" and rel_850 "Get Yo Ride On": iTunes credits only the lead artist
  - Radio and clean versions accepted, as in batch 1: "The Murda Show (Radio Version)", "25 Lighters (clean)"
- **US only (8).** For rel_829, rel_879 and rel_890 the GB match was a different song ("Bend ova" by Lil Cjay, "Freedom Walk", "Good Googly Moogly"); the GB preview was dropped and the track name set from the US match. For rel_840, rel_897, rel_902, rel_922 and rel_930, GB found nothing.
- **GB only (7).** For rel_822 ("Draped Up (Alternate)"), rel_857 ("'Till I Collapse (Instrumental)") and rel_876 ("Notorious Thugs (Soundtrack Version)"), the US match was a different recording; the US preview, track id, artwork and year were all dropped. For rel_838, rel_868, rel_920 and rel_921, US found nothing.

**Rejected: 17 matches**
- **Instrumentals (8):** Hard Days, There Is Only Now, Fuck You, What's the Difference, Runnin', Laughin', The Synopsis, Breakin' Old Habits.
- **Remixes (2):** I Want It All (Remix), Ridin' (NYC Remix).
- **Wrong songs (6):**
  - "Grand Finale" by Lil Jon and "The Greatest Show" by Panic! at the Disco, both for "The Grand Finale"
  - "You Know How We Do It" for "You Know Me"
  - "Mother's Children Have a Hard Time" for "One Mo Time"
  - "Get Low" for "Get Wild With It"
  - "Hoez" for "Hoez Love It"
  - a "Cocoa Butter Kisses" by The Big Sip
- **Doubtful (1):** "Max Julien Interlude / Church", a combined interlude track.

**Not found in either pass: 50.** No preview; those rows simply have no ▶ button.

## Left out or not verified

**Artists:** none left out. All 51 from the Phase 0 list are in. The cuts/swaps line in the brief was still the placeholder, so it was treated as "none".

**Rejected Genius credits** (they credit both artists, but they aren't collaborations):
- "Hi Power" (DJ Screw with Dr. Dre and RBX): a chopped-and-screwed version of a Dr. Dre record.
- "I Had a Dream" (Chamillionaire with DJ Screw, 2004): a posthumous screwed credit; DJ Screw died in 2000.
- "Straight Up Menace" (Juelz Santana, Compton's Most Wanted as producer): a sample credit, not production.

**Facts considered but not added:**
- **Lord Infamous and DJ Paul as family:** the fetched article calls him DJ Paul's nephew in one sentence and half-brother in another. Only the Three 6 Mafia co-founder edge is in.
- **Nate Dogg in the Death Row crew:** his fetched article never mentions Death Row. He is in the new 213 crew instead.
- **Project Pat in Three 6 Mafia:** Wikipedia calls him an "affiliated member" only, the same rule as batch 1's honorary members.
- **Z-Ro in the Screwed Up Click:** his article doesn't say so; the DJ Screw article's lineup doesn't name him.
- **Mack 10 as Ice Cube's protégé:** no fetched sentence says it. Only the Westside Connection edges are in.
- **Groups and labels with no node:**
  - E-40's The Click and Sick Wid It
  - Mac Dre's Thizz Entertainment
  - Devin the Dude's Odd Squad
  - WC's Low Profile and the Maad Circle
  - Lil Jon & the East Side Boyz
  - Likwit Crew, Da Lench Mob
  - Twista's Speedknot Mobstaz
  - Dead End Alliance
  - No Limit, Rap-A-Lot, Hypnotize Minds and Grand Hustle as crews

  They're mentioned only where an edge needed them; no crew was created without fetched evidence for at least two of its members.
- **Edges without a year (11):** the source sentence states none:
  - digital-underground → tupac
  - comptons-most-wanted → mc-eiht
  - eazy-e → the-doc
  - del → souls-of-mischief
  - ice-cube ↔ del (cousins)
  - dj-paul → gangsta-boo
  - dj-screw → travis-scott
  - dj-screw → fat-pat / lil-keke / big-hawk
  - big-hawk ↔ fat-pat (brothers)

## Proposed corrections to existing data (not made)

**1. Batch 1 audio (my error).** Three batch 1 previews play the wrong recording in the US. I accepted them on the GB match, but `fetch-audio.js` keeps the track id, artwork and year from the first (US) match while overwriting the track name with the last (GB) one. The hand-check therefore only saw the GB result.

| rel | Song | US preview plays | GB preview plays |
|---|---|---|---|
| rel_645 | The Love Song (Mos Def × Da Bush Babees) | "In the Ghetto" by Da Bush Babees & Beenie Man | the right song |
| rel_669 | Let's Organize (Q-Tip × Organized Konfusion) | the instrumental | the right song |
| rel_757 | You Came Up (N.O.R.E. × Big Pun) | the instrumental | the right song |

Proposed fix: remove `preview_url_us`, `itunes_track_id`, `artwork_url` and `release_year` from these three, so the player uses the correct GB preview. The other 32 batch 1 previews match in both passes. Batch 2 was checked pass by pass for this reason.

**2. Pre-existing previews that play a song by a third artist** (found by checking every iTunes track id against the relationship's two artists):
- rel_040 Future → Drake "What a Time to Be Alive": plays Fall Out Boy's song of the same name.
- rel_013 Jay-Z → J. Cole: Beyoncé "Crazy in Love". rel_027 Fat Joe → Nas: Beyoncé "That's How You Like It".
- rel_014 Kendrick Lamar → J. Cole "Cousins (2024)": Lil Durk "All My Life (feat. J. Cole)". rel_bh01 Kendrick → J. Cole: "luther" (no J. Cole).
- rel_010 Kanye → Chance "Ultralight Beam": the Sunday Service Choir version.
- rel_025 Rakim → Busta Rhymes: A$AP Ferg "East Coast REMIX".
- rel_032 Common → Chance: "8 Track" by Scope.
- rel_037 André 3000 → Kanye: Drake "The Real Her".
- rel_038 T.I. → Gucci Mane: Doja Cat "Like That".
- rel_044 Tyler → Frank Ocean: Kali Uchis "After The Storm".
- rel_047 Birdman → Lil Wayne: Kelly Rowland "Motivation".
- rel_97 Lord Finesse → Big L: "Jay-Z freestyle" by Rob Gold.
- Doubtful: rel_nw09 Daz → Kurupt ("Take It Back to '85", Snoop Dogg & Tha Eastsidaz); rel_c39 Roddy Ricch → DJ Mustard ("Yak's Prayer", no Roddy Ricch).
- Track no longer on iTunes (preview may be dead): rel_c33, rel_c35, rel_gr17, rel_pe02, rel_ds18.

Proposed fix: remove these previews (or re-run the classifier on them with a hand-check), in a separate data commit after your review.

## Flags

- **Existing crews extended** with new members, each sourced (as with your Bad Boy approval in batch 1): `death-row` + The D.O.C., RBX, The Lady of Rage; `three-6-mafia` + Gangsta Boo, Lord Infamous; `geto-boys` + Willie D, Bushwick Bill; `bad-boy` + 8Ball & MJG. Easy to drop if you'd rather keep existing crews untouched.
- **New crews** use ids that are not artist ids, so no new hub plates: `213-group`, `hieroglyphics`, `screwed-up-click`, `swishahouse`, `slip-n-slide`, `trill-entertainment`, `ruthless-records`.
- **Mentorship direction:** T.I. (born 1980) → Young Dro (born 1979) is by label (Dro signed to T.I.'s Grand Hustle), not age. Every other mentorship edge runs older or established → newer.
- **Posthumous releases kept,** with both artists credited as performers on Genius: "Trill Type" (2025, Fat Pat with Pimp C; it is Fat Pat's only link to an existing artist) and "Ain't No Tellin'" (2019, Lil Jon with Mac Dre).
- **DJ Screw's only link to an existing artist is an influence edge** (Travis Scott cites him; `mentorship/influenced`, an existing subtype). His Genius credits with existing artists are all screwed remixes.
- **Peer edges for groups without a node:** Scarface → Willie D and Scarface → Bushwick Bill (Geto Boys); Dr. Dre → The D.O.C. (Death Row co-founders); Chamillionaire → Paul Wall (The Color Changin' Click).
- **8Ball & MJG** uses id `8ball-and-mjg` and the name from Wikipedia (the Phase 0 list said "Eightball & MJG").
- **Bios** are the opening sentences of each Wikipedia article. Three lead glitches were fixed: Chamillionaire's pronunciation guide was removed, and the missing commas were restored in Slim Thug's and Spice 1's leads.
- **No English Wikidata label** for Nate Dogg, Lil Jon or Fiend (as with Redman in batch 1); the item, description and Wikipedia link all match.
- **Regions:** all existing values (West Coast, Houston, Cleveland, Chicago, South, Atlanta, Florida, New Orleans). Memphis and Baton Rouge acts are "South", as in the Phase 0 plan.
- **New ring producers:** Lil Jon and DJ Screw in `src/producer-ids.js` (weight 8). This changes the layout; it ships with the frontend in the layout step.
- **Weights:** ring producers 8; 6+ links 4 (Too Short, E-40, Spice 1, Z-Ro); 4–5 links 2; 2–3 links 1 (Compton's Most Wanted, The Pharcyde, Bushwick Bill).
- **Diff:** textual inserts plus 4 existing crews' member lists. `git diff --diff-algorithm=patience` should show additions only, apart from the 4 lines that gain a trailing comma.


## Audio corrections (commit 19e44b29)

`fetch-audio.js` now keeps one recording per edge: the first match sets every field, and the other storefront only adds its preview for the same iTunes track id. Proof on a temp graph: for "Girls" the GB preview is added (same track id); "Bend Ova", "Walk Like a Warrior", "good day" and "Till I Collapse" each found a different GB song, which was skipped, not mixed in.

| rel | Pair | Label | Before | After |
|---|---|---|---|---|
| rel_645 | Mos Def → Da Bush Babees | The Love Song (1996) | The Love Song (feat. De La Soul) (US+GB) — US played "In the Ghetto" | The Love Song (feat. De La Soul) (GB), all fields from the one GB match |
| rel_669 | Q-Tip → Organized Konfusion | Let’s Organize (1994) | Let's Organize (feat. Q-Tip) (US+GB) — US played the instrumental | Let's Organize (feat. Q-Tip) (GB), all fields from the one GB match |
| rel_757 | N.O.R.E. → Big Pun | You Came Up (1998) | You Came Up (feat. Noreaga) (US+GB) — US played the instrumental | You Came Up (feat. Noreaga) (GB), all fields from the one GB match |
| rel_010 | Kanye West → Chance The Rapper | Ultralight Beam (2016) | Ultralight Beam (US+GB) — plays another artist’s song | removed; re-fetch: only a piano cover by The Theorist (rejected) |
| rel_013 | Jay-Z → J. Cole | Signed to Roc Nation (2009) | Crazy in Love (feat. JAŸ-Z) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_014 | Kendrick Lamar → J. Cole | Cousins (2024) | All My Life (feat. J. Cole) (US+GB) — plays another artist’s song | removed; re-fetch: not found |
| rel_025 | Rakim → Busta Rhymes | Leaders of the New School influence | East Coast REMIX (feat. Busta Rhymes, A$AP Rocky, Dave East, French Montana, Rick Ross & Snoop Dogg) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_027 | Fat Joe → Nas | New York collabs | That's How You Like It (feat. JAŸ-Z) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_032 | Common → Chance The Rapper | Chicago connection | 8 Track (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_037 | André 3000 → Kanye West | The New Atlanta | The Real Her (feat. Lil Wayne & Andre 3000) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_038 | T.I. → Gucci Mane | Atlanta trap era | Like That (feat. Gucci Mane) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_040 | Future → Drake | What a Time to Be Alive (2015) | What a Time To Be Alive (US+GB) — plays another artist’s song | removed; re-fetch: not found |
| rel_044 | Tyler, the Creator → Frank Ocean | Odd Future | After The Storm (feat. Tyler, The Creator & Bootsy Collins) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_047 | Birdman → Lil Wayne | Cash Money (1995) | Motivation (feat. Lil Wayne) (US+GB) — plays another artist’s song | removed; re-fetch: "I Made It (Cash Money Heroes)" for a label that is not a song (rejected) |
| rel_97 | Lord Finesse → Big L | D.I.T.C. mentor — Finesse discovered Big L as a te | Jay-Z freestyle (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_bh01 | Kendrick Lamar → J. Cole | Black Friday — Kendrick's surprise Cole diss/colla | luther (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_nw09 | Daz Dillinger → Kurupt | Tha Dogg Pound | Take It Back to '85 (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_c39 | Roddy Ricch → DJ Mustard | Please Excuse Me era production | Yak's Prayer (feat. Kodak Black) (US+GB) — plays another artist’s song | removed; re-fetch: label is a description, not searched |
| rel_c33 | Ty Dolla $ign → Kendrick Lamar | DAMN. era West Coast sessions | Ego Death (feat. Kanye West, FKA twigs & Skrillex) — iTunes track no longer exists | removed; re-fetch: label is a description, not searched |
| rel_c35 | Ty Dolla $ign → Travis Scott | West Coast R&B-trap crossover | Ego Death (feat. Kanye West, FKA twigs & Skrillex) — iTunes track no longer exists | removed; re-fetch: label is a description, not searched |
| rel_gr17 | The Alchemist → Mach-Hommy | Pray for Haiti production — ALC and Mach's singula | Makrel Jaxon (US+GB) — iTunes track no longer exists | removed; re-fetch: label is a description, not searched |
| rel_pe02 | Joey Bada$$ → Kirk Knight | Pro Era — Kirk Knight is the collective's primary  | Till Infinity — iTunes track no longer exists | removed; re-fetch: label is a description, not searched |
| rel_ds18 | Master P → C-Murder | No Limit Records / TRU — Life or Death (1998) | Forever Tru — iTunes track no longer exists | removed; re-fetch: label is a description, not searched |
