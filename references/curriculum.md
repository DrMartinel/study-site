# Designing the curriculum

Decide what will be learned, how deep, in what order, and how anyone would know, before writing a single step. It is cheap to move a lesson in a plan and expensive to move a written one.

The usual failure is not a wrong plan but a thin one: tidy titles, sound ideas, and a whole chapter squeezed into ten minutes. It passes at a glance and disappoints in use. So settle three things first: how much one course holds, what it must answer, and what you have read.

## 1. How much is one course?

One course is what a learner prepares for in one go: one talk, one exam, one paper, one job to be done.

- **One document with one aim**: one course.
- **A set of documents, a syllabus, a folder of chapters**: one course for *each* unit, not one lesson for each. Give the road through the set in a few lines, plan the first unit in full, and make the next one when they ask.
- **A field**: choose the slice that serves their aim, and say what the other slices are.

If time is short, cover fewer questions properly. Never cover all of them thinly.

## 2. What must it answer?

Make this list before you think of lessons. It goes in `covers`.

- **They gave you material that asks**: every question, exercise, goal and demo in it is a line, in its own words, none merged and none dropped. Include what a companion guide expects ("explain three in depth", "give a source", "60 minutes"): it says what *finished* looks like, and the course has to train for it.
- **Material that only tells**: turn its sections into the questions they answer.
- **Only a topic**: write the 8 to 20 questions someone who knows it can answer and a beginner cannot. Include the awkward ones: why not the obvious way, when does it fail, how would I notice.

Give each a depth:

| `depth` | The learner can | Takes about |
|---|---|---|
| `know` | say it correctly in a sentence | 2 minutes, a step or two |
| `explain` | say how it works inside, and why it is that way | 5 minutes, an idea of its own |
| `deep` | also say what the choice costs, how it fails, how to find out, and where it stops being true | 10 minutes or more, usually its own lesson |

The script adds these up and refuses a lesson that holds more than its minutes. Lowering a depth is allowed, but it is a decision the learner should hear about. What you drop goes in `left`, with the reason.

## 3. What did you read?

List every source in `sources` *before* reading, starting with each link the material gives, then what you find yourself. Then read. Update `read` as you go:

- `full`: from top to bottom. A search result, a summary or your memory is not reading.
- `part`: say in `note` which part. Right for a long manual, wrong for an article.
- `no`: say why (behind a login, gone). Tell the user; no idea may rest on it.

Prefer what the makers wrote (specification, manual, source, paper) to what others wrote about it. While reading, collect for each question: the mechanism, one number with its conditions, one failure that really happened, what surprised you, and where two sources disagree. Those become the lessons. If the material itself is out of date or wrong, note what changed and since when, and teach both.

Each idea names its sources in `from`. An idea without one is a guess.

## 4. Work backwards

1. **Learner.** Who, what they already know, how much time they have, why now. Write it down: every later choice leans on it.
2. **Outcomes.** 2 to 5 things they will be able to *do*, each with a verb you could watch: choose, predict, explain to someone, build, debug, estimate. "Understand caching" is not one. "Decide whether a cache would fix a slow page, and say how it goes stale" is.
3. **Evidence.** For each outcome, the exercise that would convince you. Design it now. If you cannot, the outcome is too vague. Plan one **capstone** that needs several ideas at once and names none of them.
4. **Ideas.** List what those exercises and `covers` demand, and nothing else. One idea is something you could ask one question about. For each write:
   - `needs`: the ideas without which it makes no sense. Only true dependencies, not "nice to know first".
   - `wrong`: what a sensible person believes before learning it. This is the most valuable line in the plan. It becomes the wrong options, the `predict` question and often the opening problem. Look for it in the source, in forum questions, in your own first guess.
   - `from`: the sources it rests on.
5. **Cut.** Drop every idea that no outcome and no question needs. Interesting extras become a `tip` or a cheatsheet card.
6. **Order.** Any order in which needs come first is possible. Among those, prefer: what pays off soonest; the concrete case before the general rule; the idea that many others need. Put two things people confuse side by side. The material's own order is for looking things up, seldom for learning.
7. **Lessons.** 1 to 4 new ideas each, 6 to 14 minutes. Group into modules of 2 to 5 lessons that each end in something the learner can do.
8. **Return.** An idea met once is forgotten. Each should come back in a later lesson (`uses`) and in Practice, mixed with others so that the learner has to work out which one applies.

## 5. Sketch each lesson

Three short lines per lesson, in `plan`, before any step is written. If you cannot fill them in, you have not read enough yet.

- `shape`: from the table.
- `case`: the one concrete thing it follows, with real names and numbers. "A web server" is not a case; "one `read()` of 4,096 bytes from a cold disk" is.
- `breaks`: what goes wrong in it, and how the learner would see that.

| Learning… | Shape | Chapters, roughly |
|---|---|---|
| Why something is the way it is (systems, history, science) | **chain**: each fix causes the next problem | problem, solution, tradeoff, problem, solution, recap |
| How to do something (maths, coding, grammar, tools) | **fade**: one worked in full, one with a gap, one alone | problem, example, example, yourturn, tradeoff, recap |
| Telling similar things apart (diagnosis, law, design choices) | **contrast**: the same case under two or three rules | setup, technique, technique, tradeoff, yourturn, recap |
| A relation between amounts (physics, money, statistics) | **explore**: guess, drag, explain, find where it breaks | problem, yourturn (`explore`), insight, tradeoff, recap |
| One particular source (paper, book, codebase) | **walk**: its question, its move, its evidence, its limits | problem, technique, insight, tradeoff, recap |

A `yourturn` step hands over the work: put a `predict` or an `explore` on it.

Then its pictures, in order, in `pictures`: for each a `role` and `say`, the sentence the learner can say after looking (`pictures.md`). Settle beside it, once for the course, what each thing looks like: `design.cast`. A lesson you cannot write these for is a lesson you cannot picture yet, and it will come out as boxes that move.

```js
pictures: [
  { role: 'place', say: 'With no key, each driver pin crosses the line and holds the plug.' },
  { role: 'mechanism', say: 'The key lifts every pair of pins until they meet on the line.', shows: 'the key slides in, the pins ride over it' },   // shows is optional
  { role: 'none' },
]
```

## 6. What will they read themselves?

You have read the sources; so far the learner has only read you. That is not enough for anyone who will be asked about them, and a good lesson makes it worse: it feels as if the reading were done. So most lessons send the learner to one section of a source, and test what only that section says.

Three phases, and they are the shape of the lesson:

1. **Before**: the lesson opens the problem, names the terms and makes them guess (`predict`). Not a summary of the text: a summary takes away the reason to read it.
2. **During**: one named section, with what to look for, and help ready for the paragraph where people get stuck: another picture, a tiny example.
3. **After**: the page closed, two or three questions that the lesson alone cannot answer. At least one is a case or a fault to which they apply it.

Plan it on the lesson, in `reading`:

```js
reading: { from: 'dynamo',                       // a source, or a list of two short ones
  part: 'Section 4.5, “Sloppy quorum”', minutes: 6,
  leaves: 'what happens to a write when its home is down',   // what the lesson leaves out on purpose
  hard: '“sloppy”: a strict majority is not needed',         // where most people stop
  check: 'Two of three homes are down. Is the write refused?' }
reading: { none: 'The work here is to run it, and no page shows your output.' }
```

- **Leave something out.** If the questions can be answered from the lesson, the reading is decoration. Good things to leave: the exceptions, the author's reasons, the second pattern, what the author admits.
- **A section, not a page.** 3 to 12 minutes, at about 170 words a minute for a hard text in a second language. Longer: split it over two lessons, as two halves of one article.
- **Only what you have read yourself**, that very section, from top to bottom, on the day you write the questions. A source marked `part` needs `checked: true` as your word that this section was in it.
- **Not everywhere.** A lesson whose source is weak, or whose work is to run or calculate something, gets `none` and the reason. A weak text costs more than it gives.
- Sources that the material itself puts under "start reading" come first.
- The minutes count: say the total, lessons and reading apart, when you show the plan.
- **Link, never copy.** The course says where to read and what to look for. The text stays where it is.

## 7. Attack the plan

`node build.mjs course.js --plan` prints the plan and checks it. It finds: questions without a lesson, crammed lessons, ideas that rest on something nobody read, an idea taught before what it needs, circles, ideas nobody teaches or asks about, ideas never met again, outcomes with no evidence, lessons that send nobody to a source and do not say why, and readings from something you have not read.

It cannot tell whether the plan is any good, so read it as its harshest user would. Fix what you find, then read it again.

- **Is it thin?** For three lessons picked from different modules, say out loud: what it is, how it works inside, why not the obvious way, when it breaks, how you would find out. If the plan answers only the first, it is a summary with pictures.
- **Could they get this from the material alone?** Name what the course adds. "It is shorter" is not enough.
- Take the hardest question in `covers` and one that a sceptical listener would ask next. Would the lessons carry them through both?
- Could someone pass the capstone without having learned anything here? Could they learn everything here and still fail it?
- Read the lesson titles in order. Do they tell a story to someone who knows nothing?
- For each lesson: what would be lost if it were gone?
- For each reading: could someone pass its questions from the lesson alone? Then leave more out, or drop the reading.
- Read only the picture sentences of a lesson, in order. Do they carry its argument alone? Do the parts stand still before anything moves?

## 8. Agree on it

`node build.mjs course.js --plan plan.md` also writes the plan as a page. Give them that, and in the chat no more than a screen: what they will be able to do, modules and lessons in order, how deep, what they will read themselves and how long it takes, what the main things will look like, what is left out, what you could not read, and the one or two choices they are most likely to want otherwise. Then wait. Changing this costs them a sentence now and an evening later.

Skip the wait only for three lessons or fewer, or when they told you to just build it. Then say what you assumed.

## By kind of topic

- **A field** (databases, macroeconomics): find the few ideas everything hangs on. Do not mirror a textbook's contents page.
- **A paper or book**: the outcomes are the arguments it makes and where they fail, not its chapters. Teach missing background as its own ideas.
- **A talk or seminar they will give**: `covers` is its questions, plus the demo, the discussion and the questions the room will ask. Practice is answering aloud, with a source.
- **A codebase**: follow one real request or command through it. Ideas are the decisions, and `wrong` is what a newcomer would change and break.
- **A language**: outcomes are situations. Each lesson: a few patterns, used at once. Vocabulary goes to drills.
- **An exam**: outcomes are its question types, weighted by marks. Practise in its format, against its clock: written answers take one `essay` for each question, marked against the points an examiner looks for. Let the lessons explain why each point holds and which ones hang together; let the essays do the memorising.

## Size

| They have | Plan | Write now |
|---|---|---|
| An evening | 1 module, 2 to 3 lessons | all of it |
| A week or two | 2 to 3 modules, 5 to 10 lessons | the first module |
| A month or more | 4 to 6 modules, 12 to 25 lessons | the first module |
| Material that fixes the contents | as many lessons as `covers` needs: 15 questions, three of them deep, took 18 lessons and 3 hours | all of it, hardest lesson first |

Beyond what you write now, put in lessons with `planned: true`: no steps, but title, summary, minutes, `teaches`, `uses`, `plan`, `pictures`, `reading`. The page shows them on the map, so the learner sees the road, and the checks hold for the whole plan. Write them after hearing how the first module went.

For more than six lessons, write the hardest one first, build it and look at it. If it came out thinner or longer than planned, change the plan, not only that lesson.

## In course.js

```js
curriculum: {
  learner: 'Writes web apps, has never run one under load. Two weeks, half an hour a day.',
  outcomes: [{ text: 'Find the part that limits a slow system', evidence: ['sale', 'limits/4'] }],   // exercise ids, or lesson/step with a predict or explore
  sources: {
    notes: { name: 'Their course notes', read: 'full' },
    dynamo: { name: 'Dynamo, 2007', url: 'https://…', read: 'part', note: 'sections 4 and 6' },
  },
  covers: [
    { ask: 'Why does a page get slow at 80% load?', depth: 'deep', at: 'limits' },      // lesson ids, lesson/step once written, exercises beside them
    { ask: 'What is a cache hit rate?', depth: 'know', at: ['copies', 'sums'] },
  ],
  left: [{ what: 'Cache protocols inside a CPU', why: 'nothing they will do needs them' }],
  ideas: {
    bottleneck: { name: 'One part sets the speed', needs: [], from: ['notes'], wrong: 'Any extra server helps' },
    cache: { name: 'Keep popular answers in memory', needs: ['bottleneck'], from: ['notes', 'dynamo'], wrong: 'Judge it by its hits' },
  },
  capstone: 'order-button',                       // an exercise id, or { planned: '…' } until it exists
}
```

On each lesson: `teaches: ['cache']`, `uses: ['bottleneck']`, `plan: { shape: 'chain', case: '…', breaks: '…' }`, `pictures: [{ role, say }]`, `reading: { from, part, minutes, leaves, hard, check }`; once written, `pic: { role, say }` on each step and a step with `read` instead (`reading: { none }` stays). On every `predict`, quiz question, drill question and exercise: `idea: 'cache'`, or a list. The page uses ideas to show progress, and to say what a lesson builds on.

`sources`, `covers`, `plan`, `pictures` and `reading` may be left out for three lessons or fewer; `pic` on the steps may not. All of `course.js` is readable inside the finished page, so keep private names and remarks out of the plan.
