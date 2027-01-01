# Relationships with no stored source

Review of 1 January 2027. **Status: all four sections approved and applied the same day**, always the first option where a fix offered a choice. The tables below are kept as the record of what was stored before. "Stored now" means before the fixes.

Exceptions and details:
- rel_057 (Eve → Young M.A) was Eve's only connection, so it was replaced by rel_1459: Swizz Beatz → Eve, produced "Tambourine" (2007).
- rel_legacy01 was left as it is; both artists are hidden.
- rel_c22 also became `collaborative`, because a management deal is not mentorship.
- rel_busta02: the "Arab Money" remix was confirmed on Genius (27 November 2008, with Lil Wayne).
- Labels that repeated a corrected year were updated with it: 026, 2k15, c18, c27.

## Result

| | Count |
|---|---|
| Relationships with no source link at the start | 467 of 1418 |
| Now sourced | 395 (346 Wikipedia, 49 Genius) |
| Still unsourced: the sources contradict the connection | 22 |
| Still unsourced: nothing found | 50 |
| Sourced, but the label, year, type or direction needs a fix | 142 |
| Sourced, but a duplicate to delete | 17 |

70 of the 72 still-unsourced connections are marked `verified: true` in the data.

## How it was checked

- **Wikipedia:** the articles were downloaded in this session and each matched sentence was confirmed, by script, to be in the article text. A few links rest on an article's credits list instead of a sentence.
- **Genius:** both artists must have a performing or production credit on the same song page that fits the connection type. A writer credit alone (often a sample), a mastering or mixing credit, and a track list naming many artists did not count.
- **A source supports the connection, not always the label.** Where the source names a different song or date, the connection is in section 3. Labels were only flagged where a source contradicts them or the named song was looked for and not found, so other descriptive claims in labels are not verified.
- **"Nothing found" is not proof that a claim is false.** The search covered the two artists' Wikipedia articles, some album and song articles, and the artists' most popular Genius songs. Interviews and magazines were not searched, and that is where most influence claims would be.
- Four connections had a plain word such as "genius" as their source; it was replaced by, or is listed below for lack of, a real link.

## 1. Wrong: the sources contradict the connection (22)

| Id | Artists | Stored now | Problem | Proposed fix |
|---|---|---|---|---|
| rel_c22 | Wale → Jay-Z | mentorship/signed_to, 2008: Jay-Z signed Wale to Roc Nation (2008) | Roc Nation signed Wale for management in 2009, not as a label artist in 2008. His label deals were Allido/Interscope, then Maybach Music | label "Roc Nation management (2009)", year 2009, subtype removed; source [Wale](https://en.wikipedia.org/wiki/Wale_(rapper)) |
| rel_c59 | Lupe Fiasco → Kanye West | mentorship/signed_to, 2006: Mentored By / Produced By — Kanye discovered Lupe on 'Touch the Sky' (2005) | Kanye never signed Lupe; Lupe guested on his "Touch the Sky" (Late Registration, 2005) | type collaborative, subtype featured_on, label "Touch the Sky (2005)", year 2005; source [Genius](https://genius.com/Kanye-west-touch-the-sky-lyrics) |
| rel_c08 | AZ → Nas | mentorship/mentored_by, 1994: Life's a Bitch (Illmatic, 1994) — AZ's landmark guest verse | AZ didn't mentor Nas; he is the guest on "Life's a Bitch" | type collaborative, subtype featured_on, label "Life's a Bitch (Illmatic, 1994)"; source [Genius](https://genius.com/Nas-lifes-a-bitch-lyrics) |
| rel_039 | Gucci Mane → Future | mentorship/discovered_by, 2011: Freebandz (2011) | Wikipedia says Rocko discovered Future, not Gucci Mane | type collaborative, subtype featured_on, label "Free Bricks (2011)"; source [Genius](https://genius.com/Gucci-mane-and-future-free-brickz-lyrics) |
| rel_qt03 | Q-Tip → Busta Rhymes | collective/co_founded, 1991: Leaders of the New School / ATCQ extended family | Q-Tip did not co-found Leaders of the New School; he is featured on Busta's "Ill Vibe" | subtype featured_on, label "Ill Vibe (1996)", year 1996; source [Genius](https://genius.com/Busta-rhymes-ill-vibe-lyrics) |
| rel_043 | Tyler, the Creator → Earl Sweatshirt | collective/co_founded, 2007: Odd Future | Not a co-founder: Tyler invited Earl to join Odd Future in late 2009 | subtype member_of, year 2009; source [Earl Sweatshirt](https://en.wikipedia.org/wiki/Earl_Sweatshirt) |
| rel_058 | Punch → Kendrick Lamar | mentorship/signed_to, 2009: TDE President — co-architect of Kendrick's entire label career from Overly Dedicated to Mr. Morale | Punch didn't sign Kendrick in 2009. He was at the audition; Kendrick signed with Top Dawg in 2005 | type collaborative, no subtype, label "TDE president", no year; source [Kendrick Lamar](https://en.wikipedia.org/wiki/Kendrick_Lamar) |
| rel_073 | A$AP Ferg → A$AP Rocky | collective/co_founder, 2011: A$AP Mob co-founders — complementary styles: Rocky's atmospheric cool vs Ferg's Trap Lord aggression | A$AP Mob was founded by Yams, Bari and Illz. Rocky joined in 2007 and Ferg is a later member | subtype member_of, label "A$AP Mob", no year; source [ASAP Ferg](https://en.wikipedia.org/wiki/ASAP_Ferg) |
| rel_pe02 | Joey Bada$$ → Kirk Knight | collective/co_founded, 2010: Pro Era — Kirk Knight is the collective's primary in-house producer | Kirk Knight is a member of Pro Era, not a named founder; the crew formed in 2011 | subtype member_of, no year; source [Pro Era](https://en.wikipedia.org/wiki/Pro_Era) |
| rel_pe03 | Joey Bada$$ → Nyck Caution | collective/co_founded, 2010: Pro Era co-founders — Nyck's versatile pen is a collective cornerstone | Nyck Caution is a member of Pro Era, not a named founder; the crew formed in 2011 | subtype member_of, no year; source [Pro Era](https://en.wikipedia.org/wiki/Pro_Era) |
| rel_gu08 | Eminem → Lloyd Banks | mentorship/signed_to, 2002: Shady Records / G-Unit trifecta (Shady/Aftermath/G-Unit joint venture) | Lloyd Banks was signed by 50 Cent's G-Unit Records, not by Eminem | type collaborative, subtype featured_on, label "You Don't Know (2006)", year 2006; source [Genius](https://genius.com/Eminem-50-cent-ca-his-and-lloyd-banks-you-dont-know-lyrics) |
| rel_2w18 | Eazy-E → Dr. Dre | mentorship/co_founded, 1987: Ruthless Records co-founders — the original West Coast enterprise | Ruthless was founded by Eazy-E and Jerry Heller, not Dr. Dre; 019 already links the pair | delete, or type collaborative, subtype produced_by, label "We Want Eazy (1988)"; source [Genius](https://genius.com/Eazy-e-we-want-eazy-lyrics) |
| rel_2k07 | A$AP Rocky → French Montana | collective/member_of, 2012: NY rap scene alliance (Bronx/Harlem axis) | They share no group; both are guests on A$AP Ferg's "Work" remix | subtype featured_on, label "Work Remix (2013)", year 2013; source [Genius](https://genius.com/A-ap-ferg-work-remix-lyrics) |
| rel_2k09 | 50 Cent → Pop Smoke | mentorship/mentored_by, 2020: 50 managed Pop Smoke's estate and posthumous debut — curator of his legacy | 50 Cent didn't manage the estate or mentor Pop Smoke, by the sources read. He was executive producer of the 2020 album and is featured on "The Woo" | type collaborative, subtype featured_on, label "The Woo (2020)"; source [Genius](https://genius.com/Pop-smoke-the-woo-lyrics) |
| rel_c41 | Thundercat → Madlib | collaborative/co_produced, 2017: Drunk (2017) — Madlib produced tracks | Madlib isn't among the listed producers of Drunk. Genius lists only unreleased-looking Mac Miller tracks with both | delete |
| rel_dj11 | Rick Rubin → DMX | collaborative/produced_by, 2003: Grand Champ (2003) — Rubin production; continued Def Jam tradition | Rick Rubin isn't among the listed producers of Grand Champ, and no shared credit was found | delete |
| rel_235 | Dr. Dre → Kendrick Lamar | collaborative/produced_by, 2012: Aftermath architect — Dr. Dre produced Kendrick's early Compton features, marking his rise to prominence | "The Recipe" was produced by Scoop DeVille. Genius credits Dre only for mixing and executive production on Kendrick's songs | delete; 2w01 already carries the Aftermath link |
| rel_gr04 | Westside Gunn → Mach-Hommy | mentorship/signed_to, 2020: Released Pray for Haiti via Griselda (2021) — Gunn executive-produced | Mach-Hommy co-founded Griselda in 2012, so Gunn didn't "sign" him in 2020. 197 already covers their collaborations | delete; or type collaborative, label "Pray for Haiti (2021)" |
| rel_188 | Griselda Records → Mach-Hommy | collective/signed_to | Same problem: Mach-Hommy is a co-founder, not a signing | subtype co_founded; source [Griselda Records](https://en.wikipedia.org/wiki/Griselda_Records) |
| rel_198 | Westside Gunn → Stove God Cooks | mentorship/discovered_by, 2020: Reasonable Drought (2020) | Reasonable Drought was produced by Roc Marciano alone, and Cooks was already signed to Busta Rhymes' Conglomerate in 2015. Duplicates gr07 | delete |
| rel_ds37 | Lil Wayne → 2 Chainz | mentorship/discovered_by, 2011: Collegrove brotherhood — Wayne's co-signs elevated 2 Chainz's solo career; Collegrove Vol. 1 (2016) & Vol. 2 (2024) | Wayne didn't discover 2 Chainz, who was first signed to Ludacris' DTP. Their second joint album is from 2023, not 2024 | type collaborative, label "Duffle Bag Boy (2007), ColleGrove (2016)", year 2007; source [Genius](https://genius.com/Playaz-circle-duffle-bag-boy-lyrics) |
| rel_99 | MF DOOM → Joey Bada$$ | collaborative, 2013: DOOM's mask-wearing villain aesthetic directly shaped Joey's alter-ego work on B4.DA.$$ | Stored as a collaboration, but the text describes an influence, and B4.DA.$$ is from 2015, not 2013 | subtype influenced_by, label "DOOM beats on 1999 (2012)", year 2012; sources [Joey Badass](https://en.wikipedia.org/wiki/Joey_Badass), [Genius](https://genius.com/Joey-bada-world-domination-lyrics) |

## 2. Can't be sourced (50)

| Id | Artists | Stored now | Problem | Proposed fix |
|---|---|---|---|---|
| rel_2k05 | RZA → Flatbush Zombies | collaborative/influenced_by, 2015: Wu-Tang dark mysticism directly informed FBZ's aesthetic | No influence statement found; RZA and the group have released songs together | subtype featured_on, label "Just Blowin' in the Wind (2012)", year 2012; source [Genius](https://genius.com/Rza-just-blowin-in-the-wind-lyrics) |
| rel_094 | Gucci Mane → Quavo | mentorship, 2013: Brick Squad / 1017 co-sign — Gucci's early platform launched Migos from Gwinnett County to global | Gucci launching Migos isn't supported; the shared songs found are ordinary guest spots | type collaborative, subtype featured_on, label "Good Drank (2 Chainz, 2016)", year 2016; source [Genius](https://genius.com/2-chainz-good-drank-lyrics) |
| rel_krs03 | KRS-One → Busta Rhymes | mentorship/influenced, 1991: Leaders of the New School — KRS direct mentor to LONS, Busta's first group | No mentorship of Leaders of the New School found; Busta is a guest on KRS-One's 1995 album | type collaborative, subtype featured_on, label "Build Ya Skillz (1995)", year 1995; source [Genius](https://genius.com/Krs-one-build-ya-skillz-lyrics) |
| rel_kane01 | Big Daddy Kane → Jay-Z | mentorship/influenced, 1993: Jay-Z's primary vocal influence — same Brooklynite swag, both Juice Crew adjacent | No statement that Kane was Jay-Z's main influence found; they share a 1994 song | type collaborative, subtype featured_on, label "Show & Prove (1994)", year 1994; source [Genius](https://genius.com/Big-daddy-kane-show-and-prove-lyrics) |
| rel_rick02 | Slick Rick → Nas | mentorship/influenced, 1993: Illmatic storytelling blueprint — Nas credits Slick Rick as the foundation of narrative rap | No statement that Nas credits Slick Rick found; they do share songs | type collaborative, subtype featured_on, label "Me & Nas Bring It to You Hardest (1999)", year 1999; source [Genius](https://genius.com/Slick-rick-me-and-nas-bring-it-to-you-hardest-lyrics) |
| rel_rick03 | Slick Rick → Jay-Z | mentorship/influenced, 1994: Jay-Z flow cadence origin — La Di Da Di is one of the most sampled Jay-Z references | No influence statement found; Slick Rick has an additional-vocals credit on a Jay-Z song | type collaborative, subtype featured_on, label "Girls, Girls, Girls (2001)", year 2001; source [Genius](https://genius.com/Jay-z-girls-girls-girls-lyrics) |
| rel_proto01 | Damian Marley → Protoje | mentorship/influenced, 2012: Reggae Revival mentor — Damian championed Protoje's conscious roots direction | No mentoring statement found; they do share a 2026 song | type collaborative, subtype featured_on, label "At We Feet (2026)", year 2026; source [Genius](https://genius.com/Protoje-at-we-feet-lyrics) |
| rel_232 | Cypress Hill → Ice Cube | collaborative/featured_on, 1993: West Coast pioneers — both groups defined 90s LA rap aesthetics | Wikipedia only puts them on the same festival bill; no shared song found | delete |
| rel_234 | LL Cool J → Jay-Z | mentorship/influenced: Def Jam elder — LL's crossover blueprint informed Jay's mainstream approach | Wikipedia records early-90s battles between the two, not an influence | delete |
| rel_053 | LL Cool J → Jay-Z | collaborative/featured_on, 1996: Def Jam legacy | No song with both as performers found | delete |
| rel_023 | RZA → Rakim | collaborative/featured_on, 1994: Mutual influence, East Coast legends | No shared song or stated influence found | delete |
| rel_024 | Rakim → LL Cool J | collaborative/featured_on, 1987: Def Jam 80s era | No shared song found | delete |
| rel_025 | Rakim → Busta Rhymes | mentorship/mentored_by, 1991: Leaders of the New School influence | No mentoring found; both are on "E.L.E. 2 Intro" (2020) | type collaborative, subtype featured_on, label "E.L.E. 2 Intro (2020)", year 2020; source [Genius](https://genius.com/Busta-rhymes-chris-rock-rakim-and-pete-rock-ele-2-intro-lyrics) |
| rel_p13 | J Dilla → Kanye West | collaborative/influenced_by, 2005: Late Registration (2005) — Dilla's soul-flip influence direct | No influence statement found in the articles read | delete, unless you have an interview to cite |
| rel_p14 | J Dilla → Jay-Z | collaborative/produced_by, 2004: Sunshine (2004) | No Dilla production credit on a Jay-Z song found | delete |
| rel_p26 | Pete Rock → Fat Joe | collaborative/produced_by, 1995: Jealous One's Envy sessions (1995) | The only shared entry is a photo caption listing many names | delete |
| rel_p31 | MF DOOM → Tyler, the Creator | collaborative/influenced_by, 2013: Tyler cited DOOM as defining influence on Wolf era | No DOOM influence statement found in Tyler's article; duplicates 2w14 | delete |
| rel_2w14 | MF DOOM → Tyler, the Creator | collaborative/influenced_by, 2011: Tyler cited DOOM as the defining influence on his Goblin–Wolf era vision | As p31 | delete, unless you have an interview to cite |
| rel_mb06 | DJ Premier → Havoc | collaborative/influenced_by, 1995: Preemo's boom-bap directly influenced Havoc's production style | No influence statement found | delete |
| rel_qt02 | Q-Tip → The Notorious B.I.G. | collaborative/featured_on, 1995: NY boom-bap crossover (1995) | No shared performance or production found | delete |
| rel_qt05 | Q-Tip → Joey Bada$$ | mentorship/mentored_by, 2013: Q-Tip publicly cosigned Joey at 17 — passed the boom-bap torch | No cosign or shared credit found | delete |
| rel_cy04 | DJ Muggs → Nas | collaborative/produced_by, 1998: Muggs produced tracks for Nas post-Cypress | No Muggs production for Nas found | delete |
| rel_cy06 | B-Real → Tyler, the Creator | collaborative/featured_on, 2014: Cross-generational West Coast collab | No shared song found | delete |
| rel_db01 | Da Brat → Snoop Dogg | collaborative/featured_on, 1994: Funkdafied era West Coast crossover | Only a DJ Screw mixtape listing many names | delete |
| rel_2k03 | RZA → Joey Bada$$ | mentorship/mentored_by, 2012: RZA passed the Wu-Tang torch to Joey publicly in 2012 | No torch-passing found. Genius has RZA as writer on "Paper Trail$" and producer of A$AP Mob's "What Happens" with Joey | type collaborative, subtype produced_by, label "What Happens (A$AP Mob, 2017)", year 2017; source [Genius](https://genius.com/A-ap-mob-what-happens-lyrics) |
| rel_2k06 | MF DOOM → Flatbush Zombies | collaborative/influenced_by, 2016: FBZ cited DOOM as their single biggest influence | No DOOM influence statement or shared credit found | delete |
| rel_2w11 | Dr. Dre → YG | collaborative/featured_on, 2016: Compton/Def Jam era crossover | Dre has only writer credits on YG's songs; no joint performance found | delete |
| rel_c02 | Mos Def → Nas | collaborative/featured_on, 1999: NY underground crossover (1999) | No shared song found | delete |
| rel_c20 | Dead Prez → Nas | collaborative/featured_on, 2002: Political rap crossover — NY underground | No shared song found | delete |
| rel_c21 | Dead Prez → Kanye West | collaborative/influenced_by, 2004: College Dropout era — Kanye cited DP's political energy | No influence statement or shared credit found | delete |
| rel_c24 | Wale → Kanye West | collaborative/produced_by, 2011: Yikes era sessions | Only an undated, album-less Genius entry ("The Summer League") | delete, or confirm that song and relabel |
| rel_c45 | Freddie Gibbs → Kendrick Lamar | collaborative/featured_on, 2019: Bandana era crossover | No shared song found | delete |
| rel_gr_extra02 | Westside Gunn → Pusha T | collaborative, 2016: Shared Def Jam era and Buffalo-Virginia underground rap kinship | No shared song found; "shared Def Jam era" isn't a connection | delete |
| rel_pe09 | Statik Selektah → Benny the Butcher | collaborative/produced_by, 2020: Griselda/Statik crossover — New York boom-bap continuum | Statik has only mastering credits on tracks with Benny; no production found | delete |
| rel_tde10 | Anthony 'Top Dawg' Tiffith → Kal Banx | mentorship/signed_to, 2015: TDE in-house producer | Only a roster-table row names Kal Banx as TDE, with no date | keep without a year and cite the [TDE](https://en.wikipedia.org/wiki/Top_Dawg_Entertainment) roster, if a table row is enough for you |
| rel_tde16 | Sounwave → Doechii | collaborative/produced_by, 2022: TDE production architecture carries into new era | Only an undated, album-less Genius entry ("Revelation") | delete, or confirm that song and relabel |
| rel_059 | Punch → Isaiah Rashad | mentorship/signed_to, 2013: TDE signing — Punch A&R'd Rashad's Cilvia Demo, one of TDE's most celebrated debut projects | No source says Punch signed or A&R'd Rashad; tde05 covers the signing | delete |
| rel_060 | Punch → Ray Vaughn | mentorship/signed_to, 2021: TDE signing — Punch brought Ray Vaughn in as part of TDE's new West Coast wave | No source says Punch signed Ray Vaughn; tde_m101 covers the label | delete |
| rel_061 | Punch → Zacari | mentorship/signed_to, 2017: TDE signing — Zacari's Love feature on DAMN. debuted under Punch's A&R vision | No source says Punch signed Zacari; tde_m100 covers the label | delete |
| rel_079 | Punch → Lance Skiiiwalker | mentorship/signed_to, 2015: TDE signing — Punch A&R'd Lance Skiiiwalker's unique falsetto-rap hybrid | No source says Punch signed Lance Skiiiwalker; tde_m102 covers the label | delete |
| rel_074 | A$AP Yams → A$AP Ferg | mentorship, 2011: A$AP Mob architect — Yams shaped Ferg's sound and helped develop Trap Lord's aggressive identity | No sentence saying Yams mentored Ferg found; Yams has an additional-vocals credit on "Let It Go" (2013) | type collaborative, label "A$AP Mob"; source [Genius](https://genius.com/A-ap-ferg-let-it-go-lyrics) |
| rel_057 | Eve → Young M.A | mentorship/influenced, 2016: Bars-first female MC lineage — Eve's Ruff Ryders grit is the direct blueprint for Young M.A's Brooklyn style | No influence statement found | delete |
| rel_229 | Jay-Z → Griselda Records | mentorship/influenced: Boom-bap lineage — Griselda cite Jay-Z's late-90s lyricism as a direct blueprint | No influence statement found; Griselda's article does record a management deal with Roc Nation in 2019 (Gunn and Benny) | type collaborative, label "Roc Nation management (2019)", year 2019; source [Griselda Records](https://en.wikipedia.org/wiki/Griselda_Records) |
| rel_230 | Nas → Griselda Records | mentorship/influenced: Illmatic DNA — WSG/Conway/Benny cite Nas as defining the street-poet aesthetic | No influence statement found | delete |
| rel_proto02 | Damian Marley → Chronixx | mentorship/influenced, 2013: Reggae Revival mentor — Damian's Welcome to Jamrock blueprint shaped Chronixx's sound | No mentoring statement found; Genius credits a Marley as producer of Chronixx's "Ghetto People" (2015) | type collaborative, subtype produced_by, label "Ghetto People (2015)", year 2015; source [Genius](https://genius.com/Chronixx-ghetto-people-lyrics) |
| rel_kane02 | Big Daddy Kane → The Notorious B.I.G. | mentorship/influenced, 1993: Biggie's pen game blueprint — Brooklyn lineage, internal rhyme inheritance | No influence statement found; both are on a 1993 freestyle recording | type collaborative, subtype featured_on, label "Budweiser Superfest Freestyle (1993)"; source [Genius](https://genius.com/Dj-mister-cee-budweiser-superfest-freestyle-lyrics) |
| rel_kane03 | Big Daddy Kane → Slick Rick | collaborative, 1989: Golden Age co-signs — Juice Crew era, same moment of East Coast lyrical dominance | Slick Rick appears only as a vocal sample on a Kane song | delete |
| rel_kane04 | Big Daddy Kane → Rakim | collaborative, 1989: Golden Age triarchy — alongside Rakim, redefined technical rapping | No shared credit found; a peer comparison isn't a connection | delete |
| rel_t6m03 | DJ Paul → Scarface | collaborative, 1997: Southern contemporaries — Memphis and Houston defining the sub-regional South sound | No shared credit found; being contemporaries isn't a connection | delete |
| rel_legacy01 | Nines → Knucks | collaborative, 2018: North London rap alliance — both artists anchoring the UK independent scene | Both artists are hidden on the map; no source found | leave hidden, or delete |

## 3. Sourced, but a detail needs fixing (142)

These already have their source in `graph.json`.

| Id | Artists | Stored now | Problem | Proposed fix |
|---|---|---|---|---|
| rel_014 | Kendrick Lamar → J. Cole | collaborative/featured_on, 2024: Cousins (2024) | "Cousins (2024)" matches no song found. Wikipedia has Kendrick on J. Cole's "Forbidden Fruit" (Born Sinner) | label "Forbidden Fruit (2013)", year 2013; then delete bh01 as its duplicate |
| rel_031 | Kanye West → Common | collaborative/produced_by, 2000: Like Water for Chocolate (2000) | Like Water for Chocolate was mostly produced by J Dilla; Kanye was the main producer of Be | label "Be (2005)", year 2005 |
| rel_p11 | J Dilla → Common | collaborative/produced_by, 2005: Be (2005) — near-fully produced by Dilla | The label says Dilla produced nearly all of Be. Wikipedia: Kanye "primarily and executively produced" Be; Dilla did a large part of Like Water for Chocolate | label "Like Water for Chocolate (2000)", year 2000 (the two labels are swapped with 031) |
| rel_029 | Kid Cudi → Kanye West | mentorship/signed_to, 2008: Signed to GOOD Music (2008) | Arrow is reversed: a mentorship link must point from the older or established artist to the newer one | swap to kanye-west → kid-cudi |
| rel_030 | Big Sean → Kanye West | mentorship/signed_to, 2007: Signed to GOOD Music (2007) | Arrow is reversed (as 029) | swap to kanye-west → big-sean |
| rel_042 | Travis Scott → Kanye West | mentorship/mentored_by, 2012: Kanye creative influence | Arrow is reversed (as 029). The source supports influence and a 2012 GOOD Music publishing deal, not mentoring by name | swap to kanye-west → travis-scott; label "GOOD Music publishing deal (2012)" |
| rel_2w01 | Kendrick Lamar → Dr. Dre | mentorship/signed_to, 2010: Signed to Aftermath / Interscope — Dre called Kendrick the best rapper alive | Arrow is reversed. Wikipedia reports the Aftermath deal after Section.80, on "March 8", not 2010; the "best rapper alive" quote wasn't found | swap to dr-dre → kendrick-lamar; year 2012; label "Signed to Aftermath / Interscope (2012)" |
| rel_044 | Tyler, the Creator → Frank Ocean | collective/member_of, 2007: Odd Future | Frank Ocean joined Odd Future in 2010, not 2007 | year 2010 |
| rel_045 | Frank Ocean → Jay-Z | collaborative/featured_on, 2012: Niggaz in Paris remix era | "Niggaz in Paris remix era" isn't their collaboration; the source has Jay-Z on "Biking" | label "Biking (2017)", year 2017 |
| rel_037 | André 3000 → Kanye West | collaborative/featured_on, 2006: The New Atlanta | "The New Atlanta (2006)" names no song; the source has André on "30 Hours" (The Life of Pablo) | label "30 Hours (2016)", year 2016 |
| rel_048 | Missy Elliott → Nas | collaborative/featured_on, 2001: Cross-era East Coast collab | Label names no song, and the year is wrong: "Hot Boyz (Remix)" is from November 1999 | label "Hot Boyz (Remix) (1999)", year 1999 |
| rel_051 | Scarface → Jay-Z | collaborative/featured_on, 2001: My Block remix | "My Block remix (2001)" not found; the source has Jay-Z on "Guess Who's Back" | label "Guess Who's Back (2002)", year 2002 |
| rel_027 | Fat Joe → Nas | collaborative/featured_on, 2000: New York collabs | Label names no song | label "John Blaze (1998)", year 1998 |
| rel_lx06 | Big Pun → Jadakiss | collaborative/featured_on, 1999: NY crossover collabs (1999) | Label names no song | label "John Blaze (1998)", year 1998 |
| rel_026 | Fat Joe → Big Pun | mentorship/discovered_by, 1998: Terror Squad (1998) | Wikipedia dates the Terror Squad signing to 1997 | year 1997 |
| rel_p09 | The Alchemist → Kendrick Lamar | collaborative/produced_by, 2012: Various TDE sessions (2012+) | "Various TDE sessions (2012+)" not supported; the source has "Meet the Grahams" | label "Meet the Grahams (2024)", year 2024 |
| rel_p12 | J Dilla → Busta Rhymes | collaborative/produced_by, 1998: Turn It Up / Fire It Up sessions (1998) | "Turn It Up / Fire It Up sessions (1998)" not supported; the source has the Dillagence mixtape | label "Dillagence (2007)", year 2007 |
| rel_p16 | Madlib → Kanye West | collaborative/produced_by, 2007: Go! (2007) / Crack Music loop inspiration | The source supports "No More Parties in L.A."; "Go!" and "Crack Music" aren't confirmed | label "No More Parties in L.A. (2016)", year 2016 |
| rel_p23 | Pete Rock → Nas | collaborative/produced_by, 1996: Street Dreams remix / NY sessions (1996) | The Street Dreams claim isn't confirmed; the source has "The World Is Yours" | label "The World Is Yours (1994)", year 1994 |
| rel_p25 | Pete Rock → Rakim | collaborative/produced_by, 1997: 8th Wonder tribute collab (1997) | "8th Wonder tribute collab" not found; the source is The 18th Letter | label "The 18th Letter (1997)" |
| rel_wu04 | GZA → Ol' Dirty Bastard | familial/cousin, 1993: Cousins — both Staten Island via Brooklyn | Label says both were from Staten Island; the article has GZA and ODB travelling from Brooklyn to Staten Island to meet RZA | label "Cousins, with RZA" |
| rel_mb01 | Havoc → Prodigy | collective/co_founded, 1993: Mobb Deep co-founders | Wikipedia has Mobb Deep formed in 1990, not 1993 | year 1990 |
| rel_mb05 | The Alchemist → Prodigy | collaborative/produced_by, 2002: H.N.I.C. Pt. 2 production (2008) | Label says H.N.I.C. Pt. 2 (2008) but the year is 2002 | year 2008 |
| rel_mb03 | Prodigy → Nas | collaborative/featured_on, 1996: New York Mafioso era | Label names no song and the year is off: Nas is on "Eye for a Eye" from The Infamous | label "Eye for a Eye (1995)", year 1995 |
| rel_nw01 | Dr. Dre → MC Ren | collective/member_of, 1987: N.W.A | MC Ren joined N.W.A in mid-1988, not 1987 | year 1988 |
| rel_nw02 | Ice Cube → MC Ren | collective/member_of, 1987: N.W.A | As nw01 | year 1988 |
| rel_nw03 | Eazy-E → MC Ren | collective/member_of, 1987: N.W.A — Ruthless Records | As nw01 | year 1988 |
| rel_lx07 | DJ Premier → Jadakiss | collaborative/produced_by, 2004: Consignment / LOX sessions with Preemo | The source is Kiss tha Game Goodbye, not 2004 or "Consignment" | label "Kiss tha Game Goodbye (2001)", year 2001 |
| rel_2k02 | A$AP Rocky → Joey Bada$$ | collaborative/featured_on, 2012: Brooklyn/Harlem boom-bap revival crossover | "1 Train" is on an album from 2013, not 2012 | label "1 Train (2013)", year 2013 |
| rel_2k04 | Joey Bada$$ → Capital STEEZ | collective/co_founded, 2010: Pro Era co-founders | Pro Era formed in 2011 per Wikipedia, not 2010 | year 2011 |
| rel_pe01 | Joey Bada$$ → CJ Fly | collective/co_founded, 2010: Pro Era co-founders — Brooklyn boom-bap collective | As 2k04 | year 2011 |
| rel_pe04 | CJ Fly → Kirk Knight | collective/member_of, 2010: Pro Era collective | Pro Era formed in 2011 | no year |
| rel_pe05 | CJ Fly → Nyck Caution | collective/member_of, 2010: Pro Era collective | As pe04 | no year |
| rel_pe06 | Kirk Knight → Nyck Caution | collective/member_of, 2010: Pro Era collective | As pe04 | no year |
| rel_pe11 | Capital STEEZ → CJ Fly | collective/co_founded, 2010: Pro Era founding members — Steez and CJ Fly were among the earliest | As 2k04 | year 2011 |
| rel_pe12 | DJ Premier → Statik Selektah | collaborative/influenced_by, 2012: Statik cites Preemo as the primary influence on his SP-1200 aesthetic | The source supports Premier inspiring Statik to be a DJ; the SP-1200 claim isn't there | label "Inspired by hearing Premier on Hot 97" |
| rel_2k10 | Pop Smoke → A Boogie wit da Hoodie | collaborative/featured_on, 2019: Brooklyn Drill era crossover | The source is Meet the Woo 2, February 2020, not 2019 | label "Meet the Woo 2 (2020)", year 2020 |
| rel_2k13 | Ghostface Killah → Action Bronson | collaborative/influenced_by, 2013: Bronson's style so closely mirrored Ghostface that the two officially collaborated to address it | "The two officially collaborated to address it" isn't supported; "Meteor Hammer" is just a 2011 collaboration | label "Style widely compared to Ghostface's" |
| rel_2k15 | Nicki Minaj → Cardi B | collaborative/featured_on, 2018: MotorSport (2018) with Migos — New York female rap crossover | MotorSport came out on October 27, 2017, not 2018 | year 2017 |
| rel_2w06 | DJ Mustard → Kendrick Lamar | collaborative/produced_by, 2012: Backstreet Freestyle (GKMC, 2012) — Mustard's signature production | "Backstreet Freestyle" is a misspelling of "Backseat Freestyle", which Hit-Boy produced | label "Not Like Us (2024)", year 2024 |
| rel_2w07 | Kendrick Lamar → Baby Keem | familial/cousin, 2019: The Hillbillies (2021) — Baby Keem × Kendrick Lamar single, pgLang | "The Hillbillies" came out in May 2023, not 2021 | label "Cousins — The Hillbillies (2023)" |
| rel_2w12 | Nipsey Hussle → Dom Kennedy | collaborative/featured_on, 2012: Crenshaw x Leimert Park — LA independent movement | Label names no record; the source dates The Marathon Continues to November 1, 2011 | label "The Marathon Continues (2011)", year 2011 |
| rel_2w16 | Anderson .Paak → Kendrick Lamar | collaborative/featured_on, 2016: Compton mutual respect — Malibu era crossover | Label names no song | label "Tints (2018)", year 2018 |
| rel_2w17 | Vince Staples → Kendrick Lamar | collaborative/featured_on, 2015: West Coast critical rap crossover (2015–2017) | Label names no song | label "Opps (Black Panther, 2018)", year 2018 |
| rel_c04 | Mos Def → Kanye West | collaborative/featured_on, 2007: Graduation era NYC-Chicago crossover | "Graduation era" is vague; the sources list "Two Words" and "Drunk and Hot Girls" | label "Two Words (The College Dropout)", year 2004 |
| rel_c10 | AZ → DJ Premier | collaborative/produced_by, 1995: Preemo sessions on Doe or Die | Premier isn't among Doe or Die's listed producers; he produced on The Format | label "The Format", year 2006 |
| rel_c12 | Cam'ron → Jay-Z | collaborative/featured_on, 2001: Roc-A-Fella era / Oh Boy (2002) — before the split | The label mixes eras; the source has Jay-Z guesting on Come Home with Me | label "Come Home with Me (2002)", year 2002 |
| rel_c13 | Cam'ron → Kanye West | collaborative/produced_by, 2002: Kanye produced Oh Boy (2002) — one of his earliest hits | Just Blaze produced "Oh Boy", not Kanye; Kanye produced elsewhere on Come Home with Me | label "Come Home with Me (2002)" |
| rel_c16 | Big L → Jay-Z | collaborative/featured_on, 1995: 7 Minute Freestyle — Harlem cipher legends | The source is "Da Graveyard", not the freestyle | label "Da Graveyard (1995)" |
| rel_c18 | Big L → Cam'ron | collective/member_of, 1994: Children of the Corn — Harlem collective (1994) | Children of the Corn was founded in 1993 | year 1993 |
| rel_c26 | Fabolous → Jadakiss | collaborative/featured_on, 2005: Make Me Better era / Brooklyn-Yonkers collab | "Make Me Better era" isn't their collaboration | label "Friday on Elm Street (2017)", year 2017 |
| rel_c27 | Fabolous → French Montana | collaborative/featured_on, 2013: NY rap scene crossover (2013) | The guest list is from a mixtape released on November 20, 2012 | year 2012 |
| rel_c32 | Swizz Beatz → Lil Wayne | collaborative/produced_by, 2008: Tha Carter III era production | Tha Carter III isn't supported; the source is "Uproar" on Tha Carter V | label "Uproar (2018)", year 2018 |
| rel_c37 | Roddy Ricch → Nipsey Hussle | collaborative/featured_on, 2018: Racks in the Middle (Nipsey, 2019) — Grammy-winning song | "Racks in the Middle" came out in February 2019, not 2018 | year 2019 |
| rel_c38 | Roddy Ricch → Kendrick Lamar | collaborative/featured_on, 2020: Compton generational crossover | The source is "Dodger Blue" on GNX | label "Dodger Blue (2024)", year 2024 |
| rel_c39 | Roddy Ricch → DJ Mustard | collaborative/produced_by, 2019: Please Excuse Me era production | The label names no song | label "High Fashion (2019)" |
| rel_c42 | Thundercat → Anderson .Paak | collaborative/featured_on, 2017: West Coast jazz-funk crossover | The source is the 2021 Silk Sonic album | label "An Evening with Silk Sonic (2021)", year 2021 |
| rel_c52 | Hit-Boy → A$AP Rocky | collaborative/produced_by, 2013: A$AP Forever / ALLA sessions | The source is "Goldie"; the label's two titles aren't confirmed | label "Goldie"; year 2012 |
| rel_c55 | Problem → YG | collaborative/featured_on, 2013: My Krazy Life writing credits / LA scene | The source is E-40's "Function", 2012 | label "Function (2012)", year 2012 |
| rel_c56 | Problem → Nipsey Hussle | collaborative/featured_on, 2014: Crenshaw / Marathon era Compton collab | The source is Snoop Dogg's "Upside Down", 2009 | label "Upside Down (2009)", year 2009 |
| rel_c57 | Larry June → The Alchemist | collaborative/produced_by, 2022: The Great Escape (2022) — brought Larry June national attention | The Great Escape came out in 2023 | label "The Great Escape (2023)", year 2023 |
| rel_tde02 | Anthony 'Top Dawg' Tiffith → Kendrick Lamar | mentorship/signed_to, 2004: Signed Kendrick as a teen — launched hip-hop's most consequential roster move | Wikipedia says Kendrick signed in 2005, not 2004 | year 2005 |
| rel_tde04 | Anthony 'Top Dawg' Tiffith → Ab-Soul | mentorship/signed_to, 2009: Signed to TDE (2009) | Ab-Soul signed in 2007, not 2009 | label "Signed to TDE (2007)", year 2007 |
| rel_dv05 | J. Cole → Lute | mentorship/signed_to, 2017: Signed to Dreamville (2017) — Gold Mouf solidified Carolina roots | Lute's signing was announced on December 8, 2015, not 2017 | label "Signed to Dreamville (2015)", year 2015 |
| rel_dv12 | J. Cole → JID | mentorship/signed_to, 2017: J. Cole personally recruited JID after hearing DiCaprio (2017) — seminal signing | The DiCaprio EP is from January 2015, not 2017; "personally recruited" isn't supported | label "Signed to Dreamville (2017)" |
| rel_gr01 | Westside Gunn → Conway the Machine | familial/sibling, 2014: Brothers (Alvin & Damon Lamar Worthy) — co-founded Griselda Records | They are half-brothers, and Conway is Demond Price, not "Damon Lamar Worthy"; Griselda dates to 2012 | label "Half-brothers — co-founded Griselda Records"; year 2012 |
| rel_gr02 | Westside Gunn → Benny the Butcher | familial/cousin, 2014: Cousins — co-founded Griselda Records out of Buffalo, NY | Griselda dates to 2012 in both men's co-founding sentence | year 2012 |
| rel_gr03 | Conway the Machine → Benny the Butcher | collective/co_founded, 2014: Griselda co-founders — three Buffalo MCs who rewrote underground rap's map | Wikipedia conflicts with itself: Westside Gunn's article counts Benny as a co-founder, the Griselda article doesn't | subtype member_of |
| rel_186 | Griselda Records → Benny the Butcher | collective/co_founded | As gr03: the Griselda article names Westside Gunn, Conway and Mach-Hommy as the founders | subtype signed_to |
| rel_gr06 | Westside Gunn → Rome Streetz | mentorship/signed_to, 2021: Griselda affiliate — Bronx extension of the Buffalo boom-bap empire | Rome Streetz was born in London and raised from infancy in Queens, not the Bronx | label "Signed to Griselda (2021)" |
| rel_gr07 | Westside Gunn → Stove God Cooks | mentorship/signed_to, 2020: Westside Gunn exec-produced Reasonable Drought (2020) — sealed the signing | Roc Marciano "solely produced" Reasonable Drought, and it came out before the signing; Gunn as executive producer isn't supported | label "Signed to Griselda (2020)" |
| rel_gr16 | The Alchemist → Benny the Butcher | collaborative/produced_by, 2020: Tana Talk 3 + The Plugs I Met (2020) — ALC/Benny is a canonical pairing | The Plugs I Met came out in June 2019, not 2020; Tana Talk 3 is 2018 | label "Tana Talk 3 (2018)", year 2018 |
| rel_dj04 | Russell Simmons → LL Cool J | mentorship/signed_to, 1985: Signed to Def Jam — Russell managed LL's early career | Wikipedia has LL signed by Def Jam in 1984 | year 1984 |
| rel_dj06 | Rick Rubin → Public Enemy | collaborative/produced_by, 1987: Yo! Bum Rush the Show (1987) — Rubin produced; Bomb Squad took over from It Takes a Nation | The quote supports Rubin producing for Public Enemy in general; the Yo! Bum Rush article credits the Bomb Squad's production | label "Brought Public Enemy to Def Jam" |
| rel_dj07 | Russell Simmons → Jay-Z | collective/member_of, 2004: Jay-Z appointed Def Jam President & CEO (2004-2008) — carried the torch | Jay-Z ran Def Jam from 2004 to 2007, not 2008; this is a label tie, not a shared group | label "Def Jam — Jay-Z was president 2004–2007" |
| rel_dj08 | Rick Rubin → Jay-Z | collaborative/produced_by, 2013: Magna Carta Holy Grail (2013) — Rubin consulted on production direction | "Consulted on direction" isn't supported; the source is "99 Problems" | label "99 Problems", year 2003 |
| rel_ds02 | Birdman → Juvenile | mentorship/signed_to, 1994: Cash Money Records (1994) | Wikipedia has Juvenile signing after Being Myself (1995), so not in 1994 | no year; label "Cash Money Records" |
| rel_ds09 | Mannie Fresh → Birdman | collaborative/produced_by, 2002: B2K (2002) / Cash Money Millionaires collective production | "B2K (2002)" isn't a Birdman record I could find; the source is the duo Big Tymers | label "Big Tymers" |
| rel_ds19 | Master P → Mystikal | mentorship/signed_to, 1995: No Limit Records (1995) — Unpredictable (1997) | Mystikal signed in 1996, not 1995 | label "No Limit Records (1996)", year 1996 |
| rel_ds38 | Rico Wade → Future | familial/cousin, 1983: First cousins — Future's bloodline ties to the Dungeon Family through Rico Wade of Organized Noize | The year 1983 is Future's birth year, not a relationship date | no year |
| rel_100 | Anderson .Paak → Knxwledge | collective/co_founder, 2014: NxWorries — Yes Lawd! (2016) is a landmark neo-soul/hip-hop fusion album on Stones Throw | Wikipedia has NxWorries formed in 2015, not 2014 | year 2015 |
| rel_085 | The Alchemist → Earl Sweatshirt | collaborative, 2021: Feet of Clay (2021) — Alchemist-produced Earl EP, peak of the new NYC underground | Feet of Clay was mainly produced by Earl, with Alchemist supporting; the source is "E. Coli" on Alchemist's Bread | label "E. Coli (2018)", year 2018 |
| rel_087 | Future → Young Thug | collaborative, 2015: No Cap (2017) — standout cut from Super Slimey (Future × Young Thug) | Super Slimey is 2017, not 2015 | year 2017 |
| rel_088 | Metro Boomin → 21 Savage | collaborative, 2016: Runnin — Metro Boomin × 21 Savage (Heroes & Villains, 2022) | "Runnin" is on Savage Mode II (2020), not Heroes & Villains | label "Runnin (Savage Mode II, 2020)", year 2020 |
| rel_busta01 | Busta Rhymes → The Notorious B.I.G. | collaborative, 1995: East Coast peak-era collab — What's It Gonna Be and Bad Boy remix connections | "What's It Gonna Be" isn't with Biggie; the source is the "Flava in Ya Ear" remix | label "Flava in Ya Ear (Remix) (1994)", year 1994 |
| rel_busta02 | Busta Rhymes → Lil Wayne | collaborative, 2006: Arab Money era crossover — Southern/East Coast feature exchange | The source is a guest spot on Busta's own album; "Arab Money" had Wayne on its remix, two years after the stored 2006 | label "Arab Money (Remix)"; year 2008 once confirmed |
| rel_231 | Mobb Deep → Wu-Tang Clan | collaborative/featured_on, 1995: New York 90s underground — shared DNA of hardcore Queens/Staten Island sound | Label names no song; the source is The Infamous, with Raekwon and Ghostface as guests | label "The Infamous (1995)" |
| rel_tde_ir01 | Isaiah Rashad → Kendrick Lamar | collaborative, 2013: TDE labelmates — Kendrick cosigned Rashad's signing in 2013 | "Kendrick cosigned Rashad's signing" isn't supported | label "TDE labelmates" |
| rel_243 | Kendrick Lamar → SiR | collective/member_of, 2016: TDE labelmates | SiR signed in January 2017, not 2016 | year 2017 |
| rel_244 | Kendrick Lamar → Ray Vaughn | collective/member_of, 2016: TDE labelmates | Ray Vaughn signed in 2020, announced in 2021, not 2016 | year 2020 |
| rel_tde_m100 | Zacari → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signing announced in January 2019 | year 2019 |
| rel_tde_m101 | Ray Vaughn → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2020, announced in 2021 | year 2020 |
| rel_tde_m102 | Lance Skiiiwalker → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in May 2016 | year 2016 |
| rel_gr_extra01 | Westside Gunn → Boldy James | collaborative, 2020: Griselda / Boldy James collaboration — MIBBS (2020) and frequent features | The source supports Boldy signing to Griselda in 2020; "MIBBS (2020)" wasn't found | label "Griselda Records (2020)" |
| rel_2w09 | Kendrick Lamar → SZA | collective/member_of, 2013: TDE labelmates — Ctrl (2017) sessions included Kendrick input | "Ctrl sessions included Kendrick input" isn't in the quote | label "TDE labelmates" |
| rel_233 | Rakim → Jay-Z | mentorship/influenced: Blueprint influence — Jay-Z's cadence and internal rhyme schemes trace directly to Rakim's innovationsquot; | Stray text at the end of the label: "innovationsquot;" | label "Jay-Z names Rakim as an inspiration" |
| rel_2w10 | Nipsey Hussle → YG | collaborative/featured_on, 2014: My Krazy Life feature — the definitive Crenshaw/Compton alliance | The matched quote is for The Marathon Continues (2011), not My Krazy Life | label "The Marathon Continues (2011)", year 2011 |
| rel_c05 | Talib Kweli → J Dilla | collaborative/produced_by, 2001: Dilla produced Kweli's Quality (2002) sessions | Quality came out in November 2002, not 2001 | label "Quality (2002)", year 2002 |
| rel_c35 | Ty Dolla $ign → Travis Scott | collaborative/featured_on, 2015: West Coast R&B-trap crossover | The label names no record; the source is the Beach House EP, January 2014 | label "Beach House EP (2014)", year 2014 |
| rel_240 | Kendrick Lamar → Zacari | collective/member_of, 2016: TDE labelmates | Zacari's signing was announced in January 2019, not 2016 | year 2019 |
| rel_017 | The Notorious B.I.G. → Nas | collaborative/featured_on, 1996: East Coast legends | Only posthumous pairings found: Nas appears on Biggie's Born Again (1999). Nothing from 1996 | label "I Really Want to Show You (1999, posthumous)", year 1999 |
| rel_032 | Common → Chance The Rapper | collaborative/featured_on, 2013: Chicago connection | The pairing found is the "Fight or Flight" remix, August 2014, not 2013 | label "Fight or Flight (Remix) (2014)", year 2014 |
| rel_038 | T.I. → Gucci Mane | collaborative/featured_on, 2005: Atlanta trap era | The pairing found is from 2012, not 2005 | label "Plain Jane (Remix) (2012)", year 2012 |
| rel_049 | Missy Elliott → Eminem | collaborative/featured_on, 2001: Early 2000s collab | The song is from June 1999, not 2001 | label "Busa Rhyme (1999)", year 1999 |
| rel_054 | Puff Daddy → Jay-Z | collaborative/featured_on, 1996: New York hip-hop scene | The song found is from Forever (August 1999), not 1996 | label "Do You Like It… Do You Want It… (1999)", year 1999 |
| rel_p05 | DJ Premier → Busta Rhymes | collaborative/produced_by, 1998: Passed the Course (1998) | "Passed the Course" (1998) wasn't found; Premier is credited on "True Indeed" (2020) | label "True Indeed (2020)", year 2020 |
| rel_p06 | DJ Premier → Scarface | collaborative/produced_by, 2002: The Fix (2002) | Premier isn't among the listed producers of The Fix; he produced Gang Starr's "Betrayal" featuring Scarface | label "Betrayal (Gang Starr, 1998)", year 1998 |
| rel_p07 | The Alchemist → Eminem | collaborative/produced_by, 2009: Relapse production (2009) | The 2009 credit is Alchemist's own song with Eminem; the Relapse claim wasn't found | label "Chemical Warfare (2009)" |
| rel_p10 | The Alchemist → Pusha T | collaborative/produced_by, 2018: Infrared / various (2018) | "Infrared" wasn't found as an Alchemist production; the credit is from 2008 | label "Lose Your Life (2008)", year 2008 |
| rel_p17 | Madlib → Scarface | collaborative/produced_by, 2002: Balls and My Word (2002) | Madlib isn't among the listed producers of The Fix; the credit is "Broken" with Freddie Gibbs | label "Broken (Piñata, 2014)", year 2014 |
| rel_p20 | Pharrell Williams → Nicki Minaj | collaborative/produced_by, 2012: Marilyn Monroe (2012) | "Marilyn Monroe" was produced by J.R. Rotem and Dreamlab, not Pharrell | label "the light is coming (Ariana Grande, 2018)", year 2018 |
| rel_p24 | Pete Rock → Big Pun | collaborative/produced_by, 1998: Capital Punishment production (1998) | The credit is on Pete Rock's own Soul Survivor, not Capital Punishment | label "Verbal Murder 2 (1998)" |
| rel_mb04 | The Alchemist → Havoc | collaborative/produced_by, 2002: Hell on Earth era / ALC sessions | The credit found is from 2004, not the Hell on Earth era | label "D Block 2 QB (2004)", year 2004 |
| rel_nw06 | Dr. Dre → DJ Quik | collaborative/featured_on, 1992: G-Funk crossover sessions (early 90s) | The song found is from 2001, not the early 90s | label "Put It On Me (2001)", year 2001 |
| rel_2k12 | DJ Premier → Dave East | collaborative/produced_by, 2016: Preemo produced for Dave East in the Harlem tradition | The credit found is PRhyme's "Era" (PRhyme is Premier and Royce da 5'9"), 2018, not 2016 | label "Era (PRhyme, 2018)", year 2018 |
| rel_2w02 | Dr. Dre → Nipsey Hussle | collaborative/featured_on, 2016: Compton (2015) era sessions — Dre supported Nipsey's independent model | The song found is from December 2021, not the Compton sessions | label "Diamond Mind (2021)", year 2021 |
| rel_c03 | Mos Def → Jay-Z | collaborative/featured_on, 2000: Def Jam era crossover (2000) | The track found is the "Get By" remix, dated 2003 by Genius | label "Get By (Remix) (2003)", year 2003 |
| rel_c15 | Juelz Santana → Lil Wayne | collaborative/featured_on, 2006: There It Go (The Whistle Song) era NYC/South crossover | The track found is on Tha Carter III, not the "There It Go" era | label "You Ain't Got Nuthin (2008)", year 2008 |
| rel_c17 | Big L → Nas | collaborative/featured_on, 1995: NY lyricist era crossover | The only joint track found is posthumous, from 2025; nothing from 1995 | label "u ain't gotta chance (2025, posthumous)", year 2025 |
| rel_c19 | Big L → DJ Premier | collaborative/produced_by, 1995: Lifestylez production sessions with Preemo | Premier isn't among the listed producers of Lifestylez ov da Poor & Dangerous; he produced on The Big Picture | label "Platinum Plus (The Big Picture, 2000)", year 2000 |
| rel_c23 | Wale → J. Cole | collaborative/featured_on, 2011: Dreamville / MMG era crossover collab | The song found is from 2009, before either label tie in the text | label "Beautiful Bliss (2009)", year 2009 |
| rel_c25 | Fabolous → Jay-Z | collaborative/featured_on, 2003: Def Jam Brooklyn era | The song found is from 2007, not 2003 | label "Brooklyn (2007)", year 2007 |
| rel_c29 | Swizz Beatz → DMX | collaborative/produced_by, 1998: Ruff Ryders era — Party Up (Up in Here) (1998) | Genius dates the song to December 1999, not 1998 | label "Party Up (Up in Here) (1999)", year 1999 |
| rel_c30 | Swizz Beatz → Kendrick Lamar | collaborative/produced_by, 2017: DNA. (DAMN., 2017) — Grammy-winning production | "DNA." was produced by Mike WiLL Made-It, not Swizz Beatz | label "untitled 07 (2016)", year 2016 |
| rel_c31 | Swizz Beatz → Kanye West | collaborative/produced_by, 2010: My Beautiful Dark Twisted Fantasy sessions | No production credit on My Beautiful Dark Twisted Fantasy found; the credit is from The Life of Pablo | label "Ultralight Beam (2016)", year 2016 |
| rel_c33 | Ty Dolla $ign → Kendrick Lamar | collaborative/featured_on, 2015: DAMN. era West Coast sessions | The song is from Free TC (2015), not the DAMN. era | label "LA (Free TC, 2015)" |
| rel_c36 | Ty Dolla $ign → Nipsey Hussle | collaborative/featured_on, 2016: LA cross-scene collab | The song found is from 2021, not 2016 | label "Diamond Mind (2021)", year 2021 |
| rel_c47 | Boldy James → Madlib | collaborative/produced_by, 2021: Bo Jackson (2020) and Manger on McNichols (2021) | Both albums in the label are wrong: Bo Jackson is by The Alchemist and Manger on McNichols by Sterling Toles | label "Everything Designer (2025)", year 2025 |
| rel_c53 | Blueface → DJ Mustard | collaborative/produced_by, 2019: LA ratchet era crossover | The song found is from July 2020, not 2019 | label "Traphouse (2020)", year 2020 |
| rel_c58 | Larry June → Dom Kennedy | collaborative/featured_on, 2019: Bay/LA West Coast independent rap crossover | The song found is from 2020, not 2019 | label "Orange Juice Wit Dom (2020)", year 2020 |
| rel_c60 | Lupe Fiasco → Jay-Z | collaborative/featured_on, 2007: Superstar / Atlantic era crossover | The song found is from 2006's Food & Liquor, not the "Superstar" era | label "Pressure (2006)", year 2006 |
| rel_c61 | Lupe Fiasco → Common | collaborative/featured_on, 2006: Chicago conscious rap crossover — both produced by Kanye | The song found is from 2014, not 2006 | label "Remission (2014)", year 2014 |
| rel_tde15 | Kendrick Lamar → Reason | collaborative/featured_on, 2019: TDE catalog collab / There You Have It era | Kendrick is credited as producer, writer and additional vocals, not as a featured artist; the song is from 2018 | subtype produced_by, label "Seasons (Black Panther, 2018)", year 2018 |
| rel_gr17 | The Alchemist → Mach-Hommy | collaborative/produced_by, 2021: Pray for Haiti production — ALC and Mach's singular underground masterwork | Alchemist isn't among the listed producers of Pray for Haiti; the credit is on Evidence's Weather or Not | label "Sell Me This Pen (Evidence, 2018)", year 2018 |
| rel_pe08 | Statik Selektah → Nas | collaborative/produced_by, 2010: Statik produced for Nas across multiple projects — legacy continuation | The credit found is from 2019, not 2010 | label "Lost Freestyle (2019)", year 2019 |
| rel_ds35 | Killer Mike → Dungeon Family | collective/member_of, 2003: Dungeon Family extended — Purple Ribbon / Big Boi's creative circle | The album is from 2001; the song groups Killer Mike with the crew's second generation | label "Dungeon Family, second generation (Even in Darkness, 2001)", year 2001 |
| rel_krs02 | KRS-One → Big Daddy Kane | collaborative, 1990: Golden Age peers — Stop the Violence Movement, mutual respect across camps | The song is from 2000; the Stop the Violence Movement claim wasn't confirmed | label "Class of '87 (2000)", year 2000 |
| rel_krs01 | KRS-One → Rakim | collaborative, 1989: East Coast contemporaries — both defined the lyrical standard of the Golden Age | The song is from 2007, not 1989 | label "Classic (Better Than I've Ever Been) (2007)", year 2007 |
| rel_nw07 | Snoop Dogg → DJ Quik | collaborative/featured_on, 1994: West Coast label crossover sessions | The song found is from 1998, not 1994 | label "Medley For A \"V\" (1998)", year 1998 |
| rel_ugk03 | Pimp C → Scarface | collaborative, 1994: Texas blueprint — both anchored Southern rap before it crossed over | The song is from 1998, not 1994, and Pimp C appears through UGK | label "2 Real (Scarface ft. UGK, 1998)", year 1998 |
| rel_064 | Rick Ross → Jay-Z | collaborative, 2009: Maybach Music era — Free Mason (2010) and cross-label collab at the pinnacle of both careers | "Free Mason" is from July 2010, not 2009 | year 2010 |
| rel_066 | Rick Ross → Lil Wayne | collaborative, 2009: Maybach Music (Remix) — defining South crossover, MMG x Cash Money power move | The "Maybach Music (Remix)" claim was not confirmed; the shared track found is an Ace Hood remix from August 2011 | label "Hustle Hard (Remix) (2011)", year 2011 |

## 4. Sourced, but a duplicate (17)

| Id | Artists | Stored now | Problem | Proposed fix |
|---|---|---|---|---|
| rel_bh01 | Kendrick Lamar → J. Cole | collaborative/featured_on, 2013: Black Friday — Kendrick's surprise Cole diss/collab mythology (2013); later unified on 'First Person Shooter' (2023) | The label credits "First Person Shooter" to the pair; Wikipedia: it is Drake featuring J. Cole, and it reignited the feud with Kendrick | delete; 014 carries the connection |
| rel_dv_extra01 | JID → J. Cole | mentorship, 2017: Signed to Dreamville — J. Cole personally recruited JID after hearing DiCaprio (2017) | Duplicate of dv12, with the arrow reversed | delete |
| rel_dv13 | Lute → J. Cole | collective/member_of, 2017: Dreamville — shared Carolinas geography and introspective pen | Lute signed in 2015; also repeats dv05 | delete, or year 2015 |
| rel_p33 | MF DOOM → Madlib | collaborative/co_produced, 2004: Madvillainy (2004) — both architect and MC | Duplicate of p15 (same album) | delete |
| rel_077 | Killer Mike → El-P | collaborative/co_founder, 2012: Run The Jewels (2013) — the most critically acclaimed hip-hop duo of the 2010s | Duplicate of ds36, with the wrong year (2012) | delete |
| rel_078 | Mos Def → Talib Kweli | collaborative/co_founder, 1998: Black Star (1998) — Mos Def & Talib Kweli Are Black Star, a cornerstone of conscious hip-hop | Duplicate of c01 | delete |
| rel_c07 | Talib Kweli → Mos Def | collective/co_founded, 1998: Black Star — Rawkus Records | Duplicate of c01 | delete |
| rel_c62 | Mos Def → Talib Kweli | collaborative/featured_on, 2004: The Reflection Eternal era ongoing collab | Duplicate of c01; "Reflection Eternal" is Kweli's group with Hi-Tek | delete |
| rel_239 | Kendrick Lamar → Isaiah Rashad | collective/member_of, 2011: TDE labelmates | Isaiah Rashad signed in 2013, not 2011; also duplicates tde_ir01 | delete, or year 2013 |
| rel_096 | Lance Skiiiwalker → Kendrick Lamar | collaborative, 2017: TDE labelmates — both on the same label through the DAMN. era creative peak | Same link as 242 | delete |
| rel_tde_m97 | Isaiah Rashad → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2013; repeats tde05 | delete, or year 2013 |
| rel_tde_m98 | Doechii → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2022; repeats tde09 | delete, or year 2022 |
| rel_tde_m99 | SiR → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2017; repeats tde07 | delete, or year 2017 |
| rel_tde_m105 | SZA → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2013; repeats tde06 | delete, or year 2013 |
| rel_tde_m106 | Schoolboy Q → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2009; repeats tde03 | delete, or year 2009 |
| rel_tde_m107 | Ab-Soul → Anthony 'Top Dawg' Tiffith | collective/member_of, 2012: TDE member | Year 2012 is wrong: signed in 2007; repeats tde04 | delete, or year 2007 |
| rel_063 | Ray Vaughn → Kendrick Lamar | collaborative, 2022: TDE labelmates — Ray Vaughn's On My Way (2022) follows Kendrick's TDE legacy | Duplicate of 244; the "On My Way" claim wasn't confirmed | delete |

The remaining two-way pairs (for example artist → group "member_of" and group → artist "co_founded": 181–196, 205–210, 223–228) repeat each other by design and are left alone.

## Shipping the fixes

Deletions, retyping and reversed arrows change the graph, so they need a new layout (`npm run layout`, `--use <seed>`) and a `GRAPH_CACHE_VERSION` bump. The added sources alone need only the version bump and `npm run layout -- --restamp` so returning visitors see them.

## Song previews removed (72)

Every preview that didn't name both artists or the labelled song was checked against its Genius credits. Rule: for two artists, both must be on the track; for a signing, discovery or group, the person who was signed, discovered or joined must be on it. These failed:

- rel_005: Still D.R.E. (feat. Snoop Dogg)
- rel_016: One More Chance / Stay With Me (Radio Edit)
- rel_017: You're Nobody (Til Somebody Kills You) [Amended]
- rel_028: Heartless
- rel_029: Hurricane
- rel_031: Funky For You
- rel_039: Gucci Bucket Hat (feat. Herion Young)
- rel_045: Ni**as in Paris
- rel_051: On My Block
- rel_054: NEW YORK (CONCEPT DE PARIS) [feat. Gil Scott-Heron]
- rel_p05: I Know What You Want (feat. Flipmode Squad)
- rel_p06: The Fix
- rel_p10: Infrared
- rel_p11: Your Side of the Bed
- rel_p12: Turn It Up (Remix) / Fire It Up
- rel_p17: Balls and My Word
- rel_p18: Despicable Me
- rel_p20: Marilyn Monroe
- rel_p21: Intro
- rel_p23: Rest Easy Phife / ID2 (from Brooklyn Summer Sessions, Vol. 2) [Mixed]
- rel_wu04: Living In the World Today
- rel_qt04: Pause (feat. Frank-N-Dank)
- rel_lx03: Think We Got a Problem (feat. Bun B & The Game)
- rel_lx04: I'll Be Missing You (feat. Faith Evans, 112)
- rel_lx05: I'll Be Missing You (feat. Faith Evans, 112)
- rel_nw02: No Vaseline
- rel_nw03: No More ?'s
- rel_nw05: Qué Maldición
- rel_nw08: It Ain't Nuthin'
- rel_nw10: Now Or Never
- rel_2k10: MVP (feat. Myke Towers)
- rel_2w02: Bullets Rmx
- rel_2w05: Don't Take Days Off (feat. DUBB)
- rel_2w08: Compton (feat. Dr. Dre)
- rel_2w13: Independent (feat. Allyn)
- rel_2w16: Compton (feat. Dr. Dre)
- rel_c01: Let Freedom Reign (feat. Talib Kweli & Black Thought)
- rel_c06: Heartless
- rel_c09: Good Life (Group Home Mix)
- rel_c12: Oh Boy (feat. Juelz Santana)
- rel_c13: Off The Grid
- rel_c15: There It Go! (The Whistle Song) [Radio Edit]
- rel_c16: Put It On
- rel_c18: Put It On
- rel_c22: You Got Me
- rel_c30: DNA.
- rel_c31: Power
- rel_c32: A Milli
- rel_c34: Ultralight Beam
- rel_c51: Gotta Have It
- rel_c52: Bezerk (feat. A$AP Ferg)
- rel_c60: Daydreamin' (feat. Jill Scott)
- rel_c61: 8 Minutes to Sunrise (feat. Jill Scott)
- rel_legacy02: Runaway (feat. Pusha T)
- rel_tde_ir02: X
- rel_dv03: Stick (feat. Sheck Wes)
- rel_dv04: No Role Modelz
- rel_gr01: Waly Fay
- rel_gr02: Burden Of Proof
- rel_gr05: Griselda Express
- rel_gr06: Griselda Express
- rel_dj02: Luv U  Better
- rel_ds03: Money to Blow
- rel_ds04: Money to Blow
- rel_ds09: Drop It Like It's Hot
- rel_ds11: You (feat. Lil Wayne)
- rel_ds13: You (feat. Lil Wayne)
- rel_ds14: It Ain't My Fault
- rel_ds15: Down for My N's
- rel_ds16: Down for My N's
- rel_proto01: Reggae Revival (feat. Romain Virgo)
- rel_1013: Run It Up
