# Choosing the design

The engine is the same for every course; the design is not. Decide it from the subject each time, before writing steps, and write the reason in `design.why`. If the reason would fit any course ("clean and modern"), it is not a reason yet.

Reusing the last course's look, or copying one of the sites below, is the easy mistake. They are worked examples of the *decisions*, not templates.

## Five decisions, in this order

**1. What stands on the stage?** Finish this sentence: "The learner understands this once they can see ___ change." Draw that thing.

| What changes | Draw it with |
|---|---|
| Who sends what to whom | blocks and links with `flows`; real things as `shape`: `laptop phone rack router cloud paper book house` |
| Values that change places: lists, tables, letters, seats, genes | `kind: 'slab'` with `cells` and `marks` |
| Many small linked items: trees, graphs, networks | `kind: 'cell'` nodes with links |
| The order of messages or turns | `seq`, or `also: 'sequence'` on a play |
| When things happened | `time` |
| How one quantity follows another | `line` or `bars` with `explore` |
| Code | `code`, beside whatever it changes |
| A cycle, an above and below, left against right | nodes with `view: 'front'` |
| A shape, a path, an angle, a wave, a body, a machine, a map | your own picture: `draws` |
| Things that would be plain boxes but have a well-known look | your own block: `shapes` |

This names the kind of scene. What each picture is *for*, what every thing in it looks like (`cast`), solid or flat, and how to draw and test it: `pictures.md`.

Labelled boxes are right for systems and arguments. For most other subjects they are a sign that this question was skipped.

**2. What must stay in view beside it?** Figures (`metrics`) for two to four numbers. A `board` for the state someone tracing it would write down: variables, a ledger, who holds what, a log. The code, if they read it along with the picture. Take one or two; three compete for the eye.

**3. How is the page shared out?** `frame`: `three` (picture in the middle, text on the right) for most courses. `reader` when the text leads and the picture supports it: history, literature, law, philosophy, most science told as a story. `stage` when the picture is wide and flat, such as a chain of five or six, or a long timeline.

**4. How does it look?** `theme`, `look`, `type`, `blocks`, `corners`, `ground`, `mark`. Pick what the subject's own books, tools or places look like, and let one thing be the strong one. Pastel solids are friendly; hatched paper puts all colour on the one thing that matters; line drawings feel like a manual.

**5. What does this design give up?** Name it in `why` or change your mind. `reader` makes the picture smaller. A docked board shortens the stage. `front` loses the depth that keeps many blocks apart.

If they have a taste, a brand, or named a site they like, that wins over all of this. For a site: open it, look at several pages and what moves, and take over the *reasons*, not its drawings or text.

## The choices

```js
design: {
  why: 'The thing to watch is …, so …',   // required
  type: 'sans',        // mono (default), sans, serif, condensed; or { text: 'Lora', head: 'Lora', load: ['Lora:wght@400;700'] } from Google Fonts
  blocks: 'hatch',     // pastel (default), hatch, line
  corners: 'square',   // round (default), square
  ground: 'dots',      // tiles (default), dots, plain
  frame: 'reader',     // three (default), reader, stage
  board: 'dock',       // side (default), or dock: under the stage, for wide tables and logs
  code: 'panel',       // stage (default: beside the picture), or panel: in the right column
  mark: 'leaf',        // the sign beside the name; any icon
  pace: 900,           // how long a picture of your own glides, in ms
  cast: {},            // each thing that stands in the pictures, and what it looks like: pictures.md
  css: '',             // last resort, for one thing nothing else covers. Colours as var(--line) and so on
}
```

Themes: `studio` (near-black, green), `ember` (charcoal and paper, one orange), `harbor` (blue), `grove` (green-grey), `plum` (violet), `folio` (paper and blue ink). `{ base, accent: ['#light', '#dark'] }` adjusts one, and the build checks that it stays readable. `look: 'light'` or `'dark'` is how it opens. A subject read for an hour at a time, with long text, is kinder in light.

`board: 'dock'` with `code: 'panel'` is the pair for tracing a program. Code and a side board together leave the text no room.

## Worked examples

Three sites by one author, on neighbouring subjects. The frame stays; each answer changes.

| | Designed to Scale (systems) | Algo Lab (algorithms) | Protocol Explorer (networks) |
|---|---|---|---|
| Stage | servers and stores | cells on a tray, small cubes for trees | laptops, routers, racks |
| Kept in view | figures | code, and a table of the state | a log of packets |
| Second view | none | none | the same exchange as a sequence |
| Blocks | pastel solids | paper with one hatched accent | line drawings, one blue |
| Letters | equal width | plain sans | condensed capitals |

Seven courses here, as different from each other:

| `examples/` | Subject | Its answer |
|---|---|---|
| `designed-to-scale-guide.js` | how a teaching site works | the default workshop; a full curriculum with a capstone |
| `insertion-sort.js` | an algorithm | cells, marks, code panel, docked board, hatch, `ember` |
| `web-request.js` | a conversation of machines | shapes, docked log, sequence, line, square, light |
| `moon-phases.js` | something in the sky | its own `draws`, a time line, `reader`, serif |
| `door-lock.js` | a thing with hidden parts | one cut-away for the whole lesson, one picture of each role; light. **Read it before drawing your own** |
| `fractions.js` | arithmetic | a flat picture that acts: strips are cut, then counted; light |
| `exam-vi.js` | a school exam, in Vietnamese | front view, its own `shapes`, essay |

`binary-search.js` shows every plain kind of scene in the least space.

## Before you go on

- Cover the title. Could someone tell the subject from the stage alone?
- Is there anything on the page the learner never needs to look at? Take it out.
- Put it beside the last course you made. If only the colours differ, go back to question 1.
