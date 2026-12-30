# course.js

`export default { … }`, plain JavaScript. Helpers above it are fine; imports are not. Use them: a function that returns the lesson's scene from what differs (`net`, `row`, `canh` in the examples) keeps blocks in the same place and a long course short. Text may hold simple HTML (`<b> <code> <em> <ul> <ol> <a>`); node labels, tags and code are plain text.

```js
export default {
  id: 'topic', title: '…', description: '…',   // id keys the saved progress: never change it
  lang: 'en', ui: { next: 'Weiter', … },       // the page's own words. Vietnamese is built in (assets/ui.vi.js); for another language the build lists what is missing
  theme: 'studio',                             // the default; or ember, harbor, grove, plum, folio; { base: 'studio', accent: ['#…light', '#…dark'] } adjusts one
  look: 'light',                               // how it opens the first time; dark if left out. The reader can switch
  design: { why, type, blocks, frame, … },     // required: see design.md
  draws: { … }, shapes: { … },                 // pictures and blocks of your own: see pictures.md
  curriculum: { learner, outcomes, sources, covers, left, ideas, capstone },   // required: see curriculum.md
  modules: [{ id, title, lessons: [Lesson] }],
  practice: [Exercise], sheet: [Section],      // optional
}
```

## Lesson

```js
{ id: 'caching', title, summary, minutes: 9,
  teaches: ['cache'], uses: ['bottleneck'],    // idea ids; planned: true in place of steps for later lessons
  plan: { shape, case, breaks },               // the sketch made before the steps; see curriculum.md
  pictures: [{ role, say, shows }],            // the same for its pictures, until the steps carry pic
  reading: { from, part, minutes, leaves, hard, check },   // the same for its reading, until a step carries read; or { none: 'why' }, which stays
  goals: [{ text, step: 3 }],
  metrics: { t: 'Page time', d: 'Database' },  // figures above the picture: key → label
  legend: { main: 'request', ok: 'reply' },    // what each flow colour means here
  steps: [Step] }
```

## Step

| Field | |
|---|---|
| `short` | 1 to 3 words, for the Next button |
| `chapter` | `setup problem technique solution tradeoff insight example yourturn reading recap`; `yourturn` needs a `predict` or `explore`, `reading` needs `read` |
| `title`, `body` | `body` is a string or a list of paragraphs |
| `metrics` | `{ t: '40 ms', d: ['97%', 'bad'] }`, tone `good`, `warn` or `bad` |
| `pic` | `{ role, say }`: what its picture is for, `place mechanism compare amount evidence none`, and the sentence it must give: see pictures.md. `none` dims the picture |
| `scene` | below; leave out to keep the last one |
| `play` | the step told in moments, below; not together with `explore` |
| `also` | `'sequence'`: a button shows the play's `send`s as a sequence too |
| `board` | a table that stays in view, below |
| `callout` | `{ kind: 'idea' \| 'tip' \| 'warn' \| 'next', text }` |
| `changes` | `['+ Cache', '~ Reads 1,000 → 200']`, optional |
| `predict` | `{ idea, q, options: […], answer: index, why }`, never on step 1. Options are shuffled |
| `explore` | `{ inputs: [{ id, label, min, max, step, value, unit, show? }], run: v => ({ metrics, scene }) }` |
| `read` | `{ from, part, minutes, look, stuck, ask }`: a section of a source the learner reads, below |
| `takeaways` | list, on the last step (`recap`), hidden until the learner has tried |

## Reading

One step a lesson, after a `predict` and before the recap. It takes no scene and no `pic`: the last picture stays, dimmed.

```js
{ short: 'Read it', chapter: 'reading', title: 'Now the source itself',
  body: ['Why this page, and what it says that the lesson did not.'],
  read: { from: 'dynamo',                                  // from curriculum.sources, which needs its url; or a list
    part: 'Section 4.5, “Sloppy quorum”', minutes: 6,      // where to start and stop. The minutes are shown beside the lesson's own
    look: ['What counts as a home?', '…'],                 // 2 to 4 questions to read with
    stuck: [{ at: 'the word or paragraph', help: 'another picture, or a tiny example' }],
    ask: [{ idea, q, options, answer, why }],              // 2 to 4, asked one by one with the page closed; they come back in Review
    checked: true } }                                      // you have read this part yourself; needed if the source is only read in part
```

The learner can put it off. The Plan page lists all readings, done and to do.

## Scene

**Nodes.** `x` and `y` run 0 to 100 across the stage. The stage is a tilted floor: a bigger `x` stands further up and to the right, a bigger `y` further down and to the right, so a row of equal `y` climbs from bottom left to top right. Only the order and the gaps matter; the page spreads the scene to fill the stage. On a phone `x` becomes top to bottom. Leave about 40 between neighbours in x and 45 in y; three across and two down is comfortable, and more than six blocks at once is a crowd. For one block with four round it use a cross, (50,50) with (0,50) (50,0) (50,100) (100,50), not the corners: the blocks come out larger and further apart.

```js
{ nodes: { db: { x: 100, y: 50, label: 'Database', kind: 'store', sub: 'main copy', load: .9, tone: 'bad', tag: 'overloaded', tagTone: 'bad', off: false } },
  links: [{ from: 'app', to: 'db', label: 'reads', both: true, dash: true, plain: true, off: true, tone: 'good', at: .5 }],
  flows: [{ path: ['users', 'app', 'db'], rate: 2, kind: 'main', back: true, backKind: 'ok', hold: .8, speed: 1, lost: true }],
  zones: [{ x: 20, y: 0, w: 50, h: 100, label: 'one building' }] }
```

- `view: 'front'` on the scene shows it straight on: `x` left to right, `y` top to bottom, straight wires, the same on a phone. For cycles, layers and comparisons.
- `shape`: `laptop phone rack router cloud paper book house`, or one of your own, in place of `kind`.
- `kind: 'cell'` is a small cube with its label on it, for trees and graphs. `kind: 'slab'` is a tray of cells, below.
- `kind`: `box` (default), `person` (`crowd: true` for many), `store` (a drum), `queue` (with `fill` 0 to 5), `note` (a flat card).
- `icon` puts a sign on the block: `server db globe code page key lock gear mail list split bolt layers brain chart card box clock check warn idea search review home heart book flag scale factory leaf users coin star`. `hue` picks its pastel: `sky peach lilac mint sand rose steel`. Give the same thing the same icon and hue all through the course, so it is known on sight. A `tone` wins over `hue`.
- `tone`: `good bad warn accent`. `load` 0 to 1 draws a bar. `off` fades it out.
- Flow kinds: `main` (dot), `ok` (ring), `bad` (diamond), `warn` (triangle), `alt` (square), each with its own colour. `rate` is dots a second, `hold` seconds spent at the end, `lost` ends in a cross. Every hop needs a link beneath it.
- Traffic can behave: a hop may be a list, `path: ['users', 'lb', ['a', 'b', 'c']]`, taken in turns; `pick: 'random'` or `pick: [8, 1, 1]` (weights) chooses otherwise, `all: true` sends to every one at once. `kinds: ['main', 'main', 'bad']` repeats a pattern, `fail: .3` loses that share. `label` and `backLabel` (22 letters at most) ride along with the dot.
- `both` puts an arrowhead at each end, `plain` at none.

**Cells.** One tray can fill the stage; with other blocks beside it keep it under eight.

```js
a: { x: 50, y: 50, kind: 'slab', label: 'the list',
     cells: [7, { v: 3, tone: 'accent' }, { v: 9, off: true }, ''],   // or a list of rows, for a table; '' is an empty place
     marks: [{ label: 'i', at: 1 }],                                  // on a table: at: [row, column]
     index: { cols: ['Mon', 'Tue'], rows: ['A'] } }                   // 0, 1, 2 … under a single row if left out; false for none
```

A cell is known by its value (the second 7 is another cell), so give the same values in a new order and each glides to its place. When values change but the thing is the same, name it: `{ v: 4, id: 'total' }`.

**A change to the last scene:** `{ with: { nodes, links, flows, zones }, drop: ['cache', 'app>db'] }`. Nodes and links merge by id and by `from>to`; set a field to `undefined` to clear it. `flows` replaces the whole list.

**Other pictures**, in place of nodes:

```js
{ bars: { title, max, items: [{ label, value, text: '20 ms', tone }] } }
{ line: { title, x: 'axis', y: 'axis', yMax, fx, fy, series: [{ label, tone, points: [[x, y], …], at: .75 }], mark: [x, y] } }
{ code: { lines: ['…'], hi: [2, 3] } }          // hi counts from 1; add nodes, links and flows, or a draw, to show code beside a picture
{ seq: { who: ['laptop', 'server'], msgs: [[0, 1, 'SYN'], [1, 0, 'SYN-ACK', 'ok']] } }   // from, to, text, flow kind, true if lost. Add with: { msgs: [ … ] }
{ time: { from, to, show: v => `${v}`, events: [{ at: 1945, to: 1947, text, tone, now: true }] } }   // up to 9; with: { time: { events } } adds some
{ draw: 'name', data: { …, alt } }               // your own picture; with: { data: { … } } changes it
{ exhibit: { text: '…\nerrors: ==17==', from: 'What it is, whose, when', as: 'words', alt } }   // evidence, with ==the part that matters== marked. Real output; as: 'words' for a quotation
{ html: '…' }                                    // last resort, unchecked
```

## Board

The state someone tracing it would write down. The first step that needs it starts it; later steps and moments of a play give only the rows that change, and those light up.

```js
board: { title: 'What the program knows', rows: [['i', 1, 'the next value'], ['sorted', { chips: [3, 7] }]] }   // name, value, small note
board: [['i', 2], ['total', ['40', 'good']]]        // later: rows are matched by name
board: { title: 'Messages', cols: ['No.', 'From', 'Says'], rows: [], empty: 'Nothing yet.' }   // a log: later rows are added at the end
```

## Play

For a process the learner has to see happen in order. The scene is where it starts, each moment changes it, and the next step carries on from the last moment.

```js
{ short, chapter, title, body, metrics: { q: 0 },
  scene: { code: { lines: ['for order in orders:', '    print(order.id)'] }, nodes, links, flows: [] },
  play: [
    { say: 'The loop needs a row, so the question goes out.', hi: [1],
      send: [{ path: ['code', 'db'], label: 'SELECT …', back: true, backLabel: '20 rows' }], metrics: { q: 1 } },
    { say: 'The rows are here. The next turn asks nothing.', hi: [2], with: { nodes: { code: { sub: '20 rows', tone: 'good' } } } },
  ] }
```

- `say` is the caption, one sentence, 18 words at most. `hi` lights code lines. `with` and `drop` work as in a scene. `metrics` are merged into the last ones.
- `send` takes flows that run once; `after: .5` starts one later. The scene's own `flows` do not run during a play, so give `flows: []`.
- A moment lasts as long as its caption and its traffic need; `hold: 5` makes it longer. The learner can pause and step back and forth.
- An option in a `choice` or `spot` may have a `play` too, to show how a wrong choice fails.

## Exercise

All take `id, kind, title, blurb, minutes`, and `idea` (an id or a list; on each question for `quiz` and `drill`). `see: 'caching/3'` points to a lesson and step.

- `choice`: `brief, ask, legend, metrics, start: { scene, metrics }, options: { key: { text, verdict: 'best' | 'ok' | 'bad', title, why, scene, metrics, see } }, takeaway, see`. Option scenes may use `with`, on top of `start`.
- `spot`: the same with `targets` in place of `options`, keyed by node id, without `text`. The learner clicks the picture.
- `quiz`: `questions: [{ idea, q, options, answer, why, see }]`
- `essay`: `ask, parts: [{ title, points: ['…'], see }]`. The learner writes from memory, then ticks the points they really wrote; the page lists what is missing and brings the essay back in Review. For exams answered in prose. Keep the parts in one object at the top of `course.js` and build the cheatsheet from it too, so the two never differ (`DE` in `examples/exam-vi.js`).
- `drill`: `rule, handy: […], factor: 1.3, round: () => [{ idea, q, unit, answer, working, factor? }]`. `factor` 1.3 accepts answers within 30%. Learners may type `0.45` or `0,45`; answers are shown the way `lang` writes numbers, so write `working` that way too.

## Cheatsheet

`sheet: [{ title, note, cards: [{ title, text, rows: [['a', 'b']], list: ['…'], see }] }]`
