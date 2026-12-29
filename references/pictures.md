# Pictures

How to decide what a picture is for, what stands in it, and how to draw it. Read it when you plan the lessons, and again before you draw. It holds for any subject.

A picture fails in one of three ways: the learner does not know **what the shapes are**, cannot follow **what is changing**, or does not see **what it has to do with the text**. Movement, depth and colour mend none of these. The plan does.

## 1. One role, one sentence

Give each step's picture exactly one role, and write the sentence the learner can say after looking. Do it in the plan, before drawing: `pictures` on a planned lesson, `pic` on a written step.

| `role` | The learner asks | Draw | Lock | Heart | A war | A contract |
|---|---|---|---|---|---|---|
| `place` | Where am I, what are the parts? | the thing standing still, every part named | the lock cut open | four chambers and their valves | the map with both armies | who owes what to whom |
| `mechanism` | What happens, in what order? | the same scene; the thing itself moves, one change at a time, with captions | the key lifts the pins | blood takes its way round | the advance, day by day | late delivery sets off each clause |
| `compare` | What is the difference? | the same scene twice, only the difference marked | right key, wrong key | healthy valve, leaking valve | with and without the bridge | with and without the clause |
| `amount` | How much? | flat lengths, the finding as the title | keys for 3, 4, 5 pins | litres a minute, resting and running | supplies left, by week | cost of a week's delay |
| `evidence` | How do we know? | real output, or the source's own words, the part that matters marked | the program's count | a pressure trace | a line from a letter | the clause itself |
| `none` | | nothing new; the lesson's main picture rests, dimmed | recap | recap | recap | recap |

Four rules:

1. **One sentence first.** "The right key brings every joint to the line." If you cannot write it, there is no picture to draw: use `none`. If it needs "and also", make it two pictures.
2. **Place before mechanism.** The parts stand still and are named before anything moves or is compared. One place picture carries a whole lesson.
3. **Same words.** Every noun in the sentence is written in the picture, spelled as in the text. Nothing stands in the picture that the text leaves unexplained.
4. **Covered text.** Cover title, text and caption. The picture alone must give you the sentence. If it gives another one, or none, redraw it; do not add a caption to save it.

Most lessons want one `place`, one or two `mechanism`, one `compare`, and `amount` or `evidence` where the text claims a number or a fact. A lesson of nothing but `mechanism` is a film; one of nothing but `place` is a slide show.

## 2. The cast: what does each thing look like?

Settle once for the whole course, in `design.cast`: each noun that will stand in a picture, and what it looks like. The same thing then has the same form, colour and name on every page. Show the list with the plan.

```js
cast: { plug: 'the violet part that holds the key; green once it turns', 'key pin': 'a peach pin, pointed at the foot, each of another length' }
```

Look for the form in this order:

1. **It can be seen.** Draw it as it looks, cut open where the point is inside: a lock, a heart, a bridge, a chip with its pins.
2. **It cannot be seen, but its own people draw it.** Take their form: notes on a stave, a family tree, a page table, a benzene ring, a balance sheet.
3. **Neither.** Give it one body and say what each part stands for: a law as a gate that lets some cases through, a promise as a slip of paper that changes hands. Check where the likeness breaks, and never draw that part.

- **A box with a word in it is a name, not a picture.** Allowed where the thing really is just "some machine" or "some party". If half the cast are boxes, look again.
- **Contents show.** A thing that holds something is drawn holding it: numbers in the register, people in the waiting room, coins in the purse. Use real values from the lesson's case, not "data".
- **State shows on the thing itself:** a gate stands open, a slot is empty, a pin crosses the line. Not in a label beside it.
- **Names stand on the thing where they fit,** and then nowhere else. A label with a line is for a part too small to carry its own name; two or three in a picture, no more.
- Search for a good drawing of your subject before inventing one, to learn what experts always show and what they leave out. Then draw your own.

## 3. Solid or flat?

| Solid (tilted) | Flat |
|---|---|
| Things known by their look, that hold, stack, open, or hand something over | Everything read off or compared: lengths, positions, angles, amounts |
| Layers, where one is lifted or passed through | A cut through a thing, where the point is a line that is crossed or not |
| Few, large, each with room round it | Many small ones, long labels, order in time, grids, tables |

Either way they are *things*, with parts and contents. Flat is not a reason for boxes; solid is not a cure for them. `amount` and `evidence` are always flat. A picture does not change from one to the other within a lesson.

## 4. Motion has a grammar

Name the verb in your sentence, then move exactly that. Everything else stands still.

| Verb | What moves |
|---|---|
| move, hand over | the thing itself leaves its place empty and travels: `k.travel` |
| copy, send, tell | a copy travels; the original stays |
| wait | it stands in line, in sight, while others go |
| replace | the old one leaves first, then the new one comes |
| refuse, fail | it arrives, is stopped at the very part that stops it, and goes back |
| change state | it changes where it stands: opens, turns, fills, empties |
| lose, destroy | it fades where it stands, and its place stays empty |
| build, split, join | the parts travel; their number and size stay the same |
| cause | first the cause moves, then, after a beat, the effect |

- **One change a moment.** Two at once only if they truly happen at once and that is the point.
- **Slow enough to follow.** Something that crosses the stage needs one to two seconds: `design.pace`, or `pace` in a picture's data.
- **Leave a trace**: the dotted path, the empty place, the count. The end state should tell what happened to someone who looked away.
- **Move in for detail.** If the thing that changes is smaller than a thumb, move the camera to it, and back afterwards.
- Nothing bobs, glows or pulses for its own sake.

## 5. Drawing it

First try the ready-made scenes (`schema.md`): blocks and links, trays of cells, `seq`, `time`, `bars`, `line`, `exhibit`. They fit when the thing *is* a system, a list, a talk, an amount or a source. Otherwise write a drawing.

`draws` holds functions that return SVG. The page redraws them as the numbers glide from one step to the next, so write each as a picture *of its data*, and let steps change only the data.

```js
draws: {
  lever: ({ arm, load }, k) => {
    const cam = k.camera([-120, -90, 240, 130]);                     // the drawing has units of its own
    const s = `<path d="M-110 0H110M0 0l-14 26h28z" fill="none" stroke="${k.c('ink')}" stroke-width="5"/>` + k.rect(arm * 100 - 14, -30, 28, 28, { tone: 'peach', fill: 90, line: 'ink' });
    return cam.wrap(s) + k.names([{ at: cam.at([arm * 100, -16]), text: `Load|${load} kg` }, { at: cam.at([0, 14]), text: 'Pivot' }], { avoid: [cam.area({ x: -110, y: -4, w: 220, h: 32 })] });
  },
},
scene: { draw: 'lever', data: { arm: .3, load: 10, alt: 'The load close to the pivot' } },
play: [{ say: 'Move it out, and it pulls harder.', with: { data: { arm: .9 } } }]
```

One function should serve the whole lesson: `place` with names, `mechanism` as a play over its data, `compare` through `k.pair`. `examples/door-lock.js` does exactly that. **Read it before drawing your own.**

**The stage**

| | |
|---|---|
| `k.W`, `k.H`, `k.phone` | its size: about 330 by 330 on a phone, as low as 170 on a laptop with a docked board |
| `k.camera([x, y, w, h], { most })` | shows that part of your drawing as large as it goes. `.wrap(svg)`, `.at([x, y])` the point on the screen, `.s` the scale, `.area(box)` and `.shape(foot, [u, v, z, a, b, h])` outlines for `avoid`. Keep the view in the data and it glides: the camera moves in |
| `k.names([{ at, text: 'Name\|small note', tone }], { avoid })` | names with a line to the thing, each in the nearest free room. Up to seven, for things that stand still; on something that moves, write the name on it |
| `k.pair((k, i) => svg, { titles, ends, tones, done })` | the same scene twice, beside or under each other; each half gets its own `k.W` and `k.H` |

**Things**

| | |
|---|---|
| `k.rect(x, y, w, h, { tone, fill, line, r, dash, o })` | a tinted box; `line` is another colour for its edge |
| `k.solid()` | a pen for solids: `.box(u, v, z, a, b, h, { tone, fill, lit })`, `.face(points, …)`, `.line(points, …)`, and lettering that lies on a side: `.top .left .right(u, v, z, text, { size, tone })`. `u` runs up to the right, `v` down to the right, `z` up. Paint the far ones first (small `v - u`) |
| `k.put([x, y], svg, { o, s })` | sets a part in its place |
| `k.text(x, y, text, width, { size, bold, tone, anchor })`, `k.say(x, y, text, …)` | lettering in lines that fit `width`; one line with a halo |
| `k.link(a, b, { tone, dash, bend, tip })`, `k.arrow(x1, y1, x2, y2)` | a line that touches both boxes or points: put `.svg` in the picture and `k.dot(l.at(t))` on it |
| `k.tiles(box, n, cols)` | `n` equal squares to count: `.c` the side, `.at(i)` the middle of one |
| `k.pen({ tone })` | solids in the course's own block style, as in `shapes` |
| `k.c(name)`, `k.tint(name, strength)` | colours. For what a thing *is*: `sky peach lilac mint sand rose steel`, with `line: 'ink'`. For meaning: `good bad warn`. Also `ink dim edge rule panel bg soft main alt accent`; `main` and `accent` are the same in some themes, so never tell two things apart by them |

**Time**

| | |
|---|---|
| `const a = k.act(seconds, rest)` | 0 to 1 while the picture acts its story out, three times, with Pause and Replay beside it. It is 1 whenever the finished picture should stand, so draw the end at 1 and work back |
| `k.part(a, from, to)`, `k.turn(a, i, n, overlap)`, `k.ease(t)` | a stretch of it; the turn of thing `i` of `n`; a soft start and stop |
| `k.travel(a, b, t, { high, tone })` | something on its way: `.at` where it is, `.trail` its dotted path, `.moving` |
| `k.hop(a, b, t, height)`, `k.dot(point, { tone, r })` | the bare point in an arc; a dot |
| `k.p`, `k.from`, `k.to` | in a glide: 0 to 1, and the data on either side, so a play's moments show the journey and not a fade |
| `k.fade` | 0 to 1, dims what is about to start again |
| `k.t` | seconds, for what truly never stops |

- **Large.** The thing the sentence is about fills at least a third of the stage. Lettering ends up 12px or more on a phone: divide the size you want by `cam.s`.
- **A line starts and ends on the things it joins**, taken from the blocks as drawn. Look at the narrowest and the lowest stage for gaps.
- **One thing lit**, the one the sentence is about.
- Hide a result until the act has reached it. Things that happen together move together; a slow way looks slow beside a fast one.
- Work from `k.W` and `k.H`. `data.alt` says in words what is drawn.

A block of your own for scenes of nodes, `shape: 'beaker'`:

```js
shapes: { beaker: { w: 40, d: 60, draw: p => p.box(-20, -20, 0, 40, 40, 6) + p.line([[0, -14, 6], [0, -14, 60]]) } }
```

`w` is half its width on screen and `d` its height. `p.box(u, v, z, a, b, h)`, `p.poly([[u, v, z], …], fill)`, `p.line`, `p.text(u, v, z, 'A')`; the middle of the foot is 0, 0, 0; fills from `p.top p.left p.right p.glass`. See `assets/shapes.js`.

Subjects you must turn round (molecules, crystals) are the one case for a library such as three.js, which is larger than everything else on the page together.

## 6. Test it

Draw the `place` picture of the hardest lesson first and test it before anything else: every other picture stands on it.

```bash
node <skill>/scripts/look.mjs index.html <folder> --cover     # pictures without text, and the planned sentences in a file apart
node <skill>/scripts/look.mjs index.html <folder> --film      # each drawing of your own as it moves, wide and phone
```

1. **Covered.** Look at the numbered pictures and write down what each one says. Then open `cover-answers.md`. Another sentence, a vaguer one, or "something moves": redraw. Be strict; you know the answer and the learner does not.
2. **Pointing.** Point at anything in the picture. Is its name there, or was it named in an earlier picture of this lesson?
3. **Film.** Does the thing itself move, along the way it really goes? Does anything cover a name, or leave its place without a trace?
4. **Phone.** The same three again.

The build checks what a script can: a role and a sentence on each picture, place before the rest, something moving in a `mechanism`, no amounts in blocks, and each cast name in the sentence also in the picture.
