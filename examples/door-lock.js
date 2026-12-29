// One picture for each role: place, mechanism, compare, amount, evidence, none. A cut-away of a real thing, drawn once and used all lesson.
// Read it for: pic on every step, design.cast, k.camera, k.names, k.pair, an exhibit, a play in which the thing itself moves.
const RIGHT = [3, 7, 2, 8, 5], WRONG = [3, 7, 4, 8, 5], AT = i => 50 + i * 58, FLOOR = 72;       // how deep the five cuts are; where the five pins stand
const deep = d => 32 + d * 3.4;                                                                  // height of the blade at a cut of depth d
const blade = (cuts, x) => Math.min(FLOOR, Math.max(30, 30 + (x - 288) * 1.5, ...cuts.map((d, i) => deep(d) - Math.max(0, Math.abs(x - AT(i)) - 8) * 1.4)));
const lock = (data, alt) => ({ draw: 'lock', data: { cuts: RIGHT, key: 0, turn: 0, alt, pace: 1900, ...data } });
// the lock cut open, in its own units; the line where plug and casing meet lies at y = 0
const cut = (k, { cuts, key, turn }, scale) => {
  const off = (key - 1) * 400, ok = turn > 0 ? 'good' : 'alt', size = Math.min(22, 13 / scale), word = (x, y, t, o) => k.text(x, y, t, 1e4, { size, bold: true, ...o }); let s = k.rect(0, -112, 330, 246, { tone: 'ink', fill: 16, r: 8 }) + k.rect(0, 0, 330, 106, { tone: ok, fill: 26, r: 3 }) + `<rect x="0" y="26" width="328" height="50" fill="${k.c('bg')}"/>`;
  if (key > .01) { const pts = []; for (let x = 0; x <= 316; x += 2) pts.push(`${x} ${blade(cuts, x).toFixed(1)}`); s += `<g transform="translate(${off.toFixed(1)} 0)"><path d="M0 30L${pts.join('L')}V74H0z" fill="${k.tint('warn', 62)}" stroke="${k.c('warn')}" stroke-width="1.6"/><path d="M0 30V74A40 40 0 1 1 0 30z" fill="${k.tint('warn', 62)}" stroke="${k.c('warn')}" stroke-width="1.6"/><circle cx="-46" cy="52" r="8" fill="${k.c('bg')}"/></g>` }
  RIGHT.forEach((d, i) => {
    const x = AT(i), foot = key > .01 ? blade(cuts, x - off) : FLOOR, top = foot - deep(d), over = Math.abs(top) > 1.5, w = 24, coil = [];
    s += `<rect x="${x - w / 2 - 2}" y="-104" width="${w + 4}" height="130" fill="${k.c('bg')}"/>`;
    for (let n = 0; n <= 8; n++) coil.push(`${x + (n % 2 ? 9 : -9)} ${(-102 + n * (top - 38 + 102) / 8).toFixed(1)}`);
    s += `<path d="M${coil.join('L')}" fill="none" stroke="${k.c('dim')}" stroke-width="1.8"/>` + k.rect(x - w / 2, top - 38, w, 38, { tone: 'steel', fill: 90, line: 'ink', r: 2, wide: 1.4 })
      + `<path d="M${x - w / 2} ${top}h${w}V${foot - 9}L${x + 4} ${foot}h-8L${x - w / 2} ${foot - 9}z" fill="${k.tint('peach', 95)}" stroke="${k.c('ink')}" stroke-width="1.4"/>`;
    if (key > .99 && over) s += `<circle cx="${x}" cy="0" r="17" fill="none" stroke="${k.c('bad')}" stroke-width="3"/>`;
  });
  return s + `<path d="M-58 0H342" stroke="${k.c('ink')}" stroke-width="2" stroke-dasharray="7 5"/>` + word(-34, -14, 'Line') + word(165, 91, 'Plug') + word(165, 120, 'Casing');
};
// the same lock from the front: a round plug in a round hole
const front = (k, { key, turn }) => `<circle r="54" fill="${k.tint('ink', 16)}" stroke="${k.c('ink')}" stroke-width="1.6"/><g transform="rotate(${(turn * 90).toFixed(1)})"><circle r="37" fill="${k.tint(turn > 0 ? 'good' : 'alt', 26)}" stroke="${k.c(turn > 0 ? 'good' : 'alt')}" stroke-width="1.8"/><rect x="-5" y="-22" width="10" height="48" rx="3" fill="${key > .9 ? k.tint('warn', 62) : k.c('bg')}" stroke="${k.c(key > .9 ? 'warn' : 'edge')}" stroke-width="1.4"/></g>`;
export default {
  id: 'door-lock', title: 'How a key knows its lock', lang: 'en', theme: 'harbor', look: 'light',
  design: {
    why: 'You understand a lock once you can see what the key does to the pins, and that is hidden inside. So the stage is the lock itself, cut open, always the same way round. Flat, because everything depends on one line, and whether a pin crosses it must be exact. It gives up the look of the whole door.',
    type: 'sans', ground: 'plain', corners: 'square', mark: 'key', pace: 1900,
    cast: { casing: 'the grey block around everything; it never moves', plug: 'the violet part that holds the key, round from the front; green once it turns', 'key pin': 'a peach pin, pointed at the foot, each of another length', 'driver pin': 'a grey-blue pin on top of it, all of one length, pushed down by a spring', line: 'the dashed line where plug and casing meet' },
  },
  description: 'Five pins, one line, and why another key does not open your door.',
  draws: {
    lock: (d, k) => {
      const P = k.phone, cam = k.camera(P ? [-92, -122 - 60 * d.names, 440, 392 + 60 * d.names] : [-96, -124 - 46 * d.names, 600, 268 + 46 * d.names]), side = P ? [165, 200] : [434, -6]; let s = cam.wrap(cut(k, d, cam.s) + k.put(side, front(k, d)));
      if (d.names < 1) return s + k.say(...cam.at([side[0], side[1] + (P ? 72 : 78)]), 'from the front', { size: 13, tone: 'dim' });
      const drop = i => FLOOR - deep(RIGHT[i]);
      return s + k.names([{ at: cam.at([AT(0), -80]), text: 'Spring' }, { at: cam.at([AT(1), drop(1) - 24]), text: 'Driver pin' }, { at: cam.at([AT(2), 52]), text: 'Key pin' }, { at: cam.at([side[0] + 24, side[1] + 14]), text: 'Plug|from the front' }],
        { avoid: [cam.area({ x: 0, y: -112, w: 330, h: 246 }), cam.area({ x: side[0] - 54, y: side[1] - 54, w: 108, h: 108 })] });
    },
    two: (_, k) => { const a = k.act(7, 3), key = k.ease(k.part(a, .05, .55)), turn = k.ease(k.part(a, .65, .85)); return k.pair((q, i) => { const cam = q.camera([-96, -116, 440, 254]); return cam.wrap(cut(q, { cuts: i ? WRONG : RIGHT, key, turn: i ? 0 : turn }, cam.s)) }, { titles: ['Your key', 'One cut differs'], ends: ['every pin meets the line: it turns', 'one pin crosses the line: stuck'], tones: ['good', 'bad'], done: k.part(a, .85, .95) }) },
  },
  curriculum: {
    learner: 'Uses keys every day and has never seen the inside of a lock. Ten minutes.',
    outcomes: [{ text: 'Say why the wrong key goes in but does not turn', evidence: ['say', 'pins/3'] }, { text: 'Estimate how many different keys a lock allows', evidence: ['count'] }],
    ideas: {
      line: { name: 'The plug turns only when no pin crosses the line', wrong: 'The key pushes something aside, like a handle' },
      each: { name: 'Every single pin has to fit', needs: ['line'], wrong: 'A key that nearly fits opens a little' },
      many: { name: 'Each further pin multiplies the number of keys', needs: ['each'], wrong: 'One more pin adds a few keys' },
    },
    capstone: { planned: 'Explain a master key that opens every door in a building' },
  },
  modules: [{ id: 'm', title: 'Pins and one line', lessons: [{
    id: 'pins', teaches: ['line', 'each', 'many'], title: 'Inside the lock', summary: 'What your key does in there, and why another one does not.', minutes: 8,
    goals: [{ text: 'What keeps the lock shut', step: 1 }, { text: 'What the key changes', step: 2 }],
    steps: [
      { short: 'Cut open', chapter: 'setup', title: 'Five pins hold the plug', pic: { role: 'place', say: 'With no key, each driver pin crosses the line and holds the plug in the casing.' },
        body: ['The lock is cut open here. The <b>plug</b> is the part you turn. It sits in the <b>casing</b>, which is fixed to the door.', 'Five holes run through both. In each stand two pins: a <b>key pin</b> below and a <b>driver pin</b> above, pushed down by a spring. With no key the driver pins cross the line between plug and casing. They are why nothing turns.'],
        scene: lock({ names: 1 }, 'A lock cut open: five pairs of pins under springs, standing across the line between the plug and the casing.') },
      { short: 'The key goes in', chapter: 'technique', title: 'The key lifts each pin to the line', pic: { role: 'mechanism', say: 'The key lifts every pair of pins until they meet on the line, and then the plug turns.' },
        body: ['The pins ride up and down over the teeth as the key slides in.', 'Once it is in, each cut lifts its own key pin just so far that the joint between the two pins lies <b>exactly on the line</b>. Now nothing crosses it. The driver pins stay in the casing, the key pins turn with the plug.'],
        scene: lock({ names: 0 }, 'The key slides in, all ten pins meet at the line, and the plug turns.'),
        play: [{ say: 'No key: the driver pins cross the line.', hold: 3 }, { say: 'The key slides in, and the pins ride over its teeth.', with: { data: { key: 1 } }, hold: 4 }, { say: 'Every pair of pins now meets on the line.', hold: 3, with: { data: { key: 1, turn: 0 } } }, { say: 'Nothing crosses it, so the plug turns.', with: { data: { turn: 1 } }, hold: 4 }] },
      { short: 'Another key', chapter: 'yourturn', title: 'One pin is enough to stop it', pic: { role: 'compare', say: 'One cut that differs leaves one pin across the line, and the plug is stuck.' },
        predict: { idea: 'each', q: 'A key has four cuts like yours and one that differs a little. It goes all the way in. What happens when you turn it?', options: ['It turns a little, then stops', 'It does not turn', 'It turns, but harder'], answer: 1, why: 'One pin still crosses the line. A steel pin does not give way a little.' },
        body: ['Four pins meet on the line. The third was lifted too little, so its driver pin still reaches into the plug.', 'That is why a wrong key often goes in without trouble: the slot fits, the <b>cuts</b> do not.'],
        scene: { draw: 'two', data: { alt: 'Two locks. With the right key all pins meet at the line. With one cut different, the third pin crosses it.' } } },
      { short: 'How many keys?', chapter: 'insight', title: 'Each pin makes ten times as many keys', pic: { role: 'amount', say: 'One more pin does not add a few keys: it gives ten times as many.' },
        body: ['Say a cut can have ten depths. One pin tells ten keys apart. With a second, each of those ten has ten partners: 100.', 'Five pins make 10 × 10 × 10 × 10 × 10 = <b>100,000</b>.'],
        scene: { bars: { title: 'Different keys, with ten depths for each cut', max: 100000, items: [{ label: '3 pins', value: 1000, text: '1,000' }, { label: '4 pins', value: 10000, text: '10,000' }, { label: '5 pins', value: 100000, text: '100,000', tone: 'accent' }] } } },
      { short: 'Can all be cut?', chapter: 'tradeoff', title: 'A fifth of them cannot be made', pic: { role: 'evidence', say: 'A count of every key shows that about 80,000 of the 100,000 are left.' },
        body: ['A very deep cut beside a very shallow one leaves a tooth too steep to slide under a pin. So makers limit how far neighbours may differ.', 'With a limit of 7 steps, we let a program try all 100,000. <b>79,666</b> pass.'],
        scene: { exhibit: { text: '$ python3 count.py\nkeys tried:          100000\nneighbours within 7:  ==79666==', from: 'Our own count: five cuts, depths 0 to 9.', alt: 'Output of a small program: 100,000 keys tried, 79,666 allowed.' } } },
      { short: 'Recap', chapter: 'recap', title: 'What to keep', pic: { role: 'none' }, scene: lock({ names: 0 }, 'The lock, shut.'), takeaways: ['A lock is shut because pins <b>cross the line</b> between plug and casing.', 'The right key brings <b>every</b> joint onto that line; one wrong pin is enough.', 'Pins <b>multiply</b>: five with ten depths give 100,000 keys, less those that cannot be cut.'], body: ['Parts and names after <a href="https://en.wikipedia.org/wiki/Pin_tumbler_lock">Pin tumbler lock, Wikipedia</a>.'] },
    ],
  }] }],
  practice: [{ id: 'say', kind: 'quiz', title: 'Say why', blurb: 'Three questions, without looking back.', minutes: 2, questions: [
    { idea: 'line', q: 'The springs in an old lock break, and the driver pins stay up in the casing. What happens?', options: ['No key at all turns it any more', 'Still only your own key turns it', 'Other keys may turn it too'], answer: 2, why: 'The driver pins were what crossed the line. Without them nothing holds the plug.', see: 'pins/1' },
    { idea: 'each', q: 'Your copied key turns only when you pull it out a hair. What is the likely cause?', options: ['Its cuts sit a little off', 'The springs are too strong for it', 'The plug is too small for it'], answer: 0, why: 'Pulling it brings the cuts under the pins, and the joints onto the line.', see: 'pins/2' },
    { idea: 'many', q: 'A maker adds a sixth pin with ten depths. How many more keys can there be?', options: ['Ten more keys', 'About a sixth more', 'Ten times more'], answer: 2, why: 'Each old key has ten versions now.', see: 'pins/4' },
  ] }, { id: 'count', kind: 'drill', idea: 'many', title: 'Count the keys', blurb: 'New locks each round.', minutes: 3, rule: 'Multiply the depths once for each pin.', handy: ['10 depths, 5 pins: 100,000', '6 depths, 3 pins: 216'], factor: 1.05,
    round: () => [[4, 3], [6, 4], [8, 3], [5, 5], [7, 4]].sort(() => Math.random() - .5).slice(0, 3).map(([d, n]) => ({ idea: 'many', q: `${n} pins, each cut with ${d} depths. How many keys?`, unit: 'keys', answer: d ** n, working: `${Array(n).fill(d).join(' × ')} = ${(d ** n).toLocaleString('en')}` })) }],
  sheet: [{ title: 'The lock', cards: [{ title: 'Shut', text: 'Driver pins cross the line between plug and casing.', see: 'pins/1' }, { title: 'Open', text: 'Every joint lies on the line. Nothing crosses it.', see: 'pins/2' }] }],
};
