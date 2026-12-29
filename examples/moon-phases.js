// A subject with no boxes at all: the course draws its own picture and the engine moves it from one step's numbers to the next.
// Read it for: draws, data in play and explore, a time scene, frame 'reader', the serif type.
const lit = e => (1 - Math.cos(e * Math.PI / 180)) / 2, at = (angle, alt) => ({ draw: 'orbit', data: { angle, alt } });
const face = (e, r) => { const wax = e % 360 <= 180, a = wax ? e % 360 : 360 - e % 360, x = r * Math.cos(a * Math.PI / 180); return `<circle r="${r}" fill="var(--soft)" stroke="var(--edge)"/><path ${wax ? '' : 'transform="scale(-1 1)"'} d="M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${Math.abs(x).toFixed(2)} ${r} 0 0 ${x > 0 ? 0 : 1} 0 ${-r}z" fill="var(--sand)"/>` };
const rises = e => { const m = Math.round(((6 + e / 15) % 24) * 60); return `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` };
export default {
  id: 'moon-phases', title: 'Phases of the Moon', lang: 'en', theme: 'plum',
  design: { why: 'Nothing here is a box with an arrow. The one picture that explains phases is the orbit seen from above next to the Moon seen from the ground, so the course draws exactly that. The text leads, as in a book, and the letters have serifs.', type: 'serif', frame: 'reader', ground: 'plain', mark: 'star' },
  description: 'Why the Moon changes shape, and why the Earth’s shadow has nothing to do with it.',
  draws: {
    orbit: ({ angle }, k) => {
      const R = Math.min(k.H * .34, k.W * .2), cx = k.phone ? k.W * .36 : k.W * .34, cy = k.H * .52, a = angle * Math.PI / 180, x = cx - R * Math.cos(a), y = cy + R * Math.sin(a), vx = k.phone ? k.W * .82 : k.W * .8, r = k.phone ? 36 : Math.min(84, k.H * .2);
      const half = (X, Y, s, c) => `<g transform="translate(${X} ${Y})"><circle r="${s}" fill="var(--soft)" stroke="var(--edge)"/><path d="M0 ${-s}A${s} ${s} 0 0 0 0 ${s}z" fill="var(--${c})"/></g>`;
      // acted out: sunlight reaches the Moon, and only the part we can see comes on to the Earth
      const t = k.act(6, 1.5), m = k.phone ? 10 : 14, ray = i => { const f = Math.max(0, Math.min(2, t * 2.6 - i * .12)), d = (i - 2) * m * .4, go = f < 1 ? [8 + (x - m * .7 - 8) * f, y + d] : [x + (cx - x) * (f - 1), y + d * (2 - f) + (cy - y) * (f - 1)]; return t === 1 || f <= 0 || f >= 2 || (f > 1 && i >= Math.round(lit(angle) * 5)) ? '' : `<circle cx="${go[0]}" cy="${go[1]}" r="3.4" fill="var(--sand)" stroke="var(--edge)"/>` };
      return `${[-.8, 0, .8].map(f => k.arrow(8, cy + R * f, k.phone ? 34 : 60, cy + R * f, { tone: 'warn' })).join('')}${k.say(8, cy - R * .8 - 14, 'sunlight', { anchor: 'start', tone: 'warn', size: 13 })}<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--edge)" stroke-dasharray="4 6"/>${half(cx, cy, k.phone ? 16 : 24, 'sky')}${k.say(cx, cy + (k.phone ? 34 : 44), 'Earth', { size: 13 })}<path d="M${cx} ${cy}L${x} ${y}" stroke="var(--line)" stroke-width="1.6" stroke-dasharray="3 4"/>${half(x, y, k.phone ? 10 : 14, 'sand')}${k.say(x - Math.cos(a) * (k.phone ? 32 : 38), y + Math.sin(a) * (k.phone ? 22 : 26) + 5, 'Moon', { size: 13 })}<g transform="translate(${vx} ${cy})">${face(angle, r)}</g>${k.say(vx, cy - r - 16, k.phone ? 'you see' : 'what you see', { size: 13, tone: 'dim' })}${[0, 1, 2, 3, 4].map(ray).join('')}`;
    },
  },
  curriculum: {
    learner: 'Has seen the Moon and wondered. Ten minutes.',
    outcomes: [{ text: 'Draw where the Moon stands for a phase you see', evidence: ['sky', 'month/3'] }, { text: 'Tell when a phase rises', evidence: ['sky'] }],
    ideas: {
      half: { name: 'Half of the Moon is always lit', wrong: 'The lit part of the Moon grows and shrinks' },
      angle: { name: 'The phase is the angle we look from', needs: ['half'], wrong: 'The Earth’s shadow covers part of the Moon' },
      hour: { name: 'Each phase keeps its own hours', needs: ['angle'], wrong: 'The Moon rises in the evening' },
    },
    capstone: { planned: 'Find south from a half Moon and a watch' },
  },
  modules: [{ id: 'sky', title: 'The sky', lessons: [{
    id: 'month', teaches: ['half', 'angle', 'hour'], title: 'One month, one lap', summary: 'The Moon goes round, the sunlight stays put, and our view changes.', minutes: 7,
    metrics: { lit: 'Lit, as we see it', rise: 'Rises about' },
    goals: [{ text: 'What causes the phases', step: 3 }, { text: 'Why a full Moon rises at sunset', step: 4 }],
    steps: [
      { short: 'A changing Moon', chapter: 'problem', pic: { role: 'place', say: 'Sunlight comes from one side, and the Moon goes round the Earth.' }, title: 'Where does the rest of it go?', body: ['One week the Moon is a thin crescent, the next it is half, and then full. The Moon itself is a ball of rock that changes nothing.', 'The picture shows two views: the orbit from far above the North Pole, and the Moon as you see it from the northern half of the Earth.'], metrics: { lit: '15%', rise: rises(45) }, scene: at(45, 'The Moon an eighth of the way round; from Earth it is a crescent') },
      { short: 'New Moon', chapter: 'technique', pic: { role: 'mechanism', say: 'One half of the Moon is always lit; here it faces away from us.' }, title: 'The Sun always lights one half', body: ['Sunlight comes from the left, so the left half of the Moon is lit wherever it stands.', 'When the Moon is on the Sun’s side, that lit half faces away from us. We see the dark one.'], metrics: { lit: '0%', rise: rises(0) }, scene: at(0, 'The Moon between Sun and Earth; from Earth it is dark') },
      { short: 'First quarter', chapter: 'yourturn', pic: { role: 'mechanism', say: 'A quarter of the way round, we see half of the lit side.' }, title: 'A quarter lap shows half of the lit half', body: ['From here we look at the Moon from the side. Half of what faces us is lit, half is not.', 'The Earth’s shadow points right, far away from the Moon.'], predict: { idea: 'angle', q: 'A week later we see a half Moon. What hides the other half?', options: ['The shadow of the Earth', 'Nothing: that side is turned away from the Sun', 'Clouds high above the Earth'], answer: 1, why: 'It is night on that part of the Moon. The Earth’s shadow falls on the far side of the orbit.' }, metrics: { lit: '0%', rise: rises(0) }, scene: at(0, 'The Moon a quarter of the way round; from Earth its right half is lit'), play: [
        { say: 'Three days on, a thin crescent appears.', with: { data: { angle: 40 } }, metrics: { lit: '12%', rise: rises(40) } },
        { say: 'After a week we look from the side: half.', with: { data: { angle: 90 } }, metrics: { lit: '50%', rise: rises(90) } },
      ] },
      { short: 'Full Moon', chapter: 'solution', pic: { role: 'mechanism', say: 'Opposite the Sun the whole lit side faces us.' }, title: 'Opposite the Sun, we see all of it', body: ['Halfway round, the lit half faces us. The Sun and the Moon are on opposite sides of us, so one rises as the other sets.'], callout: { kind: 'warn', text: 'The orbit is tilted by about 5 degrees, so the Moon usually passes above or below the Earth’s shadow. When it does not, there is a lunar eclipse.' }, metrics: { lit: '50%', rise: rises(90) }, scene: at(90, 'The Moon opposite the Sun; from Earth it is full'), play: [
        { say: 'More than half shows: a gibbous Moon.', with: { data: { angle: 135 } }, metrics: { lit: '85%', rise: rises(135) } },
        { say: 'Two weeks after new, it is full, and rises at sunset.', with: { data: { angle: 180 } }, metrics: { lit: ['100%', 'good'], rise: rises(180) } },
      ] },
      { short: 'Any day', chapter: 'insight', pic: { role: 'mechanism', say: 'Where the Moon stands decides how much of the lit side we see.' }, title: 'Move the Moon yourself', body: ['Drag through one lap. Each day the Moon moves about 12 degrees and rises some 50 minutes later.'], explore: { inputs: [{ id: 'd', label: 'Days since new Moon', min: 0, max: 29, value: 21, unit: ' days' }], run: ({ d }) => { const e = d / 29.5 * 360; return { metrics: { lit: `${Math.round(lit(e) * 100)}%`, rise: rises(e) }, scene: at(e, `The Moon ${d} days after new`) } } }, scene: at(256, 'The Moon past full') },
      { short: 'The month', chapter: 'tradeoff', pic: { role: 'amount', say: 'From one new Moon to the next takes 29.5 days.' }, title: 'A calendar that does not fit the year', body: ['One lap of phases takes 29.5 days. Twelve of them make 354, eleven days short of a year.', 'So a calendar that follows the Moon drifts through the seasons unless it adds a month now and then.'], metrics: { lit: '0 to 100%', rise: 'any hour' }, scene: { time: { from: 0, to: 29.5, show: d => `day ${d}`, events: [{ at: 0, text: 'New, rises at dawn' }, { at: 7.4, text: 'First quarter, rises at noon' }, { at: 14.8, text: 'Full, rises at sunset', tone: 'accent', now: true }, { at: 22.1, text: 'Last quarter, rises at midnight' }, { at: 29.5, text: 'New again' }] } } },
      { short: 'Recap', chapter: 'recap', pic: { role: 'none' }, title: 'What to keep', takeaways: ['The Sun lights <b>half</b> of the Moon at all times.', 'The phase is the <b>angle</b> we see that half from.', 'The Earth’s shadow matters only in an <b>eclipse</b>.', 'A full Moon rises at <b>sunset</b>.'], metrics: { lit: '100%', rise: rises(180) }, scene: at(180, 'The full Moon') },
    ],
  }] }],
  practice: [{ id: 'sky', kind: 'quiz', title: 'Look up', blurb: 'Three questions about real skies.', minutes: 2, questions: [
    { idea: 'half', q: 'At new Moon, how much of the Moon does the Sun light?', options: ['None of it', 'A thin edge', 'Half of it'], answer: 2, why: 'The lit half is the one we cannot see from here.', see: 'month/2' },
    { idea: 'angle', q: 'You see a full Moon. Where is the Sun?', options: ['Behind you, on the other side of the Earth', 'Right beside the Moon', 'High above your head'], answer: 0, why: 'We see the whole lit half only when the Sun is on the opposite side of us.', see: 'month/4' },
    { idea: 'hour', q: 'A half Moon is high in the sky at sunset. Which one is it?', options: ['Last quarter', 'First quarter', 'It could be either one of them'], answer: 1, why: 'It rose at noon, six hours ago. The last quarter would not rise until midnight.', see: 'month/6' },
  ] }],
  sheet: [{ title: 'The month', cards: [{ title: 'When it rises', rows: [['New', 'dawn'], ['First quarter', 'noon'], ['Full', 'sunset'], ['Last quarter', 'midnight']], see: 'month/6' }] }],
};
