# The Journal, read as a book: critiques and what was changed

Method: simulated holidays (`tools/journal_scenarios.py`) for four ways of playing (a homebody who stays by the light and shops, a voyager who sails ever outward, a storm-beset run, a gardener who nets trash and plants seeds) are run through the real Journal engine (`tools/journal_dump.js`) and read as manuscripts. Each round's critique is written as an editor would write it, of the prose and of the illustration, and its fixes are made before the next round.

## Round 1 (after the field-journal rewrite)

### As a story
1. **No arc.** It is a log, not a narrative: things happen in order but nothing is pursued. The questions the writer raises in the margin ("The bells: always at dusk? Listen tomorrow.") are never taken up again; a field journal's drama is exactly the slow answering of its own questions.
2. **No day has a shape.** Days begin with a wake line and stop when the writer falls asleep. There is no evening reckoning — what was done, how far, what was learnt, what is still unknown, what tomorrow is for — which is where a journal-keeper's character shows.
3. **Repetition that reads as a machine.** The voyager's every crossing ends "Farther out than before, and correspondingly far from fresh water"; every hour is announced ("Noon." "Afternoon." "Midnight.") though the page heading already says it; the spill's spread is reported after every turn; the barrel-low warning repeats each crossing.
4. **Lists where sentences should be.** The looking-about sentences pile up items each with its own reachability clause ("…within reach by daylight, but not on the water remaining, a cleared pool…, near enough to reach before dark and a glint of glass…, within reach by daylight, but not on the water remaining"). A person would look, and then draw one conclusion.
5. **False sequence.** The colour notes are written as an ordinal series ("A third: …", "A fourth: …") but are met in any order: the first one met can be "A third".
6. **Seams in the grammar.** Distance phrases containing commas break the clause round them ("The work far out, the light no larger than a bright star ended…"); shop names that end with a full stop end the sentence early ("Noted Clock smith., too far…"); a tear's recount is filed as work done ("Worked: 4 stars").
7. **The voice slips.** The naming parentheses still speak in the earlier, breezy register ("a small copy of the big one in the middle: a star, then"; "a gem, near enough") inside otherwise careful prose.
8. **Terse repeats of the great events.** "Dark circles twice." is the whole account of the most remarkable thing the writer has seen, the second time.

### As illustration
9. **The same picture, over and over.** The crossing sketch is drawn at nearly every crossing (nine times in three days), because each crossing counts as new; the hour's sky is drawn hour after hour. A sketchbook draws a thing once well, then draws what is new.
10. **No chart.** An explorer's book always has the route: the day's course drawn as a chart, its stations marked by hour and by what happened there. Without it the reader cannot see the geography the prose describes.
11. **Captions are generic** ("The day's crossing, from one pool to the next.") where they should say what this drawing records.

### Changes made
- **Threads**: a margin query opens a thread (`nb`); its answer is written when the evidence comes (`qa.<id>` rows in `journal.csv`, triggered by `on:<id>`), as a dated follow-up, or the question is carried forward unanswered.
- **The evening reckoning** (`rem.*`): each day closes with remarks — how much sailing and how far, the work below and its outcome, what was gathered, the weather, people met (letters, shops), the questions still open, and a plan for tomorrow drawn from how the day ended — with **a chart of the day's course** (Fig.: stations by hour, a dive, a shop, a tear, where the barrel ran dry).
- **Restraint**: hour lines only when the hour itself has something to show (first description, dusk bells, the night); the spread once a day or when it passes the buoy; "farther out" once a day; the barrel warning once when it first runs low.
- **Looking about** is a list of what was seen, then one judgement of what could be reached (`look.reach.*`).
- The colour notes lose their ordinals; distance clauses are set off as their own sentence; names lose a trailing full stop; a tear's recount is not filed as work.
- The naming parentheses rewritten in the careful voice.
- The crossing is no longer drawn at each crossing (the chart replaces it); the hour's sky once per hour of day.

## Round 2

### As a story
1. **The remarks are a form, not a reflection.** Seven short lines ("Settled weather." "A letter found.") read like a ship's log template. An evening entry should be prose: what the day amounted to, what was learnt, how it felt, and what next — in two or three paragraphs, not a checklist. The day's total is told with a phrase made for one haul ("Gathered in all load upon load, the mesh dragging").
2. **Resolutions without consequence.** Each evening ends with a plan, and the next day never mentions it. The plan is the hook that pulls the reader into the next morning; it must be taken up ("As I resolved last night…") or visibly abandoned.
3. **Every morning is the same morning.** "Woke in the morning. The light was humming as usual…" twice running. The morning should pick up where the night left the writer: where the buoy lies, how the barrel stands.
4. **What was learnt each day is invisible.** Discoveries get their pages, but the day never gathers them: a reader cannot say what the writer understood on day two that they did not on day one.
5. **Errors that break the spell**: "One a star pursued another"; "I shall call such a thing a shiner (so I shall call a woken speck…)"; "All of it lay within a day's reach" after looking at a single thing.
6. **The survey is a ticker.** "Survey: more of the shops about the light open." after almost every turn.

### As illustration
7. **Repeated pictures again**, through a back door: when a page has nothing new to draw, the oldest drawing is drawn again (two heat pictures on one page; a darkened pool twice; the net and the lake on every dive). A page with nothing new to draw should have no drawing.
8. **Six skies on the first day.** One sky a day is a sketchbook; six is a slideshow.
9. **No specimen plate.** The things collected are never drawn together for comparison, though comparison is the point of a naturalist's plate: the gem beside the ember beside the breather, each labelled.

### Changes made
- **Remarks as prose** (`jRemarks`): an account paragraph (sailing, work, gathering in a day's measure — `wday`, people and letters, weather), a paragraph of **what was learnt today** (`dn.<discovery>`: the day's discoveries in the writer's own words), and a closing paragraph with **the day's temper** (`mood.*`, from how it went), what remains unanswered, and the plan.
- **Plans are followed up** the next day (`pf.<plan>`, triggered by water, an inward crossing, a dive, the weather).
- **Mornings pick up the night**: where the buoy lay moored.
- Fixed the article, naming and singular errors; the survey reports the shops once a day.
- **Drawings only when new**: no fallback to an old one; the sky, the net, the lake and the chart once a day each.
- **A specimen plate** in the remarks the first day a kind is gathered: each kind drawn side by side and labelled with its name.

## Round 3

### As a story
1. **No developing understanding across days.** Each day is now shaped, but the book has no spine: the writer learns things one by one and never pulls them together into an idea of the place that changes as evidence comes in. A naturalist's journal is driven by its theory — first crude, then revised, finally confident.
2. **The day's measure in the wrong unit.** "In all I gathered a heavy day's gathering" (a band written for one haul, then one for a day that repeats itself).
3. **The gardener's day vanishes in the remarks**: rubbish netted and seeds planted happen in the text but never in the reckoning.
4. **"Learnt today" can run to thirty items** on the first day: a catalogue, not a sentence.

### As illustration
5. **The chart is too small and too crowded** for what it carries: a postage stamp in the corner of a page, its hour labels piled on one another where the buoy went back and forth, the scale bar printed across a label. A chart wants the width of the page, the surrounding pools drawn faintly for orientation, and labels only where something happened.

### Changes made
- **The writer's working theory** (`theory.*`, in the remarks): restated at the end of the first day that knowledge supports it, each one superseding the last — the paint as fuel; the daily circle through the light; weight as the place's danger; the shopkeepers and letter-writers as people who have lived by the arrangement before.
- **What was learnt is grouped by kind** (`dng.*`: the whole round of a speck's life; the work of a few of the colours; the lie of the water…), at most six phrases.
- Day totals in their own measure (`wday`); rubbish netted and seeds planted in the reckoning (`rem.garden`).
- **Charts and plates drawn the width of the page** (shallow, 2.2 to 1), the pools round about drawn faintly, hour labels only at stations where something happened and only once per place, alternating above and below; the scale only on the barrel and a parcel.

## Round 4 — the dive told, the writer grows, set pieces

### Changes made
- **The surface logs the dive as it went** (`surfaceTL`: what the hand did and what happened, in ten-second spells), carried to the map with the cleared sheet and into the Journal.
- **The dive as a story** (`jDive`): the first dive in three spells (beginning, middle, end), the next two in two, then one line. Each spell gives the hand's work (`act.*`) and what came of it. A few events are named (`evs.*`); past sixty the sheet's state is summed up instead (`busy`). Rare events are always called out.
- **The writer grows** in three stages (`<id>@2` from day 2, `<id>@3` from day 5, picked by `jWord`): shorter, surer, more at home. Each evening has a line about themself (`self`).
- **Set pieces** (wide plates): the first sight of the place (`vista`, with the map), a star collapsing (`collapse`, with the first darkness), the buoy in section (`cutaway`, with the cabin), the shops round the light (`promenade`) and the ducks met (`ducks`), in the remarks.
- **Labels are legible**: a paper-coloured halo, nudged apart when they collide, never under 12px.

## Round 5–6 — extra-critical pass (writing, illustration, legibility)

### Marked illegible or broken (all fixed)
1. **Labels on top of one another**: on the collapse plate, "the colour, drawn in" and "its orange rim" were printed over each other. Moved apart.
2. **A label run over by its own leader**: on the cabin section, "the desk and its map" was pushed off the edge and back across its leader line. Moved.
3. **The game's toolbar and hint line showing through the bottom of the book** ("click to shine · right-click…" under Back/Next). The dock and HUD are now hidden while the Journal is open.
4. **The record at the foot of a two-page spread cut off**, so the "Worked…" line was missing and only the last line showed. That band now grows to fit.
5. **Captions, the record and the N.B. notes too faint or small**: captions went from .6em at 78% opacity to .68em in ink at 85%; the record went from 14px at 42% to 15px at 58% (still faint, as intended, but readable); N.B. notes went from .68em to .78em.
6. **Blank card pages**: a card page that faces the day it was witnessed rendered empty whenever the game had not marked the rule as learnt. It now always shows.
7. **Whole days missing**: a day with nothing new to discover (days 5 and 6 of a long holiday) was left out of the book entirely. Every day with a log is now written up.
8. **Half-empty two-page spreads**: a page that overflowed into two columns filled the left one and left the right blank. The columns now balance, and wide plates and headings span both.

### Writing
- **Grammar**: "there was dozens of specks" (ph.1 now "the sheet showed…"); "a tear again and again", "five held perfectly still twice" and "a long pursuit once" (counted events now use their plural form, `{2} tears`, `{2} long pursuits`, and "once" is never said).
- **Mechanics words**: "double-tapping" (now "a sharp double stroke of the nib"); shop signs in capitals read as shouting ("I called at CORNER STORE"; names are now written in title case, as in a sentence).
- **Doubling**: "laid edge to edge, pools, each glowing: the glowing paint" (the vista note), "in toward the light… so near the light", "round the light against the sun to close in to the light" (the directions no longer name the light), "map on the desk… on the map" (the cabin note).
- **Repetition**: "The usual:" opened every routine dive (now one of four openings); "The heat took extra water again; at this rate the barrel will not last" five times in one day (it now shortens, and is sometimes left unsaid); "a long session" with "I was below for" (durations now read both ways).
- **Contradiction**: the net described as "gathering everything up", followed at once by "everything was gathered up of its own accord" (now "whatever was still lying on it then came up of its own accord").
- **Numbers in a drawing**: the net sketch was labelled "304 gems / 702 embers". Labels are now words only; counts stay in the record.
- **Fragments**: "Within a day's reach." standing alone (now "That too lay within a day's reach.").

### Illustration
- **The shops plate was a diagram** (an oval and three tiny huts). It is now a quay round the light: storefronts with striped awnings, doors and lit windows, pools of paint on the water between, and each sign lettered outward from its shop.
- **The cabin section was cramped**, with labels crowding the dome. They have been redistributed.

### Still to watch
- The live card art (the scene canvases) is blank in the headless pipeline. That is a harness limit, not a game fault.
- Long look lists still name "the light" several times in a sentence when several far pools are described together.
- The card-from-the-falling-in sketch: its label still touches the card's edge.

## Round 7–9 — half-seen things, the cards in the journal's voice, repetition

### Changes made
- **What was nearly caught.** A capture that is cancelled (`evLostEnd`) is now recorded for the Journal (`evMissLog`, in `surfaceTL.m`): what it was, why it was lost (`gone` into something else, `cover`ed, or it stopped: `hold`), what the hand was doing, whether the pen was on it, and how crowded the sheet was. `jGlimpse` writes it up after the dive. It says what the thing seemed to be (`gl.<event>`), with nothing named or explained, then when it came (`gl.when`), how it was lost (`gl.why.*`; with the pen on it, the writer suspects their own hand), and a resolve to find it again (`gl.seek`). A second miss of the same thing is one short line. The evening lists what is still only half seen (`rem.gl`, `gn.<event>`). When the thing is finally caught, its note ends by saying this is what was half seen, and when (`gl.got`, `gl.ago`). The dive story leaves out what was only half seen, so it is never told as understood before the glimpse note.
- **The cards speak in the journal's voice** (`witnessed` in `events.csv`): first person, and about understanding, not the moment. The facing note already describes what was seen, so the card says how it comes about and what it does, so far as the event goes. A first draft repeated the note almost word for word on the facing page (on average about half of the card's words were already in the note). It was rewritten to add the cause and the rule instead, and claims the writer could not know were taken out.
- **The surface's dive timeline was missing from the game** (only the Journal's side had been committed): `dlog` and its hooks (wake, sweep, double stroke, tending, net, every event) are restored and sent up with the cleared sheet.

### Repetition (counted across the four simulated holidays)
- "Clearing it topped up the barrel" (26 times), "Barrel low… Should make for the light…" (16), "That too lay within a day's reach" (11), "Slept through the falling-in" (11), "Cleared the pool so near the light that its hum carried through the hull…" (11), "Over the side again, {far}, to work the sheet" (10), "Went in to look over the shelves" (10), "so near the light that its hum carried through the hull" (48), the hand's actions (15 each in one book). Each now has more wordings, sheds detail on repeats (the distance is said once, on the crossing, not again on the dive and the clear), or falls silent some of the time (`-` among its wordings). The most repeated sentence in a book is now at most six times over six days.
- Look lists give the distance in full only for the first thing ("well out from the light"), then briefly ("well out", `far.s`).

### Fixed in passing
- The clear line came before the dive's own story ("Done there; pale from above." then "A long while below…"). Now the story comes first, then the clear, then the haul.
- "It came while I was the slow work of waking them singly"; "there were a great swarm of things"; "with few things about about"; "Slept through it again" with nothing for "it" to refer to; "Moved outward. Position: … Paint: …" (log-speak); the same "great general commotion" twice in one dive.
- **The chart's marks for a place visited again and again were piled on one another** into an illegible knot (seen on a day spent near the light). Each place is now one station, its marks in a row beneath it, each way between two places drawn once, and a small day's chart is drawn larger.
- Shop labels on the plate use the sign's short name (before a colon), and the card sketch's label sits clear of the card.

## Gameplay loop — what the holidays show

**What happens.** Each day is the same five crossings between dawn and midnight. At each pool: dive, wake specks, let them grow into stars and burst into gems, combine what falls out, net it, surface. The pool turns pale and the barrel fills. Then a shop or two, the paint creeps outward, and at midnight everything falls back into the light and a card comes out.

**How it evolves.** Almost all the *learning* is front-loaded. In the simulations the writer found 13–21 new things on day 1, 2–11 on day 2, and one to four a day after that. Days 5 and 6 of the six-day holiday found 3 and 1. The world does change: shops open, the paint spreads, weather arrives, cleared pools merge. But the *player's* verbs stay the same: wake, tend, net. The Journal shows it plainly: from day 3 on, its dive stories have to be summed up ("The usual round of…") because there is nothing new to say about them.

**Is it interesting?** The first day is rich and the sheet itself is a fine toy. The arc after it is thin for four reasons:
1. **Water is the only pressure, and it pulls everyone inward.** Every holiday ended up living close to the light, because the barrel refills there and in cleared water. Going far is punished (dry barrel, drifting back on the tide) and not clearly rewarded, so the map's outer pools, the fog and the edge of sight are rarely visited. *Suggestion:* give the far pools something only they have: rarer colours, the relics' raw material, the bottles' senders, a shop that only trades out there. Distance then becomes a choice rather than a mistake.
2. **Gems and embers pile up without changing anything.** The haul grows ("more than the chest has ever held") but the Journal never has a reason to say what it was *for*. *Suggestion:* let the hoard visibly change the cabin, the buoy or the light, or let one large spend (a new kind of net, a lamp that reaches the far pools) be the week's goal.
3. **Darkness and tears are failures with no story after them.** A sheet taken by darkness simply "gives nothing up". *Suggestion:* let a darkened pool be a place to return to: something grows there (the gardener's plant already does), or a later dive can win it back, so the danger has a second act.
4. **Late days have no new questions.** The open questions the writer carries (who keeps the shops, who writes the letters, what lies beneath the light) never get answered, so they read as the same list every evening. *Suggestion:* stage the answers. Letters that build to a meeting, a shopkeeper finally glimpsed, the descent at the centre as the week's climax. The half-seen events added this round help here, since they give a day its own unfinished business, but they are spent once the event is caught.

**Signs of a good loop already there:** the half-seen things, the weather days (the storm holiday found 8 to 14 things a day for three days, because storms force new situations), and the gardener's planting, which makes cleared and darkened water matter afterwards. Those are the threads worth pulling.

## Round 10 — playing it for real: the shops, the circles, the plant

### How it was played
- **A real dive** (`tools/playtest_dive.js`): the actual sheet, played by a bot at 8× speed, waking specks one at a time, then going after the remaining sleeping ones.
- **A real map** (`tools/playtest_holiday.js`): real moves, water, shop prices, rings, the plant and midnight, over 4–7 days. Each dive is resolved at a chosen yield: 20 gems for a full pool (what the bot managed) or 300–400 (a skilled player, about 15–20 times that).
- **Each item's outcome forced** (`tools/playtest_items.js`): plant, feed and bloom; a constellation; crossing gear.

### What happened
- **Yields are tiny at first.** The bot's first dive ran two minutes at 8× and brought up 22 gems and 140 embers, with the nib holding one thing alight at a time. Pool values on a map run from about 1.0 near the light to 0.16 at the edge, so a day near the light gives about 50 gems at that skill. The second dive went to darkness with nothing kept. Lost captures were common (eight half-seen effects in one dive), which is good for the Journal.
- **The first circle closes by itself.** Clearing the six pools about the light, which is where the water is, collapsed ring 1 in light on day 1 in every run. Closing it in darkness the next day also worked. Neither left a lasting change on the map (the next day is a new spill), and the reward is only the count.
- **Things you can buy early:** Bottle of water (49), Nib shine 1→5 (100), Wake-up call (150), Magnetic by the lot (100), Spindle (199), Weave (599). All were reachable on day 1 at a skilled yield. At the bot's yield even water was a day's work.
- **The chest is a dead end.** Gems and the exotic relics share one chest of 999 until compartments are bought (embers are not counted against it), and a bright compartment that holds more (99,999) costs 20,000, which can never be held. The skilled runs stalled at exactly 999 gems with 10,000–22,000 embers and nothing to spend them on. Unreachable as a result: **Recycling plant seed (2,500)**, Alarm clock (5,000), Trolling net (10,000), Drone (40,000), every compartment of 2,000 or more and most of the hull.
- **Bright Ideas never stood within reach.** The pop-up shops (Bright Ideas, Dim's, the exotic shops, Custom Hulls) open on a clear that gave enough, but they go with the spill at midnight. Main street holds only the Corner Store, the Clock smith, XACT and INFINITE LINE. A player who has not happened to clear the right pool never sees the seed for sale.
- **The plant works, and pays hugely.** A seed on a darkened pool beside the buoy, fed five scraps of paper, bloomed at midnight and was picked: **+500,000 embers** (merged pool, tier 2). That is the biggest payout the game has, behind the item that cannot be bought.
- **Constellations work.** Three cleared pools and three weaves made one, and it paid five prisms the next time of day.
- **Clearing every pool beside you traps you.** With all six neighbours cleared, there are no moves unless you wear crossing gear (shoes, 500 beaters). The exotics that gear costs were never gathered in the bot's play.

### What it means for the loop
The shops are the answer to every difficulty the days throw up: thirst (water, the ice-box, the barrel), the tide (anchor), the dark water (bow tie, seed), slowness below (nib shine, nets), being hemmed in (shoes, waders). Without them nothing seems worth doing, because the gathering has no use. But the path to them is broken in two places:
1. **The 999 chest.** Either a compartment of moderate size (say 9,999 for about 900 gems) should be within reach, or prices above 999 should be payable from embers or the exotics.
2. **The pop-up shops vanish at midnight.** Bright Ideas (seeds, nets, compartments) should keep a place on main street once found, or be promised ("Coming soon") as XACT-style regulars, so that what the player saw on the shelves can be worked toward.

With those two fixed the week has a spine: water, then the nib, then a compartment, then a seed, then the first flower (a fortune in embers), then the gear to cross cleared and darkened water and reach the outer circles. Each step is a goal the Journal can name the evening before.

### What the Journal does with it now
- **On the shelves.** Opening a shop notes what catches the eye and is still beyond the purse, with no numbers: "On the shelves: “Recycling plant seed”, some days' gathering away." A margin note says what it would answer (`shop.want`, `want.far`, `why.<item>`).
- **What a purchase is for**, the first time it is bought ("An anchor for the hull: with it down, the tide cannot carry me off while I rest.").
- **What the shops are for** (`rem.shopsense`): the evening the writer first buys or wants something, they see that each thing answers a difficulty already met, and that this is what the gathering is for.
- **An aim** (`aim.ring`): with most of the first circle cleared, the writer wants to see what finishing it does. A circle falling in is now logged (`jot('ring')`) and told (`ring.bright`, `ring.dark`, `ring.rift`, `ring.full`).
- **Purchases carry their price** (`jot('buy',{p,cur})`). The day's end carries the purse (`jot('end'|'sleep',{purse})`).

## Round 11 — the end of the day

- **The evening reckoning** (it was "remarks"). After the account, what was learnt and the writer's temper, every thing still only half seen (from any day, until it is caught), then the **ledger**: what was brought up today, what was paid out (each purchase and its price in the writer's own name for the currency), and what is in hand at nightfall. It is ruled with dotted leaders, in the hand and at full size.
- **Leafing through at night.** When midnight passes, the Journal opens by itself before sleep (`openGuide(true)` → `jNightly`). It turns through every page of the days not yet read, each held until its notes are written in, which is quicker than reading by hand (`jnAutoPageMs`, `jnAutoDwellMs`), and stops at the first page of the evening reckoning. Any touch stops it. Closing the book, you sleep, and then the day's cards are dealt (`nightSleep`, `nightSing`). It can be switched off with `jnNightly`.
- **Fixed on review:**
  - The specimen plate's labels were nudged up onto the drawings; they now sit in two rows.
  - "Went down the hatch to a little six-sided cabin down the hatch."
  - "Also “Recycling plant seed”" when it was the first thing noticed on that visit.
  - "and very nearly within my means" (a stray "and").
  - The aim line repeated every evening; it is now said at most twice.

## Round 12 — tears, the farthest circle, the retuned chest

### A caveat on the earlier play tests
Those runs decided each dive's outcome on the map (bright, sometimes dark) and never went through the sheet itself, so they never tore. In real play a dive tears almost every time, which is the base game's behaviour. The tear runs below make the tear a deliberate choice instead (`tools/playtest_tears.js`).

### The tear strategy
A tear scours every open pool around it bright at a stroke, but the torn pool is lost. So to close a circle, tear the pools just *outside* it, or *inside* it if the inner circle is not the aim, and dive the circle's own pools in light. A pool beside the first circle, torn, brightens three of the second circle's. The runs aimed at circle 1, 2 and 3 with this rule:
- **Circle 1** closed in light every day, in every run, with or without tears. Six dives round the light, where the water is, do it.
- **Circle 2 never closed** in three days of trying (9 tears, up to 20 pools pale in a day). The reasons:
  1. **About seven crossings a day.** Circle 2 has 12 pools. Tearing alternate pools of circle 1 covers nine of them (a pool brightened by a tear cannot itself be torn), and the last three must be dived. With the crossings between, that is the whole day, if nothing goes wrong.
  2. **Hemmed in.** After a tear you surface past its bright fringe, and without crossing gear (diamond-soled shoes, 500 beaters) cleared pools cannot be crossed, so the buoy gets boxed out of the circle it is working.
  3. **One dark or torn pool in the circle spoils it** for the day.
  4. **Midnight takes everything.** A new spill every morning, so a circle cannot be built over two days.
  5. **A tear you make wrecks your mounts** (the spotlight went overboard).
- **The farthest the buoy reached was circle 5.** The largest circle *closed* was circle 1.

### Shop items bought (per run, 3–5 days)
- **At a skilled yield:** 5 items: a wake-up call, magnetic by the lot, nib shine 1→5, a weave and the bright compartment (after the retune).
- **At the bot's yield:** 1 item (nib shine). Nothing else was ever affordable.
- **Never in reach in any run:** Bright Ideas, and with it the seed, the nets and the crossing gear's exotic price. Its pop-ups go at midnight.

### Economy retune
- **The chest's first steps are on main street, at XACT change.** A Bright compartment of 9,999 costs 900, then 99,999 costs 9,000. Magnetic, Neutron and Pulsing compartments (999 each) cost 900.
- **Bright Ideas keeps the top tier:** the Bright compartment of 9,999,999 now costs 90,000, holdable in 99,999 (it was 2,000,000, more than could ever be held).
- **The exotic compartments of 9,999 cost 9,000** (they were 50,000).
- **Checked on the real map:** buying the compartment raises the Bright cap from 999 to 9,999, and gems past 999 are then kept.

### What the circle game needs (suggestions)
Circle 1 is a daily chore and circle 2 is out of reach, so the circles never become the week's arc. Any one of these would change that:
1. **Keep cleared pools across midnight** (or some of them, or a fraction of their brightness), so a circle can be built over days.
2. **Let a ring of tears and bright pools count as bright**, so tearing is a tool, not a risk.
3. **Make crossing gear cheap or common early** (or let a tear's bright fringe be crossable), since boxing yourself in is the commonest dead end.
4. **Put the seed and the nets on main street at low rank** once Bright Ideas has been seen once.

### Journal, this round
- **Tears as a tool** (`rem.tearsense`): the first evening the writer has torn a sheet while working on a circle, they reason that a tear outside the circle clears its neighbours at a stroke, and that one inside spoils it.
- **Fixed:**
  - A tear was told twice ("Another tear…" then "Once, the sheet split…").
  - A `-` (say nothing) leaked onto the page as a bare dash when the singular form was the silent one.
  - Shop names in capitals as part of their style ("XACT", "The PULSE", "Premium NEUTRINOS") are kept; all-capital signs still read in title case.
  - Understood things are set down in full once, then briefly. This was the biggest remaining source of repetition: one book went from many repeats to 87% distinct sentences.
  - The day's chart lists only the marks it has, and its "worked below" crosses are larger.
  - More wordings for heat, tide, thirst, plans, the morning's paint and going farther out.

## Round 13 — the goal: close the second circle

### The plan (`tools/playtest_circle2.js`)
Everything happens within one day, because midnight takes the map:
1. **Tear the first circle's pools.** Each tear scours the three second-circle pools beside it, and two of its own neighbours, at once.
2. **Dive the second circle's remaining pools in light.**
3. **Use strings for moves that take no time**, including flying over the pale water that otherwise hems you in.
4. **Get more of the day:** a Wake-up call for a Dawn start, and the Clock smith to turn the clock back an hour when the circle is short.
5. **A Spindle unwinds a pale first-circle pool**, so that it too can be torn.
6. **Rudder or Motor** to keep the helm through a tear. Without them a tear throws you outward.

### Economy changes for it
- **Strings:** 1 a hex, not 5 (`mapStringCost`), at 99 each (was 299). Room for 50 sold at XACT for 500.
- **Spindles:** 3 to unwind, not 9 (`mapSpindleCost`), at 99 each (was 199). Room for 50 sold at XACT for 500.
- **Clock smith:** a time of day costs 300 base (was 2,000), so one hour back is 600.
- **Moved to XACT:**
  - Water cooler, six drinks: 1,200 gems.
  - Rudder: 500 gems.
  - Motor: 1,500 gems, which also holds through midnight.

### What happened
- **Before the changes (and before strings counted as a way out):**
  - Every day ended **one pool short**, with no strings left and the clock smith closed by the time the buoy got back to main street.
  - One run ended in **game over: "no viable moves"**. Tearing the first circle brightens everything round the buoy, and with no moves left the map ends, even with strings in hand. **Fixed:** a string that can still take you out now counts as a way out (`stringEscape`).
  - A **cold day put ice** on three of the second circle's pools, so it could not close that day.
- **After the changes:**
  - **The second circle closed at the bot's own yield (20 gems a pool), on day 1 by morning and again on day 2.** At a moderate yield (60) it closed on day 3.
  - In real play a dive pays strings (the bot's first dive brought up ten), so the run credited two per dive to be safe.
- **Then both runs ended in game over: "turn reduced to zero".** Every three cleared pools that touch merge, and each merge pulls the spill in by one circle (`detectMerges`). Clearing two circles round the light makes many merges, the spill shrinks to nothing, and the map ends the morning after the triumph. **This needs a decision:** treat a spill drawn in to nothing as a win and a new map, as clearing everything is, rather than a game over; or stop merges pulling in past the circle the buoy is on.

### Journal, this round
- **What is common goes without saying.**
  - After eight times, a routine happening (a crossing, a dive, the barrel filling, the morning's heat) is no longer noted at all (`jnCommonN`); its tally still goes to the record at the foot of the page.
  - Below, a kind seen in dive after dive (specks waking, stars forming, bursts) drops out of the story after four dives (`jnCommonDives`); rare things are always named.
  - Some things are always kept: purchases, shops, letters, ducks, tears, darkness, weather and wrecks.
- **The circles by number.** "The second circle of pale pools about the light closed, and fell in."
- **New evening lines:**
  - The second circle as the week's aim, while only the first has been closed (`aim.ring2`).
  - When a new circle is won, what it took and what is next (`ring.won`).
- **The tear reasoning corrected:** beside the circle, inside or out, never on it.
- **Sleeping straight after the falling-in** is now told as the night's sleep ("To the hammock after the falling-in"), not as a day given up.
- **The same words twice running** (two identical hauls after back-to-back dives) are said once, with both tallies kept.
- **Silent alternatives** for the "out of reach before dark" lines.

## Round 14 — merges no longer pull in; the third circle

### Changes
- **Merges are a shape, not a shrinking.** Three cleared pools that touch still run together, and three dark ones still become one great one with three times the pull. But merges no longer pull the spill in a circle, so clearing round the light can no longer end the map. The old `retractToTurn` and the "turn reduced to zero" game over are gone, and the card, guide and strings are reworded.
- **Strings stop at capacity.** They come from dives: a pursuit held long enough, a point circling a still one under ORBIT, or a Lens globe's laps. Without the XACT room upgrade they stop at 10. The runs credit two per bright clear, capped by the chest as the game caps them.
- **Every recorded run is a new game** (local save cleared, fresh name) and keeps a day-by-day timeline (`tools/playtest_circle.js`; the arguments are yield, days, file, circle and clock-smith turns a day).
- **Journal:**
  - The outermost circle closing is told as such: "The third circle, the outermost, closed all the way round, and the whole spread fell into the light with it." The line was "Every pool was cleared", which was not true.
  - "Draws in" is gone from the merge notes.

### The plan for circle 3
1. **Keep the inner circles open.** Tear one pool of every circle inside the one before the target (for circle 3, one pool of circle 1). Otherwise a circle that closes falls in and shifts every circle out of place.
2. **Tear the pools of circle 2 beside circle 3.** A corner of circle 2 scours three of circle 3's pools; an edge scours two. The tears also keep circle 2 itself from ever closing.
3. **Dive circle 3's remaining pools in light.**
4. **String between them.** Dives, tears and strings take no time at all.
5. **Unwind a pale circle-2 pool with a spindle**, so that it can be torn as well.
6. **When hemmed in, string out** to the open pool nearest the work.

### Timelines (new game each run, seven days)

**Circle 3 at a moderate yield (60 gems a pool)**

| Day | Tears | Clears | Strings | Bought | Result |
|---|---|---|---|---|---|
| 1 | 7 | 7 | 7 | wake-up call, string | **closed by Morning** |
| 2 | 7 | 6 | 5 | string | **closed by Morning** |
| 3 | 5 | 7 | 6 | — | 2 pools short |
| 4 | 4 | 6 | 5 | wake-up call, string | 6 short (hemmed in) |
| 5 | 5 | 7 | 6 | spindle, wake-up call | 1 short |
| 6 | 8 | 1 | 1 | rudder, wake-up call | **closed at Midnight** |
| 7 | 7 | 6 | 5 | spindle, string | **closed by Morning** |

**Circle 3 at the bot's yield (20 gems a pool)**

| Day | Result |
|---|---|
| 1 | 6 pools short |
| 2 | 1 short |
| 3 | 3 short |
| 4 | ice on circle 3, no attempt possible |
| 5 | **closed by Morning** |
| 6 | 4 short |
| 7 | **closed by Morning** |

**Circle 2 at a moderate yield, for comparison:** closed every day, often twice. Once the first one falls in, the old circle 3 is the new circle 2.

### What it shows
- **The third circle is a good week's goal.** A low-yield player gets it about day 5; a moderate one gets it on day 1 and then most days.
- **Time hardly matters.** Dives, tears and strings cost no time, so whole campaigns happen at Morning, and the Clock smith was never needed. The Wake-up call was bought out of habit. The binding resources are **strings** (capacity 10 without the XACT upgrade) and **position** (hemmed in by your own pale water). If the clock should matter, a string or a tear could cost some of the hour.
- **The purse is not the limit.** Strings, spindles and wake-up calls absorbed the gems; the purse stayed under 700. The Motor, the bright compartment and the string room were never reached at these yields. A player who dives more for gems than this plan does would reach them.
- **Closing a circle ends the day at once** ("All of one kind… and the day is over"). After a Morning success, the rest of the day is spent asleep. Consider letting the day go on, or making the early close the reward (a bonus) rather than the cost.
- **Ice and cold** can make a whole day impossible for the goal; that is fine as a hazard, but the Journal could note it as the reason.

## Round 15 — the fourth circle, three ways; collapses keep the hour; ice is local

### Game changes
- **A collapse no longer moves the clock.** Closing the outermost circle (or clearing everything) was a Win that set the clock to Midnight and began a new day. Now the Win is counted for the day (`dayCnt.wins`, shown on the day report as "won ×n"), a new spill bursts out under fireworks, and the day goes on at the same hour. The Full Circle and Full Collapse cards say so. A circle closing inside the spill never ended the day; its card wrongly said it did, and now reads correctly.
- **Ice matters only to what is next to it.** It still stops the buoy moving onto it, but:
  - A tear beside ice shatters it, and it goes pale with the tear's fringe.
  - A pool cleared in light beside ice loosens it back to open water.
  - So ice no longer has to spoil a circle for the day.
  - The Journal notes both (`jot('melt',{n,by})`, `melt.tear` and `melt.clear`, always kept, never treated as common).

### The plan, and what happened (`tools/playtest_circle.js`; new game each run, saved daily)
**Common to all three:** circle 4 is not there in the morning. The spill grows by one circle each time of day, and day 1 starts with three. So the plan begins by **waiting for the spill**: crossing inside it, touching nothing that would hold it back, until all 24 pools of circle 4 exist. That took until Noon on most days, and until Night on some.

**Circle 4 in light** (tear circle 3 beside it, dive circle 4, strings between, spindles to unwind; one tear in circles 1 and 2 keeps them from closing first):

| Day | Result |
|---|---|
| 1 | 2 pools short at Noon, hemmed in with no straight string out |
| 2 | 15 short |
| 3 | 14 short |
| 4 | 21 short |

**Not closed in 4 days.** 72 tears and dives went into it. Circle 3 has 18 pools to tear from and circle 4 has 24, so the corners of circle 4 each need their own dive, and the buoy ends up boxed among its own pale water far out, where a straight string is rarely available.

**Circle 4 dark** (dive every pool of it dark, strings between): **closed on day 2 at Noon**, all 24 pools in a single hour by string. It came within 16 of closing on day 1, at Night. Dark clears don't pale their neighbours, so nothing gets in the way. They pay no gems, but strings and spindles still come from the dives.

**Circle 4 all tears** (tear every pool of it): **not closed in 4 days**; the best was 9 short, on day 3. Each tear pales its two neighbours on the same circle, and a pale pool cannot be torn until a spindle unwinds it (3 spindles each). Spindles arrive at about one every three dives, and tears earn nothing to buy them with, so about two-thirds of the circle is always waiting to be unwound.

### What it shows
- **Dark is now the easy way out to the far circles,** bright is the hard way, and tears are nearly impossible.
- **Possible tunings, if you want the three ways closer:**
  - A tear could leave pools on its own circle open (pale only inward and outward), so that a circle of tears is a real undertaking but not a spindle grind.
  - Bright circles beyond the third could get help reaching their corners, for example a string that may bend once.
  - A dark circle could cost something, since it is currently free.
- **The spill's growth sets the pace for circles 4 and beyond.** Half the day is spent waiting for the circle to exist. A Clock smith time *forward* (rather than back) would be the tool for that; it exists, but the plan never had the gems for it on a dark or tear run.

## Round 16 — crossing gear, farming before a tear, a bigger purse

### Was there a tool for the bright plan?
Yes. **Diamond-soled shoes** let you cross pale (bright) pools to the open pool beyond (`crossOK`); the bow tie crosses dark ones and the waders cross tears. But the shoes were nearly out of reach:
- They were sold only at **THE PULSE**, a pop-up that opens only on a clear that yields at least 5 Pulsing, and that goes at midnight.
- They cost **500 Pulsing**, which means a Pulsing compartment (900) plus 5,000 gems through XACT.
- They required an **Armoire**, which only *drifts by on the lake*: after THE PULSE has been seen, at random, and it must be caught within about two pools.

**Changes:** an **Armoire** (500 gems) and **Diamond-soled shoes** (1,500 gems) are now sold at XACT change on main street. The Armoire still drifts by too. The bow tie and the waders stay at THE PULSE.

### Tears: farm first
A tearing dive keeps what was netted before the sheet gave way. The runs now net about 70% of a full dive's take before tearing (`FARM`). As you noted, farming too far leaves no mass to tear. Tears now pay for themselves, so spindles and string room can be bought.

### Results (new game each run, moderate yield, 7 days)
- **Circle 4 in light:** **closed 9 times over days 2–6.** It closed twice a day on days 2, 3, 4 and 6, and once on day 5; day 5's second attempt ended 4 pools short, hemmed in. The kit bought was an Armoire, room for 50 strings, the bright compartment, the shoes (on day 5, and again on day 7, when the game no longer showed them as owned; whether they were lost in a wreck or the first purchase did not take is not yet confirmed) and the Clock smith's Morning twice.
  - What made the difference was saving for the kit, not the shoes. **Room for 50 strings** (bought day 2) let the buoy fly out of its own pale water.
  - The shoes were bought on day 5.
  - Day 1 had ended 5 pools short with no moves and no straight string out.
- **Circle 4 in tears (with farming):** still not closed in 7 days; it came within **2 pools on day 4** and **3 on day 5**. Spindles stayed the limit (never more than 2 in hand), because **the shops are only on main street**: a plan that works the fourth circle all day never sails back to buy them.

### Design and engagement issues found so far
1. **Strings decide everything.** Bright circles beyond the second are solved by string capacity (room for 50) more than by any choice on the water. Without strings the buoy boxes itself in. *(Noted earlier; still true.)*
2. **One method dominates.** A dark circle needs no kit, crosses nothing and is never boxed in, so it is the easy way to the far circles. ("Free" in the last round meant this: it asked nothing of the purse or the kit.)
3. **Shops only at the centre.** Working the outer circles means never restocking. The Drone (40,000) is the only remote buy. A cheap delivery, or a pop-up shop that sells strings and spindles on the outer circles, would let far plans resupply.
4. **Kit behind pop-ups and chance.** Crossing gear and the bigger compartments sat behind pop-ups that vanish at midnight and a drifting Armoire. Moving the first tier to XACT fixed reachability, but the deep kit is still luck.
5. **Free actions, scarce hours.** Dives, tears and strings take no time, so whole campaigns happen in one hour, and the clock matters only for crossings and for the spill to grow.
6. **Waiting for the spill.** Circles 4 and beyond don't exist until Noon or later, so the morning is idle for a far goal. A time-*forward* purchase would make this a choice.
7. **Apparel may be lost.** The shoes had to be bought a second time; if a wreck can take them, a loss that size (1,500 gems) with no warning reads as unfair, and the mast seat could be safe, like below deck. (To confirm.)
8. **Spending versus saving.** A player who buys the daily conveniences (wake-up call, a spindle or two) never saves enough for the next tool. Nothing in the game shows a savings goal. The Journal's "On the shelves… some days' gathering away" is the only hint, and is now a standing line on the evening reckoning: **Saving toward**, listing what was wanted on the shelves, not yet bought, and how far off it is ("Alarm clock … some days' gathering away", or "within my means now").

## Round 17: one string a day, catalogues, the drone, the wishlist

### Dark clears block like bright clears
This was already the rule. Moving onto or across a dark clear needs the bow tie, just as a bright clear needs the shoes (`getMoves` and `crossOK` treat the two alike). Dark circles were easy for a different reason: a dark clear doesn't make the pools beside it pale, so the buoy was never hemmed in by its own work. It also holds the spill back (`addRing`). Nothing passes through dark clears.

### The test: circle 4 with one string move a day
Four runs, each a new game over 7 days with moderate yield. Each run could make one string move a day (any length). Each also tried to buy Bright processing and to order from catalogues while away from the shops.

| Plan | Best day (pools of circle 4 done, of 24) | Days circle 4 closed | Bought |
|---|---|---|---|
| Bright clears | 10 (day 1) | 0 | Armoire |
| Bright clears + catalogue orders | 14 (day 3) | 0 | Armoire, room for 50 strings |
| Tears | 9 (day 1) | 0 | a spindle, a Wake-up call |
| Tears + catalogue orders | 8 (days 3 and 6) | 0 | a spindle, a Wake-up call |

- **Circle 4 never closed.** The ceiling is time, not strings or gems.
  - Circle 4 exists from Noon, which leaves four times of day before Midnight. Each move costs one.
  - From each spot the buoy reaches two or three of circle 4's pools.
  - That makes about 4 × 3 = 12, plus whatever the one string adds. The runs got 8 to 14.
  - Closing 24 pools in a day needs about 8 to 10 spots, or about five more times of day.
  - The map starts over at Midnight, so nothing carries into the next day.
- **Boxed in.** Twice in the plain bright run (days 3 and 6), the buoy was hemmed in by pale pools and ice at Noon and did nothing all day. The shoes never came: at about 200 to 450 gems a day, 1,500 was out of reach in 7 days.
- **Nothing was ordered and Bright processing was never bought.** The purse never had more than about 600 gems. Saving for the shoes came first, and the catalogue had nothing affordable left to spend on.
- **What it would take with one string a day:** Clock smith hours (at least three back-turns, which is 900 gems), or a way to move that costs no time. That points to the base-movement gap (issue 1).

### Base movement: proposals (not built)
1. **Oars** (XACT, cheap): a few strokes a day. Each stroke moves one pool next to you and costs no time. Better oars give more strokes. This is the time-free move that isn't a string.
2. **Riding the outflow:** a bright clear pushes the buoy one pool outward along the current, for free. Positioning becomes a choice made when diving.
3. **Coming up elsewhere:** surface from a dive into an open pool next to the one dived. A dive becomes a move.
4. **The Motor's second gear:** two pools per time of day in a straight line.
5. **A tow:** an order's life preserver, or a duck, can pull the buoy a pool toward the shop it came from.

### Morning wash (point 6): built in round 18 (see README)
Yesterday's collapses leave goods in the first circles as the spill clears at Twilight, Dawn and Morning:
- a bright circle leaves gem flotsam;
- a dark circle leaves spools of string;
- a torn circle leaves spindles.

They thin out as the morning goes on, so they must be gathered before Noon. That turns the idle morning (issue 6) into a gathering run, and closing a circle of one kind pays out in that kind's resource the next day.

### Built this round
- **Saving for something** (the Journal's hand-drawn box; *Saving toward* on the evening reckoning until bought).
- Collectible goods drift toward the buoy's reach.
- The Drone fetches goods out of reach.
- Driver options: strings a day (`SLIM`), catalogue orders while away, opening deliveries in reach, Bright processing.

### Issues added
9. **Circle 4 is a one-day race.** The map resets at Midnight, so a far circle must close between Noon and Midnight. Without free moves that is impossible.
10. **Income below the first tool.** One string a day means about 300 gems a day. Shoes, compartments and Bright processing are 3 to 5 days' saving each, and the catalogue is mostly unused for lack of a purse.

## Round 18: circle 5, one string a turn

The morning wash is now plain. Yesterday's collapses draw ordinary things in on ring 1 at Twilight: commodities for a bright circle, trash for a dark one, either for a torn one. They are cleared the usual ways (opened, netted, planted from). Flotsam no longer blocks a hex: moving onto it gathers it, and what can't be taken (a chest with no Key, trash your net can't scoop) is pushed to a free hex beside or onto the lake.

Three runs, each a new game over 7 days, aiming at circle 5 (30 pools). A string move was allowed at most once per time of day, as that turn's move.

| Plan | Best day (pools of circle 5 done, of 30) | Closed | Strings used | Purse at most |
|---|---|---|---|---|
| Bright clears | 18 (day 1) | 0 | 23 over 7 days | about 950 gems |
| Dark clears | 9 (day 5) | 0 | 7 | 0 |
| Tears | 0 | 0 | 0 | 0 |

**Bright: what worked**
- Tear the inner circles first (circles 1 to 3) to keep them open to pass, and for gems and strings.
- Then work circle 5 from circle 4: a tear on circle 4 opens pools of circle 5, and a dive clears one.
- Use the one string a turn to jump to the next spot on circle 4.
- Every day got 10 to 18 pools.

**Bright: limits**
- Circle 5 is only whole from Noon or after, which leaves four turns to Midnight.
- Each turn reaches about three to five pools, so the day ends with 12 to 24 left.
- Day 4: ice hemmed the buoy in at 18:00.
- The purse never paid for Clock smith hours or the shoes before the day ran out. The driver was saving.

**Dark and tears: limits**
- Walking out to circle 5 takes four moves. With no pale pools along the way, the barrel never refills, and the runs went dry or had no moves by 18:00.
- A tear or dark circle earns nothing on the way out, so there are no strings to buy.
- The tear run never reached circle 5 at all. The driver logs only that it could not move on, not which cause; water is the likely one (the bright run, beside pale pools, never went dry).

**What closing circle 5 would need**
- About eight more turns in a day.
- Or a way out that costs no time and no water: oars, or a string that isn't capped per turn.
- Or a way to start the day nearer the edge.
- The wash didn't come into play: no circle collapsed in these runs.

**Issues added**
11. **Water likely decides the outer circles of one kind** (to confirm). Dark and tear plans can't reach circle 5 because nothing on the way refills the barrel.
12. **Circle N+1 is whole only at N×3 hours.** From circle 5 on, the day is too short no matter the gear, unless time is bought.

## Round 19: water fixed, what goes unused

**Bug fixed.** A stray line comment in `shopBought` (from the music and sound revision) commented out the rest of that line. Barrel refills, bottles of water and every catalogue delivery were paid for and did nothing. Now: a refill fills the barrel at once, even ordered from afar with the Corner store's catalogue; a bottle arrives; ordered goods float out in a box.

**Circle 5 again** (7 days each, one string a turn at most). The driver now buys the chest, then the cooler. It orders a refill when the barrel is low. In the dark and tear plans it tears inner pools for gems while circle 5 forms.

| Plan | Best day (pools of circle 5, of 30) | Went dry | Refills | Purse at most |
|---|---|---|---|---|
| Bright clears | 17 | never | 0 | about 600 |
| Dark clears | 7 | never | 1 | about 300 |
| Tears | 13 | never | 0 | about 450 |

- **Water is no longer the wall.** No run went dry, and the dark and tear plans now reach and work circle 5. One refill covered the dark run's only shortfall.
- **The gap is about 13 to 23 pools a day.** Circle 5 forms around Noon. Four turns of three to five pools each is the ceiling, as before.
- **Tears hem themselves in.** On day 7 of the tear plan, its own tears left no moves by 21:00. Crossing a tear needs the Rudder or the Motor, and neither was bought.
- **Driver fault, not game:** on two days (dark day 5, tears day 6) the driver rested early when it had no move inside circle 4 while waiting for circle 5.

**What exists and goes unused: the purse cap**
- Until the bright chest (900 gems), the purse holds 999.
- Daily needs take the purse first: Wake-up calls (150), spindles and strings (99). It never reached 900, so the chest was never bought.
- Everything over 999 stayed out of reach in every run: the cooler (1,200), Shoes and Motor (1,500), Bright processing (1,000), the trash can and nets (1,000 to 3,000), seeds (2,500), the Drone (8,000) and the Alarm clock (5,000).
- So planting, netting most trash, the drone fetch, better gathering and the crossing gear have not yet been part of play. This is the gap behind "is what we have being used".

**Issues added**
13. **The chest is a hidden first goal.** Nothing says you need it before anything over 999. Daily costs keep a new player under 900.
14. **The economy runs at about 300 gems a day** with one string a turn. It takes three days of saving with no daily buys to reach the chest.

## Round 20: map control (tears join, flanking, docking), zone levels, and what is still to decide

**Built**
- **Tears join.** Line merges: side by side on any circle, or in a straight line at any distance from circle 3 out, tearing everything between. Hole merges: a closed shape of tears takes everything inside. Both are events.
- **Scissors.** Joined tears leave no bright edge of their own; with the Scissors they do.
- **Flanking** (natural, an event). A run of the other kind hemmed in a straight line turns.
- **Docked** (an event). Beside the light at Midnight, nothing goes overboard.
- **Four zone levels** (Rose Window, Lancet Triptych, Knot Cell, Lantern), in the Build library.

**Decided by the designer, not yet built**
- **Zones.** A purchased upgrade. You must be inside the zone to form it.
  - A zone is temporary, and forming one forces a dive with a resolved outcome. You may surface, but the event must be done.
  - What it clears: everything the shape encloses (you in the middle, at least three bright clears at its corners), however large.
  - It plays a zone level, where the Dark Remnant in the case is the clock.
- **Constellations.** Three to five bright clears can form the constellation shapes and earn their rewards. Each use costs, as the other challenge-making items do.
- **The rafter mount (surfboard).** On a riser or the hull, floating behind.
  - It rides out the rips you make, and carries you through any straight line of tear or hole.
  - Stronger riser mounts ride further.
  - A multi-slot option: on a more abundant feature it gives only its number, not a trait it cannot do.
- **Surviving the night.**
  - Docking at the Point is the safe way (built).
  - An anchor keeps you where you are through the collapse, paired with a second item, not on the hull, that keeps you from wrecking.

**Open questions**
1. **Anchoring through Midnight.** The map is new each day, and only circle 1 exists at Twilight. Does an anchored buoy wait out on the empty water until the spill reaches it, so it starts the day already out there? Or does it keep its circle on the new map?
2. **Anchor and motor now.** At Midnight, an anchor or motor on the hull still prevents a wreck. Should that move to the anchor plus a non-hull ride-out item?
3. **How a zone is played.** Does a zone level stand in for the hex dive, and how is the outcome resolved: cleared before the Dark Remnant goes, or it goes?

## Round 21: a hands-on playtest (interface only)

Played a new game with a player's hands only: mouse, keyboard and screenshots (`tools/play/`). No game code was called. Targets were picked by eye from the screenshot: `dots.py` finds the bright dots in it.

**What happened (about 15 minutes, all on the first surface, morning of day 1)**
1. Named the buoy and set sail. Space dived the hex beside the Point.
2. Clicked five particles: they woke ("First Light").
3. A grid of clicks, then held wipes across the surface: hundreds woke, but none shone. The readout said r=0, v=0, and life runs down only while a pigment shines.
4. Held the nib on one pigment for five seconds: it became a dim remnant. Clicking it collected it ("collected 1 dim remnant for 1 DEPTH").
5. Rounds of dabbing the brightest dots (25 a round, 20 s apart, 10 rounds): Dim rose to 5 and seven things were recorded, but the surface was still nearly full. No Point formed, no nova, no Bright.

**Usability findings**
- **Waking and shining look the same.** A wipe wakes hundreds, but they sit unlit. Only a dab shines one, and only a few can shine at once. Nothing on screen says the shining limit is reached or why a dab did nothing.
- **Right-click did not stop the shining** as the hint says. It switched the dock to the overlay set (class, m·e, motion, target, threat), and clicks then seemed to do nothing until Home was picked again.
- **The Guide opens on the Journal at "Day 1 · evening reckoning"** in the morning. *Fixed: the reckoning is written only once the day has ended.*
- **The rule pages that would teach the controls are locked behind Dim costs** (6, 9, 18 Dim), and a new player has none.
- **No speed control on the surface** in a new game.
- **Effects are tiny at this window size** (25 px rings on 1280 × 800). A shining pigment is hard to tell from a woken one.

**Limits of this test**
- **Frame rate:** headless Chromium draws the surface at about 24 frames a second at 1280 × 800 (about 50 at 800 × 500). The map with the surface inside it seemed slower still, so real time ran slow.
- **Not cleared:** I could not clear a surface by hand in the time. Nothing here measures a skilled player's pace.

## Round 22: second hands-on session (interface only)

**Checked and working**
- **Turning in:** the hammock below deck opens the Journal on the finished day. Closing it fades to black, and you wake below deck on the next day.
- **Discovery pages:** they read in the writer's voice, under the writer's titles ("Going over the side", "A touch of the nib", "Taking stock").

**Found**
- **Shine is 1 to start**, and a new shine stops the oldest. Both work as designed.
- **The opening is very slow.** A single shine on a mass-1 pigment ran out into a speck of a remnant without waking anything near it. Many dabs over 15 minutes in the first session never formed a point. It is not clear to a new player what grows a pigment into a point; the Journal says it, but only after it has been seen.
- **A reload during the night resumes the sleep in view**, not in the dark. Minor.
- **Surfacing is unclear:** the buoy icon in the dock opens Status, and rising takes Esc, then "Rise to the surface".

**Next**
- Play with the upgrades bought: Nib shine at INFINITE LINE and Bright processing, to see how a well-equipped player clears.
- Decide how a new player first sees a point form, perhaps the first surface seeded so one is near.

## Round 23: playing the colours on purpose; the writer leads

**How the surface works** (from the code, so the writer can be right about it)
- **Colours and effects:** orange THROW pushes out, lime FLING flings out in a spiral, green ORBIT sets things circling, pale blue WHIRL pulls in along a spiral, violet CATCH pulls straight in, and magenta SNARE brakes.
- **Growth:** a woken pigment grows only while it moves, swallowing the sleeping particles in its path. It slows as it gains, keeping the same momentum.
- **Collapse:** when its life runs out (life runs down only while it shines) it collapses. It becomes a point if its mass is over 202, its colours are balanced across the triad and its energy is 1 or more. Otherwise it becomes a dim remnant.

**The tactic:** shine something that sets the others moving, then put it out (right-click) so the movers coast on and gather. A pull, WHIRL or CATCH, fattens the puller itself; a push sends the others off to gather.

**In play (interface only):**
- An orange THROW pushed two pigments a long way, but it shone itself out at mass 2 before I stopped it.
- A pale blue WHIRL grew to mass 16 in eight seconds, against mass 1 to 2 for anything I had dabbed at random. Stopped while shining, it and what it had drawn in stayed alive.
- Repeating the cycle missed, because the WHIRL drifted and my clicks were aimed at where it had been. Reaching a point (over 202) takes more careful, repeated cycles than my screenshot-and-click loop could manage here.

**The writer now leads:**
- The colour events name the colour and say what it did to weight, then ask the next question. Orange: "What it pushes goes sliding off… coming to rest heavier than it set off; the orange one itself… gains nothing. Could I use one to send the others off to gather?" Pale blue: "…would it keep what it had gained?"
- Dim remnant: "It was still alight when it went out like this: it had shone itself out… Had I put it out sooner and let it be, would it have lasted?"
- Point: "…weight is the thing, and the mixing perhaps… How to make them heavier, and faster?"
- Evening questions: on a day that ended all dim, `wq.grow` ("if I let one gather longer, and put it out before it burned through, would it become a point?"). On a day with points, `wq.pt` ("What would happen if one grew heavier still?").

## Round 24: automated play, with the surface read as data

**The sense API.** `?sense=1` exposes, read only, what a player could see: `playSense()` gives every woken thing (id, place, velocity, effect, kind, mass, triad balance, energy, life left, shining, ready) and the dust grain by grain. `mapSense()` gives the map. `tools/play/bot.js` reads these but acts only by mouse: left click to wake or shine, right click to stop, a hold to mop, a click to net a remnant. Headless, it runs at about 20 to 23 fps, so the game moves at roughly a third of normal speed (timings below are wall-clock).

**What worked: riding a puller.**
- Wake a THROW or FLING where the dust is thick and mixed, to set pigments moving.
- Then shine the heaviest *moving* WHIRL, CATCH or ORBIT while it coasts. It sweeps a lane its own width plus its reach, and collapses into a point the moment it takes in enough with balance.
- Stop it before its life runs low. Unshined movers keep gathering at no cost.
- The first point formed at 88 s and 219 s in two runs (roughly 30 to 70 s at full speed).
- One 25-minute run made 34 points; another made 10.
- No dims came from the bot's own shining. A shiner is stopped below a second of life.

**Physics seen in the data.**
- Absorbing raises mass and energy together, so a pigment's life (mass ÷ energy) hardly rises as it feeds. Life is a fixed budget spent only while shining.
- Momentum is kept: a pushed pigment at full speed slows as it gains.
- Effect reach is small (25 px at most masses), so a puller standing still empties a little hole and stalls. Moving is everything.
- Total mass held to within about 1% over a run. Points die and unwind back into dust (grains went from 51 to 547), so a late surface churns rather than drains.
- The net takes about a second: the remnant is drawn in, then the net flips.

**Where it stalls: the endgame.**
- With little dust left, the surface fills with heavy, lopsided pigments (a FLING at mass 964 with balance 0.04, several at 150 to 500).
- They can never become points (balance under 0.15), and they never die unless shone.
- To clear, each must be shone out into a dim remnant. Holding the press mops one out in about 3 s, and its dim goes in the net. With Nib shine 1 that is one at a time, across 50 to 80 pigments.
- Neither long run cleared: one stopped at 126 grains and 49 pigments, the other at 190 grains and 73 pigments.
- Design question: should a lopsided heavy pigment go dim on its own, or should points take in pigments more readily late on, so the tail is shorter?

**Where extra mass comes from (traced in the code, nothing changed).**
- *The bright fusion* (`triggerMaxBrightFusion`): an exotic remnant striking a bright remnant hard enough, or a living point meeting an exotic remnant, fires a nova of both inputs' full mass *and* makes a new point of `darkMass/4`, which is 21,157 mass from nothing. The run-1 point of 21,168 was this. Its later death nova then enriched the dust heavily, which is how a WHIRL reached 15,743.
- *Every point death*: the nova lays back the point's full mass *and* a bright remnant keeps `remMassFrac` (20%), so each death adds 20%. The same holds for remnant-collision novas (a bright remnant left) and exotic remnant novas.
- *ECLIPSE point death*: a full nova *and* a dim remnant of the full mass, so the mass doubles.
- *Losses (fixed)*: ring cells skipped while laying (occupied, BALANCE, void) and discs wider than the screen used to drop mass. Now the disc counts the cells that really exist, and when the ring is laid (`settleNovaMass`) the whole nova mass is spread over the particles actually there, in proportion. If none could be laid, the nearest woken thing takes it (tools/test_nova_mass.js: 300, 60,000 and 900 land exactly). The net still removes what it takes.
- *Not to spec*: nova mass beyond what the ring can hold is spread over every new particle (each over 1 mass, sizes varied by `novaScaleMix`). It is not given evenly to the pigments left in the blast. At pitch ~22 px and radius 5√mass, the ring holds ~0.15 × mass cells, so every nova has an excess (~6.6 mass per particle).
- *Scale*: Dark Remnant 84,630; active remnant from a death 42,315; Rift 250,000. A day-1 surface is ~5,870, so gathering everything cannot reach a dark remnant or a rift unless mass is created.

**Gather run (`GATHER=1`): cleared by a Dark Remnant.** The bot played the same pigment-riding tactic but left every remnant lying (no net, nothing shone out). Remnants collided into exotic remnants, exotics met points, and bright fusion cascaded.
- 21 fusions, each making a 21,157-mass point.
- Surface mass went from 5,880 to 46,500 by 90 s, 245,600 by 660 s and 272,600 at its peak.
- 61 points and 250 dim remnants.
- A Dark Remnant at 744 s, and the surface **cleared at 822 s** (about 4½ minutes at 60 fps).
- The herding push (a THROW grain woken behind a remnant, away from the point) was used only once. The cascade ran itself once remnants were allowed to stay on the surface. So on this surface, leaving remnants alone is what leads to a clear, and netting them prevents it.

## What remains (for the next pass)
- ~~**The dive itself is still a count.**~~ (done in round 4) The sheets are where most of the play happens, but the surface only reports how many of each thing happened, not their order or the player's hand in them; the most vivid writing (a chain of collisions, a rescue from darkness) needs the surface to log its moments.
- **Character.** The writer's holiday, the office left behind, are mentioned on the first page and in an occasional mood line; a longer run (a week) would want the person to change too — more at ease, more possessive of the place, homesick or not.
- **Specimen plates for the ducks and the shops** (a chart of the shops round the light, with their hours as observed), as the book's equivalent of a naturalist's plates of fauna and settlements.
- **Gurney-like vignettes**: the drawings are pen and wash line work; a painted full-width plate for the first sight of the light, or of the first darkness, would give the book its set pieces.
