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

## What remains (for the next pass)
- ~~**The dive itself is still a count.**~~ (done in round 4) The sheets are where most of the play happens, but the surface only reports how many of each thing happened, not their order or the player's hand in them; the most vivid writing (a chain of collisions, a rescue from darkness) needs the surface to log its moments.
- **Character.** The writer's holiday, the office left behind, are mentioned on the first page and in an occasional mood line; a longer run (a week) would want the person to change too — more at ease, more possessive of the place, homesick or not.
- **Specimen plates for the ducks and the shops** (a chart of the shops round the light, with their hours as observed), as the book's equivalent of a naturalist's plates of fauna and settlements.
- **Gurney-like vignettes**: the drawings are pen and wash line work; a painted full-width plate for the first sight of the light, or of the first darkness, would give the book its set pieces.
