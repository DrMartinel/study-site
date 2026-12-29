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
| A shape, a path, an angle, a wave, a body, a map | your own picture: `draws` |
| Things that would be plain boxes but have a well-known look | your own block: `shapes` |

**Solid or flat? Decide for each picture.** Isometric blocks have to earn their place; when they add nothing, a flat drawing is clearer. Ask: *what does the third direction show that a flat drawing could not?* Finish the sentence "it is solid because the height shows …". No answer, or "it looks good", means flat.

| Solid, because depth carries a fact | Flat, because depth is in the way |
|---|---|
| Things pile up: a stack, a queue, tickets left, work not yet saved | Rows and columns that cross: a grid, a join, a matrix |
| Layers lie on each other and one is lifted, opened or passed through | Lanes and paths: what goes through what, and what goes past |
| Height is a second quantity over a floor that already means something | Lengths, positions or angles that must be compared or read off |
| The subject itself is a solid thing: a machine, a crystal, a building | Order in time, "who did what first", code, tables, logs |
| Few large things whose look tells them apart at once | Many small things, long labels, or a low stage: the tilt costs half the width and hides what is behind |

- Unsure? Sketch both and hide the captions. Keep the one that answers the step's question sooner; if they tie, flat.
- One course may mix them. The same thing keeps its colour and name in both, and a picture does not change from one to the other within a lesson.
- Flat does not mean plain: `k.act()`, colour and counted tiles work just as well. A block scene of nodes goes flat with `view: 'front'`.
- For a picture drawn with `k.pen`, write the reason in the design: `solid: { desk: 'rows pile up, and cross together' }`. The build asks for it. "They are things" is not a reason.
- In a solid picture, height means one thing; if it means nothing, the picture should have been flat. One accent colour, on what matters now. Exact numbers go in a tag, because heights are hard to compare at this angle.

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
  solid: {},           // for each picture drawn in solids, what its depth shows
  css: '',             // last resort, for one thing nothing else covers. Colours as var(--line) and so on
}
```

Themes: `studio` (near-black, green), `ember` (charcoal and paper, one orange), `harbor` (blue), `grove` (green-grey), `plum` (violet), `folio` (paper and blue ink). `{ base, accent: ['#light', '#dark'] }` adjusts one, and the build checks that it stays readable. `look: 'light'` or `'dark'` is how it opens. A subject read for an hour at a time, with long text, is kinder in light.

`board: 'dock'` with `code: 'panel'` is the pair for tracing a program. Code and a side board together leave the text no room.

## Your own picture

`draws` holds functions that return SVG. The page redraws them as the numbers glide from one step to the next, so write each as a picture *of its data* and let steps change only the data.

```js
draws: {
  lever: ({ arm, load }, k) => {           // k.W, k.H: the size; k.phone: narrow
    const x = k.W / 2, y = k.H * .75, reach = k.W * .4;
    return `<path d="M${x - reach} ${y}h${reach * 2}" stroke="${k.c('ink')}" stroke-width="6"/>`
      + k.arrow(x + arm * reach, y - 60, x + arm * reach, y - 6, { tone: 'accent' }) + k.say(x + arm * reach, y - 70, `${load} kg`, { bold: true });
  },
},
// in a step
scene: { draw: 'lever', data: { arm: .3, load: 10, alt: 'The load close to the pivot' } },
play: [{ say: 'Move it out, and it pulls harder.', with: { data: { arm: .9 } } }]
```

- `k.c(name)` gives a colour: `ink dim line main alt good bad warn accent edge rule panel bg soft`. `k.say(x, y, text, { size, bold, tone, anchor })`, `k.arrow(x1, y1, x2, y2, { tone, dash, wide })`.
- **Show the thing happening, not only its arrival.** Left alone, a picture glides from one state to the next and stops, so blocks just come and go. `const a = k.act(seconds, rest)` goes from 0 to 1 while the picture acts its story out, three times, with Pause and Replay beside it. It is 1 whenever the finished picture should stand: during a glide, inside a play, for readers who ask for less motion. So draw the finished state at 1 and work back: `part = (a, x, y) => clamp((a - x) / (y - x))` gives each piece its turn.
  - Move what really moves, along the way it really goes: rows fly from the table to memory, a reading head sweeps the pages, a refused write bounces. Something that merely bobs or glows says nothing.
  - Show the cost in time: a full scan should look long beside an index lookup. Things that happen together move together; things that happen in turn take turns.
  - `k.fade` (0 to 1) dims what is about to start again, so it does not jump. Hide a result, or an answer in words, until the act has reached it.
  - In a glide, `k.p` runs 0 to 1, with `k.from` and `k.to` the data on either side. Use them so that a play's moments show the same journey and not a fade. `design.pace` sets the length of a glide in ms (900; about 1900 when things travel).
  - Look at it moving. `look.mjs index.html <folder> --film` puts eight moments of every such drawing on a sheet (`--film lesson-3,lesson-5` for chosen steps); a still of the end state cannot show a block covering its own label.
- Tools to save you writing them again; use these before making your own:

| | |
|---|---|
| `k.part(a, from, to)` | 0 to 1 while `a` goes from one to the other |
| `k.turn(a, i, n, overlap)` | the turn of thing `i` of `n`; `overlap` .6 lets the next start early |
| `k.ease(t)`, `k.hop([x, y], [u, v], t, height)` | a soft start and stop; a point on its way, in an arc (`height` 0 is straight) |
| `k.rect(x, y, w, h, { tone, fill, r, dash, o })` | a tinted box; `o` is how solid it is |
| `k.text(x, y, text, width, { size, bold, tone, anchor })` | lettering broken into lines that fit `width`, centred on the point |
| `k.dot([x, y], { tone, r })` | something that travels |
| `k.link(a, b, { tone, dash, bend, tip })` | a line between two boxes `{ x, y, w, h }` or points. It touches both; put `.svg` in the picture and `k.dot(l.at(t))` on it |
| `k.tiles(box, n, cols)` | `n` equal squares to count: `.c` the side, `.at(i)` the middle of one |
| `k.tint(tone, strength)`, `k.breadth(text, size)` | a pale fill; about how wide lettering is |

- `k.t` is the time in seconds, for something that truly never stops. It is 0 for readers who ask for less motion.
- Work from `k.W` and `k.H`, never from fixed positions: a phone gives about 330 by 330, a laptop with a caption and a docked board can be as low as 170.
- **A line starts and ends on the things it joins.** Take its ends from the blocks as drawn (a corner of the tray, the side of the server), never from the edge of the area they were given: a block shrinks to fit, and the line is left hanging in the air. Look at the narrowest and the lowest stage for gaps.
- `data.alt` says in words what is drawn.

Solids in your own picture, once they have earned it (see *Solid or flat?*): `k.pen({ tone })` gives the same `box`, `poly`, `line` and `text` as below, in the course's block style, and `k.iso(u, v, z)` the point on the screen. Wrap them in `<g transform="translate(x y) scale(s)">`, paint the far ones first (small `v - u`), and set names beside them with `k.say`. A floor of `a` by `b` cells is `(a + b) * .894` cells wide and half as high, so a wide, low stage holds two or three small floors side by side, not one long one.

A course's own block, for use as `shape: 'beaker'`, stands on the same tilted floor as the others:

```js
shapes: { beaker: { w: 40, d: 60, draw: p => p.box(-20, -20, 0, 40, 40, 6) + p.line([[0, -14, 6], [0, -14, 60]]) } }
```

`w` is half its width on screen and `d` its height. `p.box(u, v, z, a, b, h)` is a solid, `p.poly([[u, v, z], …], fill)` a face, `p.line` a line, `p.text(u, v, z, 'A')` lettering. `u` runs up to the right, `v` down to the right, `z` up; the middle of the foot is 0, 0, 0. Fills come from `p.top p.left p.right p.glass`, so the block follows the course's style. See `assets/shapes.js`.

Three-dimensional subjects you must turn round (molecules, solids) are the one case for a library such as three.js, which is larger than everything else on the page together.

## Worked examples

Three sites by one author, on neighbouring subjects. The frame stays; each answer changes.

| | Designed to Scale (systems) | Algo Lab (algorithms) | Protocol Explorer (networks) |
|---|---|---|---|
| Stage | servers and stores | cells on a tray, small cubes for trees | laptops, routers, racks |
| Kept in view | figures | code, and a table of the state | a log of packets |
| Second view | none | none | the same exchange as a sequence |
| Blocks | pastel solids | paper with one hatched accent | line drawings, one blue |
| Letters | equal width | plain sans | condensed capitals |

Six courses here, as different from each other:

| `examples/` | Subject | Its answer |
|---|---|---|
| `designed-to-scale-guide.js` | how a teaching site works | the default workshop; a full curriculum with a capstone |
| `insertion-sort.js` | an algorithm | cells, marks, code panel, docked board, hatch, `ember` |
| `web-request.js` | a conversation of machines | shapes, docked log, sequence, line, square, light |
| `moon-phases.js` | something in the sky | its own `draws`, a time line, `reader`, serif |
| `fractions.js` | arithmetic | a flat picture that acts: strips are cut, then counted; light. **Read it before drawing your own** |
| `exam-vi.js` | a school exam, in Vietnamese | front view, its own `shapes`, essay |

`binary-search.js` shows every plain kind of scene in the least space.

## Before you go on

- Cover the title. Could someone tell the subject from the stage alone?
- Is there anything on the page the learner never needs to look at? Take it out.
- Put it beside the last course you made. If only the colours differ, go back to question 1.
