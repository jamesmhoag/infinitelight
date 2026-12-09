# Content

The game's lists, prices, tuned values and text live in these CSV files. Edit them in a spreadsheet or a text editor, save, and reload the game. Every page reads them as it loads, so no code change and no version bump is needed.

## How the files work

- **Commas, quotes and line breaks.** Keep the header row. A cell with a comma, a quote or a line break is wrapped in `"…"`, and a quote inside it is doubled (`""`). Spreadsheets do this for you.
- **`{…}` in text.** Braces are values filled in as the text shows:
  - **`{name}` in `strings.csv`:** the row's last column, `values`, lists each name it uses, one per line: `name = $0 — what it is`. `$0`, `$1`… are the values the code passes in, in order. You can rename a name (in both the text and the `values` line), move it around the sentence, change its description, or replace `$0` with another expression, for example `T.duckChance*100`.
  - **Shared values:** the `value.<name>` rows at the end of `strings.csv` are values any text can use, in any file (events and Guide entries too). Each one's `text` is the expression and its `values` cell says what it is. Edit the expression to change what every `{name}` using it shows.
  - **`{0}`, `{1}`…** are values the code passes in, in order. They're still used in `fortunes.csv`, where `{0}` is the duck.
  - **Anything else in braces** is worked out from the game's state, for example `{Math.round(T.duckChance*100)}`.
- **Empty cells.** An empty cell means "none" or "not set".
- **Ids.** Ids (`id`, `key`) are how the code finds a row, so don't rename them. New rows of a kind the code already handles work straight away, for example a new shop item using an existing effect.

## The files

| File | What it holds | Columns |
|---|---|---|
| `tuners.csv` | Every tuned value and the Tune menu's sliders, in menu order. A new `section` or `tab` value starts a new section or tab. Rows with no `label` have no slider and set the value only. | `key`, `default`, `label`, `min`, `max`, `step`, `section`, `tab` (theme, gameplay, sounds, map, discoveries), `type` / `options` (a choice: options separated by `|`), `test` (a sound test button's code), `tip`, `note` |
| `discoveries.csv` | The interface elements that are discovered by holding Dim, and how much each needs. | `group`, `id`, `name`, `cost` |
| `shops.csv` | The shops: name, tagline and description, hours (main street) or pop-up ranks (`rank1`–`rank3`: how much of `currency` a surface must collect to open each rank). | `id`, `name`, `tag`, `about`, `street`, `open`, `close`, `col` (its glass colour), `angle`, `building`, `flip`, `currency`, `rank1`, `rank2`, `rank3` |
| `shop_items.csv` | What each shop sells, and for how much. | `id`, `shop`, `name`, `cost`, `currency` (empty: the shop's own), `rank` (the pop-up rank that first carries it), `stock` (how many the shop has each run; empty: no limit), `effect` (JSON, see below), `requires` (an item to own first), `discover_dim`, `note` |
| `fortunes.csv` | Dim's Carnival. `good`: one row per duck, with its `effect` (JSON). `dim`: the dim fortunes. `wonder`: the Daily Wonders. | `kind`, `id`, `item`, `name`, `effect`, `telling` (the flavour line; `{0}` is the duck), `does` (the change to play), `scene` (a wonder card's live demo) |
| `events.csv` | Event cards: the discoveries witnessed. | `id`, `name`, `type`, `rarity` (c, u, r, m), `scene`, `icon`, `facts` (one per line), `flavor`, `note` (the Journal's words as it was witnessed), `know` / `needs` (what more it says when those are already discovered) |
| `guide.csv` | The Guide's entries. | `id`, `tab`, `name`, `icon`, `text`, `details` (one per line: `label | text`), `note` (the Journal's words when it is first learned), `know` / `needs` (what more the Journal says of it when what it `needs` is already discovered) |
| `journal.csv` | The Journal's words for every state and happening: as first witnessed (`see`), seen again (`again`) and understood once what it `needs` is discovered (`know`). `{0}`… are the code's values; `[[group.form]]` is a thing named as first described, then by its short name; ` \|\| ` separates alternative wordings; ` ## ` is followed by a wording's own words for when its count (`{0}`) is one ("a tear", not "1 tears"). | `id`, `see`, `again`, `know`, `needs`, `sketch` A row `<id>@2` / `<id>@3` replaces `<id>` from day 2 / day 5, as the writer grows. |
| `ducks.csv` | Every duck. | `id`, `name`, `axis`, `detail`, `tex`, `mat`, `col` / `col2` (body and beak as `r g b`), `scale`, `head`, `body`, `rare`, `mid` |
| `letters.csv` | The messages in the bottles. Add new ones at the end: the letters you've found are saved by their position. | `n`, `text`, `from` |
| `records.csv` | The records the gramophone and the Walkman play. A row with a `score` is a real piece (the gramophone's own album: public-domain classics) played on its genre's instruments; a row without one is made up from its `seed`. | `id`, `name`, `genre` (symphony, edm, hybrid: its instruments), `bpm` (quarter notes a minute), `root` (the key's lowest note as a MIDI number: chords sit from here up), `scale`, `prog` (seeded: scale degrees; scored: a chord by name for each bar, like `D A7 Bm F#m Gmaj7 C#dim Esus4`, and `D,A` for two in a bar), `seed`, `note`, `album` (1: comes with the gramophone), `tape` (1: a Walkman tape), `score` (optional `3/4` meter first, then `note:length` with the length in 16ths, kept until changed, like `F#4:4 G4 A4:8`; `r` is a rest and `\|` between bars is only for reading; the piece repeats to about 48 bars; a score that is only a meter puts a made-up record in it), `bpm2` (the tempo it ends at, if it speeds up), `form` (its sections in order, each an equal share of the record: `calm` `swell` `full` for a symphony, `intro` `build` `drop` `break` for edm and hybrid; empty: the genre's own), `style` (what is its own, space separated: `bare` its first section is the tune low on the cellos alone, `pizz` / `nopizz` pizzicato always / never, `harp` a harp for the pizzicato, `soft` no timpani, `canon` the tune again one and two progressions late, `organ` a fairground organ, `pwm` a detuned arpeggio, `impact` an empty beat and a boom at each drop, `gate` the pad chopped in sixteenths, `glide` a bass line that slides) |
| `strings.csv` | Every other piece of text: buttons, feed messages, hints, menus, card labels, Status. Then, at the end, the shared values (`value.<name>`). | `key`, `text`, `where` (which part of the game), `values` (what each `{name}` in the text is) |

## Shop item effects (`effect`)

Each effect is written as JSON. These are the kinds the code handles now:

- **Give items:** `{"give":{"leash":1}}`. The kinds are `leash` (Spindle), `dial` (String), `weave`, `prism`, `knot`, `gate`, `key`, `lens`, `bright`, `dim`, `neutron`, `magnetic` and `pulsing`.
- **Raise a purse cap:** `{"cap":{"pulsing":9999}}`.
- **Set the map's clock:** `{"clock":18}`.
- **Give a duck:** `{"duck":"roll"}`. The other values are `exotic` and `pick`.
- **Draw a Carnival card:** `{"draw":"fortune"}`. The other values are `secret` and `daily`.
- **Luck Charm:** `{"charm":1}`.
- **Gift Shop souvenir:** `{"souv":1}`.
- **Reveal an interface element:** `{"disc":"<id>"}`.
- **Upgrade still to be made:** `{"up":1}`. This marks an upgrade whose effect isn't built yet; it's bought once and kept.

A new kind of effect needs code before it does anything. Until then, use `{"up":1}` for it.

## achievements.csv
One row per achievement: `id`, `name`, `stat` (the lifetime counter it watches), `at` (how much it needs; Tune → Achievements overrides it, `ach_<id>`), `unlocks` (space or `;` separated: `disc:<discovery id>` an interface element is found, `shop:<shop id>` that shop can open, `item:<shop item id>` that item is sold), `note`. Anything an achievement unlocks is locked until it is reached; an empty `unlocks` is a milestone.

Counters (`stat`), kept for the whole game in the life log: `earn:<kind>` (items earned, not bought: bright, dim, neutron, magnetic, pulsing, dial, leash, weave, prism, knot, gate, key, lens), `use:<kind>` (items used), `collect:<kind>` (remnants collected: bright, dim, neutron, magnetic, pulsing), `buy:<shop>` (purchases there), `spend:<shop>` (what was spent there), `ev:<event id>` (times it happened), `duck` (ducks collected), `good:<kind>` (commodities opened), and `runs`, `days`, `bright`, `dark`, `rift` (runs, days, clears). New content counts on its own as long as it goes through these (`stat(key, n)` in the surface).
