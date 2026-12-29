// An algorithm: cells on a tray that pass each other, the code beside them, and a table of what the program knows.
// Read it for: kind 'slab' with cells and marks, board, design.code 'panel', the hatched paper look.
const say = list => list.map((v, i) => ({ v, tone: undefined, i }));
const row = (list, sorted, held, marks = []) => ({ nodes: { a: { x: 50, y: 50, kind: 'slab', label: 'the list', cells: say(list).map(c => ({ v: c.v, tone: c.v === held ? 'accent' : c.i < sorted ? 'good' : undefined })), marks: marks.map(([label, at]) => ({ label, at })) } } });
const code = { lines: ['def sort(a):', '    for i in range(1, len(a)):', '        x = a[i]', '        j = i', '        while j > 0 and a[j-1] > x:', '            a[j] = a[j-1]', '            j = j - 1', '        a[j] = x'] };
export default {
  id: 'insertion-sort', title: 'Insertion sort', lang: 'en', theme: 'ember',
  design: { why: 'The thing to watch is values changing places, so the stage is one tray of cells. A reader traces code and state together, so both stay in view. One orange accent marks the value in hand.', type: 'sans', blocks: 'hatch', ground: 'dots', code: 'panel', board: 'dock', mark: 'list' },
  description: 'Sort a list the way you sort cards in your hand, and see when that is fast.',
  curriculum: {
    learner: 'Can read a loop in Python. Ten minutes.',
    outcomes: [{ text: 'Trace an insertion sort by hand', evidence: ['trace', 'cards/3'] }, { text: 'Say which lists it sorts quickly', evidence: ['trace'] }],
    ideas: {
      front: { name: 'The front of the list is always sorted', wrong: 'Each value goes straight to its final place' },
      shift: { name: 'Bigger values shift right to open a gap', needs: ['front'], wrong: 'Two values swap and everything else stays' },
      order: { name: 'The cost depends on how mixed up the list is', needs: ['shift'], wrong: 'Five values always cost the same' },
    },
    capstone: { planned: 'Choose a sort for a log file that arrives almost in order' },
  },
  modules: [{ id: 'sorting', title: 'Sorting', lessons: [{
    id: 'cards', teaches: ['front', 'shift', 'order'], title: 'Like cards in a hand', summary: 'Take the next value, slide the bigger ones over, drop it in the gap.', minutes: 7,
    metrics: { looks: 'Comparisons', moves: 'Shifts' },
    goals: [{ text: 'What stays true after every round', step: 2 }, { text: 'When this sort is quick', step: 5 }],
    steps: [
      { short: 'A mixed hand', chapter: 'problem', pic: { role: 'place', say: 'Five values stand in a row, and none of them is sorted yet.' }, title: 'Five numbers in no order', body: ['You may compare two values and move one at a time. How would you do it with playing cards?'], metrics: { looks: 0, moves: 0 }, scene: { ...row([7, 3, 9, 2, 5], 1), code }, board: { title: 'What the program knows', rows: [['i', '–', 'the next value'], ['x', '–', 'in your hand'], ['sorted', { chips: [7] }]] } },
      { short: 'One round', chapter: 'technique', pic: { role: 'mechanism', say: 'One value is lifted out, larger ones slide right, and it drops into the gap.' }, title: 'Take one, make room, put it down', body: ['A list of one value is already sorted, so start with the second.', 'Pick up 3. The 7 is bigger, so it slides right, and 3 drops into the gap.'], callout: { kind: 'idea', text: 'After each round the front part is sorted. It may still change later.' }, metrics: { looks: 0, moves: 0 }, scene: { ...row([7, 3, 9, 2, 5], 1), code }, play: [
        { say: 'Pick up the second value, 3.', hi: [2, 3, 4], with: row([7, 3, 9, 2, 5], 1, 3, [['i', 1]]), board: [['i', 1, 'the next value'], ['x', 3, 'in your hand']] },
        { say: '7 is bigger than 3, so 7 slides right.', hi: [5, 6, 7], with: row([3, 7, 9, 2, 5], 1, 3, [['j', 0]]), metrics: { looks: 1, moves: 1 } },
        { say: 'Nothing is left to compare. 3 goes down.', hi: [8], with: row([3, 7, 9, 2, 5], 2), board: [['x', '–', 'in your hand'], ['sorted', { chips: [3, 7] }]] },
      ] },
      { short: 'A long slide', chapter: 'yourturn', pic: { role: 'mechanism', say: 'A small value has to pass every larger one.' }, title: 'A small value travels far', body: ['9 is already in place, and one comparison shows it.', 'Then 2 has to pass 9, 7 and 3: three comparisons and three shifts for one value.'], predict: { idea: 'shift', q: 'The front is 3, 7, 9 and you pick up 2. How many values must slide?', options: ['One: it swaps with 3', 'Two: 7 and 9', 'All three of them'], answer: 2, why: 'Each value bigger than 2 has to move one place to open the gap at the front.' }, metrics: { looks: 1, moves: 1 }, scene: { ...row([3, 7, 9, 2, 5], 2), code }, play: [
        { say: 'Pick up 9. 7 is smaller, so 9 stays.', hi: [3, 5, 8], with: row([3, 7, 9, 2, 5], 2, 9, [['i', 2]]), metrics: { looks: 2 }, board: [['i', 2, 'the next value'], ['x', 9, 'in your hand'], ['sorted', { chips: [3, 7, 9] }]] },
        { say: 'Pick up 2.', hi: [3, 4], with: row([3, 7, 9, 2, 5], 3, 2, [['i', 3]]), board: [['i', 3, 'the next value'], ['x', 2, 'in your hand']] },
        { say: '9, 7 and 3 are all bigger, so all three slide.', hi: [5, 6, 7], with: row([2, 3, 7, 9, 5], 3, 2, [['j', 0]]), metrics: { looks: 5, moves: 4 } },
        { say: '2 goes down at the front.', hi: [8], with: row([2, 3, 7, 9, 5], 4), board: [['x', '–', 'in your hand'], ['sorted', { chips: [2, 3, 7, 9] }]] },
      ] },
      { short: 'The last one', chapter: 'solution', pic: { role: 'mechanism', say: '5 stops at the first value that is smaller.' }, title: '5 stops halfway', body: ['9 and 7 slide. 3 is smaller, so the loop stops there and never looks at 2.', 'Eight comparisons and six shifts for the whole list.'], metrics: { looks: 5, moves: 4 }, scene: { ...row([2, 3, 7, 9, 5], 4), code }, play: [
        { say: 'Pick up 5, the last value.', hi: [3, 4], with: row([2, 3, 7, 9, 5], 4, 5, [['i', 4]]), board: [['i', 4, 'the next value'], ['x', 5, 'in your hand']] },
        { say: '9 and 7 slide right.', hi: [5, 6, 7], with: row([2, 3, 5, 7, 9], 4, 5, [['j', 2]]), metrics: { looks: 7, moves: 6 } },
        { say: '3 is smaller than 5, so stop here.', hi: [5, 8], with: row([2, 3, 5, 7, 9], 5), metrics: { looks: 8 }, board: [['x', '–', 'in your hand'], ['sorted', { chips: [2, 3, 5, 7, 9] }]] },
      ] },
      { short: 'The order matters', chapter: 'tradeoff', pic: { role: 'amount', say: 'The same five values cost 4 or 10 comparisons, depending on their order.' }, title: 'The same five values can cost 4 or 10', body: ['In order already: one comparison each, and nothing moves. Backwards: every value passes all the ones before it.', 'Double a backwards list and the work grows about four times.'], metrics: { looks: '4 to 10', moves: '0 to 10' }, scene: { bars: { title: 'Comparisons for five values', items: [{ label: 'Already sorted', value: 4, tone: 'good' }, { label: 'Our list', value: 8 }, { label: 'Backwards', value: 10, tone: 'bad' }] } } },
      { short: 'Recap', chapter: 'recap', pic: { role: 'none' }, title: 'What to keep', takeaways: ['After each round the <b>front</b> is sorted.', 'Bigger values <b>shift right</b> to open a gap.', 'It is quick for lists that are <b>short or nearly sorted</b>.'], metrics: { looks: 8, moves: 6 }, scene: row([2, 3, 5, 7, 9], 5) },
    ],
  }] }],
  practice: [{ id: 'trace', kind: 'quiz', title: 'Trace it', blurb: 'Three questions from memory.', minutes: 2, questions: [
    { idea: 'front', q: 'After two rounds on 8, 4, 6, 1, what does the list look like?', options: ['4, 6, 8, 1', '1, 4, 6, 8', '4, 8, 6, 1'], answer: 0, why: 'Two rounds place 4 and then 6. The 1 has not been touched.', see: 'cards/2' },
    { idea: 'shift', q: 'The front is 2, 5, 8 and you pick up 6. What moves?', options: ['5 and 8 both slide right', 'Only 8 slides right', '6 and 2 change places'], answer: 1, why: '8 is bigger than 6, and 5 is not, so the loop stops at 5.', see: 'cards/4' },
    { idea: 'order', q: 'Which list of 1,000 values does this sort finish first?', options: ['One in backwards order', 'One in random order', 'One with a single value out of place'], answer: 2, why: 'Almost every value needs one comparison and no shift.', see: 'cards/5' },
  ] }],
  sheet: [{ title: 'Insertion sort', cards: [{ title: 'One round', list: ['Pick up the next value', 'Slide every bigger one right', 'Put it down in the gap'], see: 'cards/2' }, { title: 'Cost for n values', rows: [['Sorted already', 'n − 1 comparisons'], ['Backwards', 'n(n − 1) / 2']], see: 'cards/5' }] }],
};
