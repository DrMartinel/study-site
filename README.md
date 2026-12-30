# study-site

A [Claude Code](https://claude.com/claude-code) skill that turns a topic, a document or a codebase into an interactive course: one HTML file with short lessons, a picture that moves, questions you answer before you are told, a section to read in the real source, exercises, and a review that brings back what you got wrong.

Every course gets a design made for its subject. These four come from the same engine:

![Four courses: insertion sort, a web request, the phases of the Moon, the water cycle in Vietnamese](docs/designs.jpg)

## Install

```bash
git clone https://github.com/DrMartinel/study-site.git ~/.claude/skills/study-site
```

It needs Node 22 or newer, and Chrome or Chromium for the step that checks the pictures. There is nothing else to install.

## Use

Ask in your own words, in any folder:

- "Teach me how DNS works"
- "Turn this document into a course, in Vietnamese, light colours"
- "Plan a course on linear algebra, and write the first module"
- "Add a lesson on indexes to my Django course"

Before writing anything longer than three lessons it shows you a plan and waits: what you will be able to do, which questions each lesson answers and how deep, what was read for it, what you will read yourself, and what is left out.

Courses are kept in `~/study-sites/<topic>/`, so you can come back and change one later.

## What a course is

One file of data, `course.js`. A script checks it and writes the page:

```bash
node scripts/build.mjs examples/insertion-sort.js sort.html   # check and build
node scripts/look.mjs sort.html pictures                      # open every step, report what is broken, photograph it
```

The build refuses a course that squeezes too many questions into one lesson, rests on a source nobody read, uses an idea before teaching it, has outcomes without an exercise, or has colours that are hard to read. It points out overlapping blocks, long captions, and quizzes whose right answer is always the longest.

| | |
|---|---|
| `SKILL.md` | the steps Claude follows |
| `references/` | how to plan a curriculum, choose a design, make pictures that explain, write a lesson; the format of `course.js` |
| `assets/` | the page: layout, drawing, colours, blocks, Vietnamese page words |
| `scripts/` | build and look |
| `examples/` | eight courses, each with a different design or purpose |

The pages use plain SVG and no libraries. Fonts load from Google Fonts, with system fonts as a fallback. Progress stays in the reader's browser.

## Thanks

The idea came from [Designed to Scale](https://designed-to-scale.vercel.app/) by Dilum Sanjaya, and from [Algo Lab](https://byte-sized-algorithms.vercel.app/) and [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/). No code, text or drawings were taken from them. `examples/designed-to-scale-guide.js` is a course about how the first one teaches.

## Licence

[MIT](LICENSE)
