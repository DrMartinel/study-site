// The smallest complete course: one lesson, every kind of scene (code, bars, nodes, line), a play, one drill.
const NUMS = [3, 8, 12, 19, 24, 31, 40, 52];
// one row, so that "in order" and "half" can be seen
const row = (lo, hi, mid) => ({ nodes: { list: { x: 100, y: 50, kind: 'slab', label: 'the sorted list', cells: NUMS.map((v, i) => ({ v, off: i < lo || i > hi, tone: i === mid ? 'accent' : undefined })), marks: mid < 0 ? [] : [{ label: 'look here', at: mid }] } } });
export default {
  id: 'binary-search', title: 'Binary search', lang: 'en',
  design: { why: 'A small course that shows every plain kind of scene, so it keeps the default workshop look.' },
  description: 'Why a sorted list of a million names takes twenty looks, and what you give up to get there.',
  curriculum: {
    learner: 'Has written a loop, has not compared algorithms. One evening.',
    outcomes: [{ text: 'Trace a halving search by hand', evidence: ['trace', 'halving/3'] }, { text: 'Say when sorting first is worth it', evidence: ['trace'] }],
    ideas: {
      half: { name: 'A look at sorted data rules out half', wrong: 'A look tells you about one slot' },
      growth: { name: 'Doubling the list adds one look', needs: ['half'], wrong: 'Twice the data, twice the work' },
      price: { name: 'Sorted order has to be paid for', needs: ['half'], wrong: 'The faster search is always the better choice' },
    },
    capstone: { planned: 'Choose how to store a phone book that changes every minute' },
  },
  modules: [{ id: 'search', title: 'Finding things', lessons: [{
    id: 'halving', teaches: ['half', 'growth', 'price'], title: 'Throw away half', summary: 'Each look at a sorted list can rule out half of what is left.', minutes: 8,
    metrics: { left: 'Still possible', looks: 'Looks so far' },
    goals: [{ text: 'Why sorting makes searching cheap', step: 3 }, { text: 'How looks grow with size', step: 5 }],
    steps: [
      { short: 'The hunt', chapter: 'problem', pic: { role: 'place', say: 'Eight values stand in order, and 31 is one of them.' }, title: 'Is 31 in the list?', body: ['Eight numbers, and you may turn over one at a time. Reading from the left finds 31 on the sixth look. With a million numbers that could be a million looks.'], metrics: { left: 8, looks: 0 }, scene: row(0, 7, -1) },
      { short: 'Look in the middle', chapter: 'technique', pic: { role: 'mechanism', say: 'One look in the middle rules out half of the list.' }, title: 'Look in the middle first', body: ['Slot 3 holds 19. The list is sorted, and 31 is bigger than 19, so 31 cannot be in slots 0 to 3.', 'One look, and half the list is gone.'], metrics: { left: 4, looks: 1 }, scene: row(4, 7, 3) },
      { short: 'Again', chapter: 'solution', pic: { role: 'mechanism', say: 'Each further look halves what is left.' }, title: 'Do it again with what is left', body: ['Slot 5 is the middle of 4 to 7, and it holds 31. Found on the second look.'], callout: { kind: 'idea', text: 'Sorting is what makes a look worth half the list. In a jumbled list a look tells you about one slot only.' }, predict: { idea: 'half', q: 'Slots 4 to 7 are left. Which one do you look at next?', options: ['Slot 4, the first one left', 'Slot 5, near the middle', 'Slot 7, the last one'], answer: 1, why: 'The middle rules out the most, whichever way the comparison goes.' }, metrics: { left: [1, 'good'], looks: 2 }, scene: row(4, 7, 5) },
      { short: 'The code', chapter: 'technique', pic: { role: 'mechanism', say: 'The code moves one border past the middle on every turn.' }, title: 'The same thing in code', body: ['Two markers hold the part still in play. Each turn moves one of them past the middle.'], callout: { kind: 'warn', text: 'Write <code>lo = mid</code> in place of <code>mid + 1</code> and the loop can run forever: with two slots left, nothing moves.' }, metrics: { left: 8, looks: 0 }, scene: { ...row(0, 7, -1), code: { lines: ['def find(a, x):', '    lo, hi = 0, len(a) - 1', '    while lo <= hi:', '        mid = (lo + hi) // 2', '        if a[mid] == x: return mid', '        if a[mid] < x:  lo = mid + 1', '        else:           hi = mid - 1', '    return -1'] } }, play: [
        { say: 'All eight slots are in play: lo is 0, hi is 7.', hi: [2] },
        { say: 'The middle of 0 and 7 is slot 3. It holds 19, too small.', hi: [4, 6], with: row(0, 7, 3), metrics: { looks: 1 } },
        { say: 'So lo moves past it, and half the list drops out.', hi: [6], with: row(4, 7, -1), metrics: { left: 4 } },
        { say: 'The middle of 4 and 7 is slot 5. It holds 31.', hi: [4, 5], with: row(4, 7, 5), metrics: { left: [1, 'good'], looks: 2 } },
      ] },
      { short: 'Growth', chapter: 'insight', pic: { role: 'amount', say: 'A list twice as long costs one more look, not twice as many.' }, title: 'Doubling the list costs one more look', body: ['Drag the size and compare. The sorted search barely moves, because every doubling is undone by one more halving.'], explore: { inputs: [{ id: 'p', label: 'Items in the list', min: 3, max: 20, value: 10, show: p => (2 ** p).toLocaleString('en') }], run: ({ p }) => ({ metrics: { left: (2 ** p).toLocaleString('en'), looks: [p + 1, 'good'] }, scene: { bars: { title: 'Most looks you could need', items: [{ label: 'One by one', value: 2 ** p, text: (2 ** p).toLocaleString('en'), tone: 'bad' }, { label: 'Halving', value: p + 1, tone: 'good' }] } } }) }, scene: { bars: { title: 'Most looks you could need', items: [{ label: 'One by one', value: 1024, tone: 'bad' }, { label: 'Halving', value: 11, tone: 'good' }] } } },
      { short: 'The price', chapter: 'tradeoff', pic: { role: 'amount', say: 'Sorting first pays off only after about 20 searches.' }, title: 'Someone has to keep it sorted', body: ['Every insert must land in the right place, and in an array that means shifting everything after it. For one search of a jumbled list, reading straight through is cheaper than sorting first.'], metrics: { left: '–', looks: '–' }, scene: { line: { title: 'Total work for a list of 1,000 items', x: 'searches done', y: 'thousand looks', fx: v => Math.round(v), fy: v => Math.round(v), series: [{ label: 'one by one', tone: 'bad', points: [[0, 0], [40, 20]] }, { label: 'sort, then halve', tone: 'good', points: [[0, 10], [40, 10.4]] }] } } },
      { short: 'Recap', chapter: 'recap', pic: { role: 'none' }, title: 'What to keep', takeaways: ['Sorted order lets one look rule out <b>half</b> of what is left.', 'A million items need about <b>20</b> looks.', 'You pay by keeping the list sorted, so it suits lists that are <b>searched often and changed rarely</b>.'], metrics: { left: 1, looks: 2 }, scene: row(4, 7, 5) },
    ],
  }] }],
  practice: [{ id: 'trace', kind: 'quiz', title: 'Trace it, choose it', blurb: 'Three questions, no page to look at.', minutes: 2, questions: [
    { idea: 'half', q: 'A sorted list holds 2, 5, 9, 14, 20. You look for 14, starting in the middle. What do you see first?', options: ['2', '9', '14'], answer: 1, why: 'The middle of five is the third, 9. It is too small, so 2, 5 and 9 are out.', see: 'halving/2' },
    { idea: 'growth', q: 'Your list grows from 1 million to 2 million. The most looks you need goes from 20 to…', options: ['21', '30', '40'], answer: 0, why: 'One extra look undoes the doubling.', see: 'halving/5' },
    { idea: 'price', q: 'You get a jumbled list and must find one name, once. What is quickest?', options: ['Sort it, then halve', 'Read straight through', 'Sort half of it'], answer: 1, why: 'Sorting touches every item many times. Reading through touches each once at most.', see: 'halving/6' },
  ] }, { id: 'looks', kind: 'drill', title: 'How many looks?', blurb: 'Three list sizes, new every round.', minutes: 2, see: 'halving/5', rule: 'Give the most looks a halving search could need.', handy: ['1,000 is about 2<sup>10</sup>', '1,000,000 is about 2<sup>20</sup>'], round: () => [5, 10, 20].map(b => { const p = b + Math.floor(Math.random() * 4); return { idea: 'growth', q: `A sorted list of ${(2 ** p - 1).toLocaleString('en')} items`, unit: 'looks', answer: p, working: `${(2 ** p - 1).toLocaleString('en')} is 2<sup>${p}</sup> − 1, and each look halves it.` } }) }],
  sheet: [{ title: 'Binary search', cards: [{ title: 'When to use it', list: ['The list is sorted', 'You can jump to any position', 'You search far more than you insert'], see: 'halving/6' }, { title: 'Most looks', rows: [['1,000 items', '10'], ['1 million', '20'], ['1 billion', '30']], see: 'halving/5' }] }],
};
