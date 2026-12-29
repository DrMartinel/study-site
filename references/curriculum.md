# Designing the curriculum

Decide what will be learned, in what order, and how anyone would know, before writing a single step. It is cheap to move a lesson in a plan and expensive to move a written one.

## Work backwards

1. **Learner.** Who, what they already know, how much time they have, why now. Write it down: every later choice leans on it.
2. **Outcomes.** 2 to 5 things they will be able to *do*, each with a verb you could watch: choose, predict, explain to someone, build, debug, estimate. "Understand caching" is not one. "Decide whether a cache would fix a slow page, and say how it goes stale" is.
3. **Evidence.** For each outcome, the exercise that would convince you. Design it now. If you cannot, the outcome is too vague. Plan one **capstone** that needs several ideas at once and names none of them.
4. **Ideas.** List what those exercises demand, and nothing else. One idea is something you could ask one question about. For each write:
   - `needs`: the ideas without which it makes no sense. Only true dependencies, not "nice to know first".
   - `wrong`: what a sensible person believes before learning it. This is the most valuable line in the plan. It becomes the wrong options, the `predict` question and often the opening problem. Look for it in the source, in forum questions, in your own first guess.
5. **Cut.** Drop every idea no outcome needs. Interesting extras become a `tip` or a cheatsheet card. A course is made good by what is missing.
6. **Order.** Any order in which needs come first is possible. Among those, prefer: what pays off soonest; the concrete case before the general rule; the idea that many others need. Put two things people confuse side by side.
7. **Lessons.** 1 to 4 new ideas each, 6 to 14 minutes, one running case. Group into modules of 2 to 5 lessons that each end in something the learner can do.
8. **Return.** An idea met once is forgotten. Each should come back in a later lesson (`uses`) and in Practice, mixed with others so that the learner has to work out which one applies.

## Choose a shape for each lesson

Not every lesson is a chain of problems. Pick by what kind of thing is being learned:

| Learning… | Shape | Chapters, roughly |
|---|---|---|
| Why something is the way it is (systems, history, science) | **Chain**: each fix causes the next problem | problem, solution, tradeoff, problem, solution, recap |
| How to do something (maths, coding, grammar, tools) | **Fade**: one worked in full, one with a gap, one alone | problem, example, example, yourturn, tradeoff, recap |
| Telling similar things apart (diagnosis, law, design choices) | **Contrast**: the same case under two or three rules | setup, technique, technique, tradeoff, yourturn, recap |
| A relation between amounts (physics, money, statistics) | **Explore**: guess, drag, explain, find where it breaks | problem, yourturn (`explore`), insight, tradeoff, recap |
| One particular source (paper, book, codebase) | **Walk**: its question, its move, its evidence, its limits | problem, technique, insight, tradeoff, recap |

A `yourturn` step hands over the work: put a `predict` or an `explore` on it.

## By kind of topic

- **A field** (databases, macroeconomics): find the few ideas everything hangs on. Do not mirror a textbook's contents page.
- **A paper or book**: the outcomes are the arguments it makes and where they fail, not its chapters. Teach missing background as its own ideas.
- **A codebase**: follow one real request or command through it. Ideas are the decisions, and `wrong` is what a newcomer would change and break.
- **A language**: outcomes are situations. Each lesson: a few patterns, used at once. Vocabulary goes to drills.
- **An exam**: outcomes are its question types, weighted by marks. Practise in its format, against its clock: written answers take one `essay` for each question, marked against the points an examiner looks for. Let the lessons explain why each point holds and which ones hang together; let the essays do the memorising.

## Size

| They have | Plan | Write now |
|---|---|---|
| An evening | 1 module, 2 to 3 lessons | all of it |
| A week or two | 2 to 3 modules, 5 to 10 lessons | the first module |
| A month or more | 4 to 6 modules, 12 to 25 lessons | the first module |

Beyond what you write now, put in lessons with `planned: true`: no steps, but title, summary, minutes, `teaches`, `uses`. The page shows them on the map, so the learner sees the road, and the checks hold for the whole plan. Write them after hearing how the first module went.

## In course.js

```js
curriculum: {
  learner: 'Writes web apps, has never run one under load. Two weeks, half an hour a day.',
  outcomes: [{ text: 'Find the part that limits a slow system', evidence: ['sale', 'limits/4'] }],   // exercise ids, or lesson/step with a predict or explore
  ideas: {
    bottleneck: { name: 'One part sets the speed', needs: [], wrong: 'Any extra server helps' },
    cache: { name: 'Keep popular answers in memory', needs: ['bottleneck'], wrong: 'Judge it by its hits' },
  },
  capstone: 'order-button',                       // an exercise id, or { planned: '…' } until it exists
}
```

On each lesson: `teaches: ['cache']`, `uses: ['bottleneck']`. On every `predict`, quiz question, drill question and exercise: `idea: 'cache'`, or a list. The page uses these to show progress by idea, and to say what a lesson builds on.

`node build.mjs course.js --plan` prints the plan and checks it, before any step is written. It finds: an idea taught before what it needs, circles, ideas nobody teaches or asks about, ideas never met again, outcomes with no evidence, crowded lessons, minutes that do not match the text.

It cannot tell whether the plan is any good. Ask yourself:
- Could someone pass the capstone without having learned anything here? Could they learn everything here and still fail it?
- Read the lesson titles in order. Do they tell a story to someone who knows nothing?
- For each lesson: what would be lost if it were gone?
