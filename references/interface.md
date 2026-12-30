# The page itself

How the page is built and the rules it keeps in every design. To *choose* a design, read `design.md`; to draw, `pictures.md`.

## The frame

Without any choice it is a dark workshop: near-black ground, one green accent, letters of equal width, pastel solid blocks. The sun button switches light and dark, and the choice is kept.

| Part | Holds |
|---|---|
| Top bar | name, Learn / Plan / Practice / Cheatsheet / Review, search (Ctrl K), light or dark |
| Left | the course as folders with a count each, the open lesson marked, progress at the foot |
| Middle | where you are, title, one-line summary, time and steps; the stage; the numbered line of steps |
| Right | the step: its kind, title, text, one callout, what changed, Back and Next; below it, what you will learn, ticked as you pass it |

From 900px wide the lesson fits the window: the page never scrolls, only the text panel does. The text should not need to either: when a step is too long, the key hints go, then the text column widens (up to 44% of the lesson), then its type tightens; it scrolls only after that (`roomy` in `engine.js`). On a short window (under 740px) the header, figures and board shrink so the picture is never covered. The course list folds away with the button at its top and comes back with the menu button; the choice is remembered. Under 1360px only the current step shows its name on the line of steps; under 1200px the folders move behind the menu button; under 1120px the logo stands without the name. On a phone it is one column with Next at the bottom.

**The stage** is a tilted floor (`assets/geo.js`): x runs up and to the right, y down and to the right. Blocks are drums for stores, figures on a slab for people, boxes for the rest, with dark ink on pastel. Wires follow the floor's two directions and bend round blocks. Names stand on the block; tags, notes and load sit in pills that look for free space. Figures and buttons float over the top corners and the camera keeps blocks clear of them, zooming between .88 and 1.4. Under 640px the same blocks stand in rows, top to bottom, because a tilted floor would shrink the words past reading.

## Rules

Rules the engine keeps. Hold to them when you change `assets/`.

- **One next action.** A step has one filled button. Everything else is quieter.
- **The picture and Next stay in reach.** On a phone the picture comes first and Next sticks to the bottom, clear of the safe area. The picture is short enough that the step's title shows below it, so nobody presses Next without seeing there is something to read.
- **Never colour alone.** Traffic differs in shape, bad figures carry a triangle, answers a tick or a cross.
- **No scrollbars, anywhere**, the page itself included. Everything still scrolls by wheel, touch and keyboard. First make things fit; where a row or code block really is wider than its space, its edge fades to show there is more. Never let a new element bring a scrollbar back.
- **Colour comes from a scheme** in `assets/themes.js`, never a hex value in the page. Pastel blocks and folders use the seven pastels there, the same in every scheme. Pure black and white are not used as ground.
- **One accent** for where you are and what to press. `main` and `alt` are traffic. `good`, `bad` and `warn` keep their meaning and are never used for decoration.
- **A new scheme** needs a light and a dark value for each name. The build refuses text under 4.5:1, borders under 3:1, and traffic colours too close to good, bad or warn. Then look at it: passing is not the same as pleasant.
- **Targets are 44px** or have a hit area close to it; text is 12px or more (13px on blocks at normal zoom) and 4.5:1 in both themes.
- **Motion explains, in a fixed order**: leave, move, enter, draw links, ring what changed, then traffic. Two things never compete for the eye. The whole change stays under two seconds, and a new click starts from wherever things are.
- **The learner holds the controls.** Traffic can be paused; a play can be paused, stepped and replayed, never loops, its caption sits right under the picture (above it on a phone), and it waits while the picture is scrolled out of sight. For people who ask for less motion nothing moves by itself, and a play is stepped by hand.
- **No animation library.** The stage is SVG with one `requestAnimationFrame` loop, the same way the site that inspired this is built, so the page stays one small file. An artifact may load libraries from cdnjs or jsDelivr; the case for it is a subject that is truly spatial (molecules, geometry, orbits), where three.js earns its size. Boxes, arrows and dots do not need one.
- **Keyboard and screen reader.** Arrows change step, R replays, Space pauses, Ctrl K searches. Focus moves to the content on a new page and each step is announced.
- **Every state has an address** (`#lesson-3`, `#try-id`, `#plan`), so Back works.
- **Lists only list.** Details sit one click in.
- **A reading is work, not a link.** The step holds three states: read (the page to open is the one filled button), asked (one question at a time, the text gone), done (Next). It can be put off with one quiet link, and then waits on the Plan page. It never holds back an idea's progress until it has been tried.
- Calm over playful: adult learners read here for an hour. No mascots, streaks, confetti or points.

A new choice for every course goes in `DESIGN` in `assets/themes.js` with a default that leaves old courses as they were. A new block goes in `assets/shapes.js`. A new kind of scene needs four places: `resolve` in `geo.js` (carry it from step to step), `fillSlot` or `body` in `engine.js` (draw it), a check in `build.mjs`, a line in `schema.md`.

After a change, build every example and run `scripts/look.mjs` on each, one at a time.

In a language whose words are long or many (Vietnamese, German), look at the lesson title, the key hints under Next and the third metric first: they run out of room before anything else. With `lang: 'vi'` the build and the captions allow for a space between syllables.
