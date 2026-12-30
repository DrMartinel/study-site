---
name: study-site
description: Designs a curriculum for a topic (outcomes, ideas, lesson order, practice, review) and builds it as an interactive study site - short step-by-step lessons on an animated picture designed for that subject, live numbers, predict-first questions, sliders, exercises, spaced review and a cheatsheet - as one self-contained HTML page. Use this whenever the user wants to learn, study, understand or revise something in depth and a page would help - "teach me X", "help me grasp this paper/book/codebase", "make a course on Y", "plan a curriculum / syllabus / learning path for Z", "turn these notes into something I can study", "turn this document into a course", "create a course for this Google Doc", "help me prepare for this exam", "tạo khóa học", "soạn bài ôn thi", "a site like designed-to-scale" - even if they don't say "site" or "course". Also use it to add lessons to, or fix, a course made with it. Not for a quick question that a few paragraphs answer, or for slides and reports.
---

# Study site

You design a curriculum, then write it as data in one file, `course.js`. The page engine, the layout and the checks are already built, so spend your effort on what to teach, in what order, how the learner will show it, and what the subject should look like.

Needs Node 22 or newer, and Chrome or Chromium for the pictures. Nothing to install.

## Steps

0. **Look in `~/study-sites/`.** They may be asking to change or extend a course there (see *Changing a course later*). For a new one, a finished course there shows the depth and finish they expect: open one `src/` picture file and see how it is made. Take the standard from it, not the look.
1. **Settle the aim.** What should the learner be able to *do* after, what do they already know, how much time do they have, and how deep must it go? Take it from the conversation. If it is missing, assume a curious beginner to the topic and say so; ask, all at once, only what would change the whole course. Given a set of documents, make one course for each unit and start with the first, never one lesson for each (`references/curriculum.md`, *How much is one course?*). Write in the language the user studies in: the one they asked for, or that of their document. Set `lang`; the build lists any of the page's own words still to translate.
2. **List, then read.** Write down every question the material asks and every source it links to, before planning lessons: they become `covers` and `sources` in the curriculum. Read the whole source they gave you (a Google Docs or Drive link through the Drive or Docs connector, not the web page), the pages it links to, and what you find yourself, each from top to bottom. Note honestly what you read only in part or could not open. If it sets its own limits (exam questions, a chapter list, lecture notes), cover all of it and add nothing that would be marked wrong. For anything recent, disputed or numeric, look it up. A confident wrong lesson is worse than none. If the subject runs (code, a query, a formula), run it on the version the learner uses, in a throwaway folder, and take every number and claimed result from that. When a source belongs to someone else, explain the ideas in your own words with your own examples, credit it and link to it. Leave out names and details of private people found in it.
3. **Design the whole curriculum.** Read all of `references/curriculum.md` and work backwards: what it must answer and how deep, outcomes, the exercises that prove them, the ideas those need, what depends on what, what people wrongly believe first, then lessons, their order, and a sketch of each. Read sections 1 to 4 of `references/pictures.md` too: every lesson also lists its `pictures`, each with a role and the one sentence it must give. In `reading` say which section of a source the learner reads for this lesson and what the lesson leaves for it, or why there is none (*What will they read themselves?*). Put it in `course.js` as `curriculum`, with every lesson carrying `teaches`, `uses`, `plan`, `pictures` and `reading`, and no steps yet (`planned: true`). Check it:
   ```bash
   node <skill>/scripts/build.mjs course.js --plan
   ```
   Then attack it with the questions in *Attack the plan*; the script cannot. The one that matters most: is it thin? A plan with tidy titles and a chapter in every ten minutes passes at a glance and disappoints in use.
4. **Choose the design.** Read `references/design.md` and answer its five questions for *this* subject: what stands on the stage, what stays in view beside it, how the page is shared out, how it looks, what that gives up. Put the answer in `design`, with `why`, and in `cast` what each thing in the pictures looks like. Two courses should look alike only if their subjects are alike.
5. **Show the plan and wait** before writing a course of more than three lessons. `--plan plan.md` writes it as a page: give them that, and in the chat at most a screen: outcomes, modules and lessons in order, how deep, what they will read themselves and for how long, what the main things will look like, what you left out or could not read, which part you will write first, the design in a sentence, and the choice they are most likely to want otherwise. Smaller than that, or if they told you to just build it, carry on and say what you assumed. A document that fixes the contents does not fix the depth: show that plan too.
   If a plan is all they asked for, stop here.
6. **Write the lessons** in `course.js`: all of a small course, all of one whose contents their document fixes, or the first module of any other large one. The rest stay planned and show on the map. For more than six lessons, write the hardest one first, build it and look at it, and correct the plan before writing the others. In every lesson draw the `place` picture first and test it before the rest: all others stand on it. The planned `reading` becomes a step with `read` before the recap; open that section again when you write its questions. The planned `pictures` become `pic` on the steps; draw to the sentence (`references/pictures.md`, sections 5 and 6). Read `references/teaching.md` for how a lesson and a step are made, and `references/schema.md` for the format. Read the example nearest to your design (the table in `design.md`), for how things are written, not for how they should look.
   A long course is easier to write in parts: `src/1-….js`, `src/2-….js`, joined with `cat src/*.js > course.js`.
7. **Build and fix.**
   ```bash
   node <skill>/scripts/build.mjs course.js index.html
   ```
   `ERROR` stops the build. Each `check` line is a real flaw in most cases (overlapping boxes on a phone, a lesson that never asks anything): fix it, or know why it is fine.
8. **Look.** This opens every step and exercise at eight widths, light and dark, reports what is broken, and puts a picture of every step on a few sheets:
   ```bash
   node <skill>/scripts/look.mjs index.html <folder for the pictures>
   ```
   Then the pictures alone. `--cover` shows each with all text covered and keeps the planned sentences in a file apart: write down what each picture says before you open it. `--film` shows the course's own drawings as they move:
   ```bash
   node <skill>/scripts/look.mjs index.html <folder> --cover
   node <skill>/scripts/look.mjs index.html <folder> --film
   ```
   One course at a time; two at once slow each other down. Then look at every sheet yourself: did each picture give its sentence, is anything covered, tiny or empty? Redraw and look again; a caption does not save a picture. In the film: does each picture show the thing *happening*, do lines touch what they join, does anything cross a label? Watch one play run in a browser if you have one, because a still cannot show that a caption goes by too fast.
9. **Deliver.** Keep the course in a folder that lasts, `~/study-sites/<topic>/`, unless they have a place for it: `course.js` (and `src/`) and `index.html`. Create it as an artifact where you can, following that tool's own guide; it is private to them. If the tool refuses to read from that folder, copy `index.html` to your scratch folder and use that copy. Save the link in `artifact.txt` beside the course. Without artifacts, give them the file. Later changes are made in `course.js` and rebuilt, never in the HTML. Keep `id` the same across versions, or their progress is lost.
10. **Tell them how to use it**, in two or three lines: predict before reading, open the source when a lesson sends you there and answer with it closed, write the recap from memory, come back when Review shows a number. The Plan page shows which ideas are solid. Then offer the next module, or to quiz them in the chat on what they just did.

## Changing a course later

Work on the copy in `~/study-sites/<topic>/`. Update the artifact in `artifact.txt` rather than making a second one: read its current version first, as the tool asks.

Ask how the last part went, and change the plan before the lessons: drop what they already knew, add the idea they stumbled on, reorder. If they say it is too thin, do not lengthen the lessons: go back to `covers`, raise the depths, and plan again. Run `--plan`, then write the next module. Keep lesson ids, idea ids and the wording of questions already answered, because progress hangs on them.

## What makes it work

- **One picture per lesson.** Keep the same things in the same places and change one or two things a step. Whatever moved is the point of the step. Use `with` and `drop` rather than redrawing.
- **Every picture has one job and one sentence.** Place, mechanism, compare, amount, evidence, or no picture; and what the learner can say after looking (`references/pictures.md`). Decided in the plan, tested with the text covered.
- **Things, not boxes.** Each thing looks like itself, holds what it holds, and shows its state on itself. The parts stand still and are named before anything moves.
- **Blocks you know on sight.** Give each main block an `icon` and keep it, with its colour, through the whole course.
- **Numbers beside the picture.** Two to four figures that change as the story does. Check that they add up from step to step.
- **Motion where order matters.** Changes between steps animate by themselves. Where people get the order of events wrong, add a `play`: code line, travelling dot and figure move together, a caption at a time (`teaching.md`, Motion).
- **Ask before telling.** At least one `predict` a lesson, placed where intuition goes wrong. The page holds the old picture until they answer.
- **They read the source too.** The lesson raises the question, one section of the real text answers it, and questions with the page closed show whether it did. A paragraph that stays dark is a good thing to bring to the chat.
- **Things go wrong on purpose.** The best steps are failures the learner can see coming a second too late.
- **Wrong options are real mistakes** a sensible person makes, and each says why it fails.

If a scene does not explain anything, change the scene; do not decorate.

To change how the page itself behaves, read `references/interface.md` first. Whatever the design: no visible scrollbars, colours only from the theme, one next action, and the picture and Next always in reach.
