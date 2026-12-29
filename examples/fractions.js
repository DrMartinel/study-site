// A flat picture that acts: pieces are cut, then fly down one by one and are counted. Nothing is solid, because lengths must be compared.
// Read it for: draws with k.act, k.turn, k.hop, k.rect and k.text; a drawing that fits a phone and a low stage; a drill.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const add = (a, b) => { const n = a[1] * b[1] / gcd(a[1], b[1]); return { a, b, n } };
const at = (a, b, o) => ({ ...add(a, b), cut: 0, sum: 0, ...o });
export default {
  id: 'fractions', title: 'Adding fractions', lang: 'en', theme: 'harbor', look: 'light',
  design: { why: 'The mistake is adding pieces of different sizes, so size must be seen: two strips of the same length over a third that fills up. Flat, because lengths are compared. The picture is a strip of paper being cut, so the ground is plain.', type: 'sans', ground: 'plain', mark: 'layers' },
  description: 'Why the bottoms must match before the tops are added, seen on strips of paper.',
  draws: {
    // cut: 0 to 1, the strips cut into n equal pieces; sum: 0 to 1, the pieces brought down
    strips: ({ a, b, n, cut, sum, wrong = 0 }, k) => {
      const P = k.phone, L = P ? 40 : 90, x = L, w = k.W - L - (P ? 10 : 90), row = k.H / 3, h = Math.min(row * .52, 54), y = i => row * (i + .5) - h / 2, act = cut > .5 ? k.act(sum > .5 ? 5.4 : 2.6, 2) : 1;
      const cutting = cut * (sum > .5 ? 1 : k.ease(k.part(act, 0, .8))), count = [a, b].map(([t, d]) => t * n / d), all = count[0] + count[1], air = []; let s = '', down = 0;
      [a, b].forEach(([top, d], i) => {
        const q = i ? 'alt' : 'main';
        s += k.text(L / 2, y(i) + h / 2, `${top}/${d}`, L, { size: P ? 15 : 18, bold: true, tone: q });
        for (let j = 0; j < d; j++) s += k.rect(x + w * j / d, y(i), w / d, h, { tone: j < top ? q : 'rule', fill: j < top ? 34 : 0, r: 0 });
        // the new cuts run down the strip
        if (cutting > 0) for (let j = 1; j < n; j++) if (j % (n / d)) s += `<path d="M${x + w * j / n} ${y(i)}v${h * cutting}" stroke="${k.c(j / n < top / d ? q : 'rule')}" stroke-width="1.8" stroke-dasharray="4 3"/>`;
        // each piece takes its turn on the way down, and stays the same length
        for (let j = 0; j < count[i]; j++) { const no = i ? count[0] + j : j, f = sum * (act >= 1 ? 1 : k.ease(k.turn(act, no, all, .6))); if (f < .01) continue; const [X, Y] = k.hop([x + w * j / n, y(i)], [x + w * no / n, y(2)], f, 0), piece = k.rect(X, Y, w / n, h, { tone: q, fill: 48, r: 0 }); if (f < 1) air.push(piece); else { s += piece; down++ } }
      });
      s = k.rect(x, y(2), w, h, { tone: 'rule', fill: 0, r: 0, dash: true }) + s;
      // the old habit beside it: as many pieces, each only half as long
      if (wrong > .02) for (let j = 0; j < all; j++) s += k.rect(x + w * j / (2 * n), y(2) + h * .62, w / (2 * n), h * .38, { tone: 'bad', fill: 100, line: 'panel', r: 0, o: wrong });
      if (wrong > .5) s += k.text(x + w * all / (2 * n) + 8, y(2) + h * .81, `${all}/${2 * n}`, 60, { size: P ? 13 : 15, bold: true, anchor: 'start', tone: 'ink' });
      return s + air.join('') + k.text(L / 2, y(2) + h / 2, down ? `${down}/${n}` : '?', L, { size: P ? 15 : 18, bold: true, tone: sum > .5 && down === all ? 'good' : 'dim' });
    },
  },
  curriculum: {
    learner: 'Can read a fraction, but adds tops and bottoms. Ten minutes.',
    outcomes: [{ text: 'Add two fractions with different bottoms', evidence: ['sums'] }, { text: 'Say why 1/2 + 1/3 is not 2/5', evidence: ['why', 'strips/2'] }],
    ideas: {
      size: { name: 'Only pieces of one size can be counted together', wrong: 'Add the tops, add the bottoms' },
      cut: { name: 'Cutting finer does not change how much there is', needs: ['size'], wrong: 'More pieces means more paper' },
      count: { name: 'Same bottoms: count the tops', needs: ['cut'], wrong: 'The bottoms are added too' },
    },
    capstone: { planned: 'Scale a recipe for three people from one for four' },
  },
  modules: [{ id: 'm', title: 'Pieces of one size', lessons: [{
    id: 'strips', teaches: ['size', 'cut', 'count'], title: 'One half and one third', summary: 'Two strips of paper, cut until the pieces match.', minutes: 6,
    metrics: { size: 'Size of a piece', total: 'Together' },
    goals: [{ text: 'Why the bottoms must match', step: 2 }, { text: 'How to make them match', step: 3 }],
    steps: [
      { short: 'How much?', chapter: 'problem', pic: { role: 'place', say: 'Two strips are equally long: one has a half shaded, the other a third.' }, title: 'Half a strip and a third of a strip', body: ['Both strips are equally long. We have <b>one half</b> of the first and <b>one third</b> of the second.', 'How much of a whole strip is that together?'], metrics: { size: 'two sizes', total: '?' }, scene: { draw: 'strips', data: at([1, 2], [1, 3], { alt: 'Two strips, one with a half shaded and one with a third; the strip for the answer is empty' }) } },
      { short: 'Two sizes', chapter: 'yourturn', pic: { role: 'compare', say: 'The two shaded pieces are not the same size.' }, title: 'It is more than a half, so it is not 2/5', body: ['We started with a half and added something, so the answer must be more than a half. But 2/5 is <b>less</b> than a half.', 'The two pieces have different sizes. Counting them as “two pieces” says nothing about how much paper there is.'], predict: { idea: 'size', q: 'Someone answers 2/5. What gives the mistake away?', options: ['2/5 is less than the half we began with', 'Fifths are too hard to cut by hand', 'The top should have been three'], answer: 0, why: 'Adding cannot make the amount smaller, and 2/5 is less than 1/2.' }, metrics: { size: 'two sizes', total: 'over 1/2' }, scene: { with: { data: { alt: 'The same two strips, their shaded pieces of different length' } } } },
      { short: 'Cut finer', chapter: 'technique', pic: { role: 'mechanism', say: 'Cutting finer changes the number of pieces, not the shaded length.' }, title: 'Cut both strips into sixths', body: ['Six can be shared out by 2 and by 3, so both strips can be cut into sixths. The shaded part keeps its length.', 'One half is now <b>3/6</b>, and one third is <b>2/6</b>.'], metrics: { size: ['1/6', 'good'], total: '?' }, scene: { with: { data: { cut: 1, alt: 'Both strips cut into six equal pieces, three and two of them shaded' } } } },
      { short: 'Count', chapter: 'solution', pic: { role: 'mechanism', say: 'Three pieces and two pieces come together as five of six.' }, title: 'Now count: 3 and 2 make 5 sixths', body: ['The pieces are the same size, so we may count them: <b>3/6 + 2/6 = 5/6</b>.', 'The bottom stays 6. It is the <b>size</b> of a piece, and the size did not change.'], metrics: { size: ['1/6', 'good'], total: ['5/6', 'good'] }, scene: { with: { data: { sum: 1, alt: 'Three sixths and two sixths laid end to end fill five sixths of the third strip' } } } },
      { short: 'The old habit', chapter: 'tradeoff', pic: { role: 'compare', say: 'With twelve at the bottom the same five pieces are half as long.' }, title: 'Add the bottoms too, and half the paper is gone', body: ['3/6 + 2/6 = 5/<b>12</b>? That says we have five pieces of a strip cut into twelve, each half as long as ours.', 'It is less than the 1/2 we began with. Nobody cut the pieces again, so the bottom has no reason to change.'], predict: { idea: 'count', q: 'What would writing 5/12 claim about the pieces?', options: ['That they became half as long', 'That there are more of them now', 'Nothing, it is the same amount'], answer: 0, why: 'A twelfth is half of a sixth. The count stayed 5, so the claim is that each piece shrank.' }, metrics: { size: ['1/12?', 'bad'], total: ['5/12?', 'bad'] }, scene: { with: { data: { wrong: 1, alt: 'The strip filled to five sixths, and below it five twelfths, half as long' } } } },
      { short: 'Recap', chapter: 'recap', pic: { role: 'none' }, title: 'What to keep', takeaways: ['Only pieces of <b>one size</b> can be counted together.', 'Cutting finer changes the number of pieces, <b>not the amount</b>.', 'Add the tops; the bottom is the size, so it <b>stays</b>.'], metrics: { size: ['1/6', 'good'], total: ['5/6', 'good'] }, scene: { with: { data: { wrong: 0, alt: 'Five sixths of the strip filled' } } } },
    ],
  }] }],
  practice: [{ id: 'why', kind: 'quiz', title: 'Say why', blurb: 'Three questions, without looking back.', minutes: 2, questions: [
      { idea: 'size', q: 'Why can 1/4 + 1/3 not be counted as “two pieces”?', options: ['The pieces differ in size', 'The tops are both one', 'The strips are too long'], answer: 0, why: 'Two pieces of unknown size say nothing about the amount.', see: 'strips/2' },
      { idea: 'cut', q: 'A strip with 1/2 shaded is cut into eighths. How much is shaded now?', options: ['Four times as much', 'As much as before', 'Less, the pieces are small'], answer: 1, why: 'It is now called 4/8, but nobody added or removed paper.', see: 'strips/3' },
      { idea: 'count', q: '2/7 + 3/7 = ?', options: ['5/14', '6/7', '5/7'], answer: 2, why: 'The pieces are sevenths already. Two and three of them make five sevenths.', see: 'strips/4' },
    ] },
    { id: 'sums', kind: 'drill', idea: ['size', 'cut', 'count'], title: 'How many pieces?', blurb: 'New fractions each round.', minutes: 3, rule: 'Cut both into pieces of one size, then count the pieces.', handy: ['1/2 = 2/4 = 3/6', '1/3 = 2/6 = 4/12', '1/4 = 3/12'], factor: 1.01,
    round: () => [[1, 2, 1, 4], [1, 3, 1, 4], [1, 2, 1, 5], [2, 3, 1, 4], [1, 6, 1, 4]].sort(() => Math.random() - .5).slice(0, 3).map(([a, b, c, d]) => { const n = b * d / gcd(b, d), x = a * n / b, y = c * n / d; return { idea: 'count', q: `${a}/${b} + ${c}/${d} = ? / ${n}`, unit: `pieces of 1/${n}`, answer: x + y, working: `${a}/${b} is ${x}/${n} and ${c}/${d} is ${y}/${n}. ${x} + ${y} = ${x + y}.` } }) }],
  sheet: [{ title: 'Adding fractions', cards: [{ title: 'Three moves', list: ['Find a number both bottoms divide', 'Cut both into that many pieces', 'Add the tops, keep the bottom'], see: 'strips/3' }, { title: 'A quick check', text: 'The answer must be more than either fraction you began with.', see: 'strips/2' }] }],
};
