# Teaching notes

How to make one lesson. For what to teach and in what order, see `curriculum.md`.

Drawn from a close look at designed-to-scale.vercel.app (40 lessons, 445 steps, by Dilum Sanjaya), plus what that site leaves out.

## What the site does well

| It does this | Because |
|---|---|
| Opens every lesson with a problem or a setting, never a definition | A definition means nothing until you need it |
| Labels each step (problem, technique, solution, trade-off, insight, recap) | The labels read in a row are the argument |
| Keeps one diagram and changes it slightly | Attention goes to the change |
| Updates figures at every step | "Faster" gets a size |
| About 11 steps a lesson, 10 to 14 minutes, one idea a step | Each step fits in the head at once |
| Follows the clean idea with cases: the slow query, the celebrity, the crash at 3 a.m. | Edge cases are where understanding is tested |
| Shows the result of a wrong choice in Practice | You learn why it fails, not only that it does |
| Asks what to leave out at each size in Blueprints | Judgement is knowing what you do not need yet |
| Links every card back to the step that taught it | Forgetting costs one click |

## What it leaves out, and this skill adds

- **Its lessons ask nothing.** Reading on feels like learning. Use `predict` inside lessons.
- **It never brings anything back.** Missed and answered questions return in Review on a widening schedule. You get this free by writing questions.
- **It does the summing up for you.** The recap here asks the learner to write first, then shows the takeaways.

## Planning a lesson

1. Write the last step first: 3 to 5 takeaways, each something the learner can use.
2. Pick one concrete case and keep it all lesson: one shop, one patient, one sentence.
3. Pick a shape: chain, fade, contrast, explore or walk (`curriculum.md`). Write it as one line. Test: could step 5 come before step 3 without anyone noticing? Then it is a list.
4. For a chain: problem, naive fix, why it fails, better fix, its price, one or two hard cases, recap.
5. Give each step's picture its role and its sentence (`pictures.md`). Text and picture make the same point; if they make two, split the step.
6. Put `predict` where the idea's `wrong` belief would mislead them, `explore` on the relation that is easiest to feel by dragging.

## Writing a step

- Two short paragraphs, 30 to 70 words. The title states the point ("Copies do nothing for writes"), not the topic ("Replication").
- Everyday words first, then the term in bold once they need it.
- Say what to look at in the picture, in the words that are written in it.
- Numbers small enough to check in the head.
- `callout`: `idea` for the general rule, `warn` for the trap, `tip` for useful extras, `next` for the link to what follows. Not on every step.

## Motion

Motion is for what a still picture cannot say: order, direction, waiting, who took turns, what got lost. The page already does the common part: old boxes leave, the rest glide, new ones drop in, links draw themselves, changed boxes get a ring, figures count to their new value, and only then does traffic start. You get that by keeping node ids the same from step to step and changing little.

What should move, and how, follows from the verb in the picture's sentence: `pictures.md`, *Motion has a grammar*. A picture you drew yourself gets only the glide for free; give it an act of its own with `k.act()`, or a play.

Choose the lightest thing that shows the idea:

| The idea is | Use |
|---|---|
| One thing was added, removed or moved | the next `scene`, with `with` |
| A steady state: busy, idle, shared out, failing now and then | `flows`, with turns, weights, `fail` or `kinds` |
| How one number drives another | `explore` |
| Things happening **in an order**, above all code and what it causes, or two actors getting in each other's way | `play` |

- Give a lesson one to three plays, at the steps where people get the order wrong. A play on every step makes the learner sit and wait.
- Best after a `predict`: they commit first, then watch whether they were right.
- One change a moment. Move the code line, the dot and the figure together, since seeing them at the same time is the point.
- 3 to 7 moments, under about 30 seconds in all. The body text must still make sense to someone who never pressed Play.
- Label the dot when what it carries matters ("customer 3?"), not when every dot is alike.

## The reading

The step before the recap, in most lessons (`curriculum.md`, section 6; `schema.md`, Reading).

- `body` gives a reason to open the page: the objection it answers, the number behind the claim, the author who admits something. Not what it says.
- `look` holds questions, not topics. "Why is replacing the lost server the weaker plan, even if it works?" makes them read; "static stability" does not.
- `stuck`: read the section as someone who knows only this lesson, and note where you had to read twice. Explain that with something from daily life or with three numbers, never with the same words again.
- `ask`: one question on what the text says that the lesson did not, one that applies it to a new case or a fault. Never ask for a word or a date. Try each on the lesson alone: if it can be answered, change it.
- `why` tells what the page says, in your own words, so that somebody who put the reading off still learns it.

## Questions

- Ask for a consequence or a choice, not a word. "What load does it see?" beats "What is a retry storm?"
- Tag it with the idea it tests. If you cannot name one you have taught, the question does not belong.
- Three options are enough, one of them the idea's `wrong` belief. Keep the right one no longer than the others.
- `why` explains the reason, not "B is correct because it is B".
- In a final quiz mix lessons and don't say which one each comes from: choosing the idea is half the skill.
- Drills suit anything with sums. New numbers each round, a tolerance that matches how exact the answer needs to be, and the working shown.
