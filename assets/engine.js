const C = COURSE, $ = (s, r = document) => r.querySelector(s), app = $('#app');
const T = Object.assign({ hideside: 'Hide the course list', learn: 'Learn', practice: 'Practice', sheet: 'Cheatsheet', review: 'Review', start: 'Start', resume: 'Continue', search: 'Search every step', none: 'Nothing matches. Try one word.', step: 'Step', of: 'of', back: 'Back', next: 'Next', finish: 'Next lesson', done: 'Back to the map', replay: 'Replay', before: 'Previous moment', after: 'Next moment', pause: 'Pause', play: 'Play', min: 'min', goals: 'You will learn', predict: 'Predict first', skip: 'Skip and read', right: 'Right.', wrong: 'Not quite.', recall: 'Write what you remember before you look', reveal: 'Show the takeaways', see: 'See the lesson', check: 'Check', undo: 'Start again', takeaway: 'Take away', nothing: 'Nothing is due. Answers you miss come back soon; ones you get right come back after 1, 3, 7, 16 and 35 days.', due: 'due now', score: 'right', again: 'New round', all: 'Try the others too: a wrong choice shows you why it fails.', setup: 'Setup', problem: 'Problem', technique: 'Technique', solution: 'Solution', tradeoff: 'Trade-off', insight: 'Insight', recap: 'Recap', example: 'Worked example', yourturn: 'Your turn', reading: 'Reading', openit: 'Open the page', lookfor: 'Look for', stuck: 'If you get stuck', askmore: 'Another paragraph? Copy it to Claude and ask for a different picture or a tiny example.', haveread: 'I have read it, ask me', later: 'Not now', closeit: 'Close the page and answer from memory.', readings: 'What to read yourself', isread: 'read', toread: 'to read', plan: 'Plan', outcomes: 'What you will be able to do', ideas: 'The ideas, in order', builds: 'Builds on', planned: 'Planned', capstone: 'Final task', number: 'Type a number', needs: 'needs', at_new: 'Not met yet', at_try: 'Learning', at_weak: 'Look again', at_ok: 'Solid', provedby: 'Shown by', skipto: 'Skip to the lesson', ideasNote: 'An idea is solid once you have answered its questions right on two different days.', tip: 'Good to know', warn: 'Watch out', idea: 'Key idea', coming: 'Coming up', choice: 'Fix it', spot: 'Find it', quiz: 'Quick check', drill: 'Work it out', saved: 'Saved in this browser only.', course: 'Course', lessons: 'lessons', lesson: 'Lesson', steps: 'steps', progress: 'Progress', inlesson: 'In this lesson', changed: 'What changed', menu: 'Course menu', look: 'Switch between dark and light', keystep: 'step', essay: 'Write it out', frame: 'Show the frame only', compare: 'Compare with the outline', tick: 'Tick each point you wrote. Be strict: a point you only half said is not there yet.', points: 'points', finishit: 'Save the result', last: 'Last time', missed: 'Still missing', draft: 'Write your answer', rewrite: 'Write again', full: 'Every point is there. Come back in a few days and do it once more.', skipnav: 'Skip to content', sequence: 'In order', code: 'Code' }, C.ui);
const D = { blocks: 'pastel', ground: 'tiles', board: 'side', code: 'stage', ...C.design }; Object.assign(shapes, C.shapes);
/* small line icons, drawn on a 24 grid; the same set marks buttons and blocks */
const ICON = { aside: 'M4 5h16v14H4zM9.500 5v14m6.500-9.500-2.500 2.500 2.500 2.500', learn: 'M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2zm0 0v14', plan: 'M5 5h14M5 12h9M5 19h6m5-3 2 2 4-5', practice: 'M12 3a9 9 0 1 0 9 9m-5 0a4 4 0 1 1-4-4m0 4 9-9m-4 0v4h4', sheet: 'M4 4h7v7H4zm9 0h7v4h-7zm0 7h7v9h-7zm-9 3h7v6H4z', review: 'M20 11a8 8 0 0 0-14-5L4 8m0-5v5h5M4 13a8 8 0 0 0 14 5l2-2m0 5v-5h-5', search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm5 12 5 5', menu: 'M4 6h16M4 12h16M4 18h16', look: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm0-6v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M19 5l-1.4 1.4M6.4 17.6 5 19', chev: 'm9 5 7 7-7 7', file: 'M6 3h8l4 4v14H6zm8 0v4h4', check: 'm5 13 4 4L19 7', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 2', steps: 'M9 6h12M9 12h12M9 18h12M4 5v2m0 4v2m0 4v2', pause: 'M7 4h3v16H7zm7 0h3v16h-3z', play: 'M7 4v16l13-8z', replay: 'M4 12a8 8 0 1 0 3-6L4 9m0-5v5h5', back: 'M20 12H4m6-6-6 6 6 6', next: 'M4 12h16m-6-6 6 6-6 6', tip: 'M9 18h6m-5 3h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z', warn: 'M12 4 2 20h20zm0 6v4m0 3v.1', idea: 'm12 3 2 6 6 2-6 2-2 6-2-6-6-2 6-2z', right: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-4 9 3 3 5-6', wrong: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9 9l6 6m0-6-6 6',
  server: 'M4 4h16v7H4zm0 9h16v7H4zm4-5.5v.1m0 8.9v.1m4-9h4m-4 9h4', db: 'M4 6c0-4 16-4 16 0s-16 4-16 0zv12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0', globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18', code: 'm8 7-5 5 5 5m8-10 5 5-5 5', page: 'M5 3h14v18H5zm4 5h6m-6 4h6m-6 4h3', key: 'M8 11a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm3 1 8-8m-3 3 3 3', lock: 'M6 11h12v9H6zm2 0V8a4 4 0 0 1 8 0v3', gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm0-6v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2m0-12.8-2.2 2.2m-8.4 8.4-2.2 2.2', mail: 'M3 6h18v12H3zm0 1 9 7 9-7', list: 'M4 6h16M4 12h16M4 18h10', split: 'M3 12h6m0 0 8-6m-8 6h8m-8 0 8 6m0-15v6m0 3v6m0-3v6', bolt: 'M13 2 5 14h6l-1 8 8-12h-6z', layers: 'm12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5', brain: 'M12 5a3 3 0 0 0-6 1 4 4 0 0 0-1 7 4 4 0 0 0 7 4zm0 0a3 3 0 0 1 6 1 4 4 0 0 1 1 7 4 4 0 0 1-7 4zv12', chart: 'M4 4v16h16M8 16v-4m4 4V8m4 8v-6', card: 'M3 6h18v12H3zm0 4h18M6 15h4', box: 'm12 3 8 4v10l-8 4-8-4V7zm0 9 8-5m-8 5L4 7m8 5v9',
  home: 'm3 12 9-8 9 8M6 10v10h12V10m-8 10v-6h4v6', heart: 'M12 20C4 14 3 11 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 2.500-1 5.500-9 11.500z', book: 'M5 4h13v16H7a2 2 0 0 1-2-2zm0 14a2 2 0 0 1 2-2h11M9 8h5', flag: 'M5 21V4h13l-3 4 3 4H5', scale: 'M12 4v16m-4 0h8M5 7h14M5 7l-3 7h6zm14 0-3 7h6z', factory: 'M3 20V11l5 3v-3l5 3V4h4l2 16zm4-3h2m3 0h2', leaf: 'M5 19C4 9 10 4 20 4c0 10-5 16-13 14m-3 3c2-6 5-9 9-11', users: 'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-6 15c0-8 12-8 12 0m0-15a3 3 0 0 1 0 6m3 2c2 1 3 3 3 7', coin: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm3 6c-1-2-6-2-6 0s6 1 6 3.500-5 2.500-6 .5m3-7v10', star: 'm12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8z' };
const icon = (k, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k] || ICON.box}"/></svg>`;
const HUE = ['sand', 'mint', 'lilac', 'peach', 'sky', 'rose', 'steel'], still = matchMedia('(prefers-reduced-motion:reduce)');
const KEY = 'study:' + C.id, mem = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } })();
mem.done ??= {}; mem.q ??= {}; mem.read ??= {}; mem.notes ??= {}; mem.at ??= null;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)) } catch { } };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const plain = s => String(s || '').replace(/<[^>]+>/g, '');
const lessons = C.modules.flatMap((m, i) => m.lessons.map(l => ({ ...l, mod: m, no: i })));
const written = lessons.filter(l => l.steps), P = C.curriculum, arr = x => [].concat(x || []);
const lesson = id => written.find(l => l.id === id), href = (id, i = 0) => `#${id}-${i + 1}`;
const see = s => { if (!s) return ''; const [id, n = 1] = s.split('/'), l = lesson(id); return l ? `<a href="${href(id, n - 1)}">${esc(l.title)}, ${T.step.toLowerCase()} ${n}</a>` : '' };
const shuffle = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0;[a[i], a[j]] = [a[j], a[i]] } return a };
const paras = b => [].concat(b || []).map(p => /^\s*<(ul|ol|p|div)/.test(p) ? p : `<p>${p}</p>`).join('');

/* questions that come back: right answers wait longer each time, wrong ones return in ten minutes */
const qid = q => { let h = 7; for (const c of q.q) h = (h * 31 + c.codePointAt(0)) >>> 0; return h.toString(36) };
const bank = [...written.flatMap(l => l.steps.flatMap((s, i) => [...(s.predict ? [s.predict] : []), ...(s.read?.ask || []).map(q => ({ ...q, read: 1 }))].map(q => ({ ...q, see: `${l.id}/${i + 1}` })))), ...(C.practice || []).filter(p => p.kind === 'quiz').flatMap(p => p.questions)];
const grade = (q, ok) => { const box = ok ? Math.min(5, (mem.q[qid(q)]?.box || 0) + 1) : 0; mem.q[qid(q)] = { box, due: Date.now() + (ok ? [0, 1, 3, 7, 16, 35][box] * 864e5 : 6e5) }; save(); chrome() };
const essays = () => (C.practice || []).filter(p => p.kind === 'essay' && mem.e?.[p.id]?.due <= Date.now());
const due = () => bank.filter(q => mem.q[qid(q)]?.due <= Date.now());
/* how an idea is going: from its questions, or from the exercises that use it. A reading nobody has done yet does not hold it back */
const state = id => { const q = bank.filter(x => arr(x.idea).includes(id) && (!x.read || mem.q[qid(x)])), a = q.map(x => mem.q[qid(x)]).filter(Boolean); if (!a.length) return 'new'; if (a.some(x => x.box === 0)) return 'weak'; return a.length === q.length && a.every(x => x.box > 1) ? 'ok' : 'try' };
const SIGN = { right: 'green', best: 'green', wrong: 'red', warn: 'red', tip: 'line', idea: 'violet', next: 'main' };
const note = (kind, title, html, cls = '') => `<div class="note ${cls}" style="--c:var(--${SIGN[kind] || 'edge'})">${icon(kind)}<div><b>${title}</b>${html}</div></div>`;
function ask(el, q, then, foot = '') {
  const order = shuffle(q.options.map((_, i) => i));
  el.innerHTML = `<div class="opts">${order.map(i => `<button data-i="${i}">${q.options[i]}</button>`).join('')}</div>${foot}<div class="why" aria-live="polite"></div>`;
  $('.opts', el).onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const ok = +b.dataset.i === q.answer; grade(q, ok);
    el.querySelectorAll('.opts button').forEach(x => { x.disabled = true; x.style.opacity = 1; if (+x.dataset.i === q.answer) x.className = 'r' }); if (!ok) b.className = 'w'; el.querySelectorAll('.r,.w').forEach(x => x.insertAdjacentHTML('beforeend', `<b aria-hidden="true">${x.className === 'r' ? '✓' : '✕'}</b>`));
    $('.why', el).innerHTML = note(ok ? 'right' : 'wrong', ok ? T.right : T.wrong, paras(q.why)); then(ok); if (innerWidth >= 900) $('.why', el).scrollIntoView({ block: 'nearest' });
  };
}

const color = k => `var(--${({ main: 'main', ok: 'green', bad: 'red', warn: 'amber', alt: 'violet' })[k] || 'main'})`;
/* each kind of traffic has a shape too, so colour is never the only sign */
const shape = k => { const c = color(k), s = `fill="${c}" stroke="var(--bg)" stroke-width="2"`; return k === 'ok' ? `<circle r="4.6" fill="var(--bg)" stroke="${c}" stroke-width="3.4"/>` : k === 'bad' ? `<path d="M0-8 8 0 0 8-8 0z" ${s}/>` : k === 'warn' ? `<path d="M0-8 8 6H-8z" ${s}/>` : k === 'alt' ? `<rect x="-6" y="-6" width="12" height="12" ${s}/>` : `<circle r="6.5" ${s}/>` };
/* the stage: numbers on top, code and a drawing in the middle, traffic running through it.
   A new scene plays in order: old things leave, the rest move, new ones drop in, links draw, then traffic starts */
let stop = () => { }; const frame0 = frame;
const lerp = (a, b, k) => a + (b - a) * k, unit = k => Math.max(0, Math.min(1, k)), soft = k => k < .5 ? 4 * k * k * k : 1 - (2 - 2 * k) ** 3 / 2, land = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
const PACE = { out: 240, move: 560, in: 420, gap: 90, draw: 380 };
/* a figure counts from its old value to the new one when only the number differs */
const num = s => /^([^\d-]*)(-?\d+(?:[.,]\d+)*)([^]*)$/.exec(String(s));
/* numbers as the course's language writes them: 0.45 and 1,200 in English, 0,45 and 1.200 in Vietnamese. A lone mark is read as a decimal mark, unless it sits where that language groups thousands */
const LANG = C.lang || 'en', MARK = (1.5).toLocaleString(LANG).replace(/\d/g, ''), local = (n, o) => n.toLocaleString(LANG, o);
function digits(s) {
  const marks = s.match(/[.,]/g) || [], last = marks.at(-1), three = t => /^-?[1-9]\d{0,2}(?:[.,]\d{3})+$/.test(t), strip = t => t.replace(/[.,]/g, ''), whole = () => ({ v: +strip(s), d: 0, group: last });
  if (!last) return { v: +s, d: 0 };
  if (marks.length > 1 && marks.every(m => m === last)) return three(s) ? whole() : { v: NaN };
  if (marks.length === 1 && last !== MARK && three(s)) return whole();
  const i = s.lastIndexOf(last), head = s.slice(0, i);
  if (marks.length > 1 && !(three(head) && marks.slice(0, -1).every(m => m !== last))) return { v: NaN };
  return { v: +`${strip(head)}.${s.slice(i + 1)}`, d: s.length - i - 1, mark: last, group: marks.length > 1 ? marks[0] : '' };
}
const typed = s => parseFloat(s.trim().replace('−', '-').replace(/\d+(?:[.,]\d+)*|[.,]\d+/, t => /^[.,]/.test(t) ? '0.' + t.slice(1) : digits(t).v));
function count(el, to, ms) {
  const from = el.dataset.v, a = num(from ?? ''), b = num(to), end = () => { el.innerHTML = to }; el.dataset.v = to;
  if (!ms || still.matches || !a || !b || a[1] !== b[1] || a[3] !== b[3] || a[2] === b[2]) return end();
  const p = digits(a[2]), q = digits(b[2]), d = Math.max(p.d, q.d), mark = q.mark || p.mark || MARK, group = p.group || q.group ? (mark === ',' ? '.' : ',') : '', t0 = performance.now();
  if (isNaN(p.v) || isNaN(q.v)) return end();
  const show = v => { const [w, f] = v.toFixed(d).split('.'); return (group ? w.replace(/\B(?=(\d{3})+$)/g, group) : w) + (f ? mark + f : '') };
  const go = t => { if (el.dataset.v !== String(to)) return; const k = unit((t - t0) / ms); if (k >= 1) return end(); el.innerHTML = b[1] + show(lerp(p.v, q.v, 1 - (1 - k) ** 3)) + b[3]; requestAnimationFrame(go) };
  requestAnimationFrame(go);
}
/* the three ways a block can look: pastel solids; paper with one hatched side; line drawings */
const hueOf = n => ({ good: 'mint', bad: 'rose', warn: 'sand' })[n.tone] || n.hue || ({ store: 'lilac', queue: 'peach', person: 'peach' })[n.kind] || 'sky', mixed = (a, k, b) => `color-mix(in oklab,${a} ${k}%,${b})`;
const skin = n => {
  const t = ({ good: '--green', bad: '--red', warn: '--amber' })[n.tone] || '--line', lit = n.tone || n.hue === 'accent', c = `var(--${hueOf({ ...n, hue: n.hue === 'accent' ? '' : n.hue })})`;
  if (D.blocks === 'hatch') return { top: lit ? mixed(`var(${t})`, 48, 'var(--bone)') : 'var(--bone)', left: lit ? mixed(`var(${t})`, 16, 'var(--bone)') : 'var(--bone)', right: `url(#hat${n.tone === 'good' ? 'g' : n.tone === 'bad' ? 'b' : n.tone === 'warn' ? 'w' : ''})`, edge: 'var(--on)', text: 'var(--on)', glass: 'var(--on)', page: 'var(--bone)', plate: true };
  if (D.blocks === 'line') return { top: mixed(`var(${t})`, lit ? 34 : 9, 'var(--panel)'), left: mixed(`var(${t})`, lit ? 26 : 5, 'var(--panel)'), right: mixed(`var(${t})`, lit ? 40 : 15, 'var(--panel)'), edge: `var(${t})`, text: 'var(--ink)', glass: mixed(`var(${t})`, 30, 'var(--panel)'), page: mixed(`var(${t})`, 6, 'var(--panel)') };
  return { top: mixed(c, 72, '#fff'), left: c, right: mixed(c, 84, '#14161c'), edge: 'var(--on)', text: 'var(--on)', glass: '#2b3040', page: '#f4efe2' };
};
const hatch = id => ['', 'g', 'b', 'w'].map((k, i) => `<pattern id="${id}${k}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="skewY(-26.5) rotate(45)"><rect width="7" height="7" fill="var(--bone)"/><rect width="3.2" height="7" fill="var(--${['line', 'green', 'red', 'amber'][i]})" opacity=".85"/></pattern>`).join('');
/* one exchange as a sequence: who along the top, time running down */
const lineup = (who, msgs) => ({ who, msgs }), talk = (beats, upto, nodes) => { const said = beats.flatMap((b, i) => (b.send || []).flatMap(f => { const a = f.path[0], z = [].concat(f.path.at(-1))[0]; return [{ a, z, text: f.label || '', kind: f.kind || 'main', lost: f.lost, i }, ...(f.back ? [{ a: z, z: a, text: f.backLabel || '', kind: f.backKind || 'ok', i }] : [])] })), ids = [...new Set(said.flatMap(m => [m.a, m.z]))]; return { who: ids.map(id => nodes[id]?.label || id), msgs: said.filter(m => m.i <= upto).map(m => [ids.indexOf(m.a), ids.indexOf(m.z), m.text, m.kind, m.lost, m.i === upto]), all: said.length } };
function sequence(d, W, H) {
  const who = d.who.map(w => w.label || w), n = who.length, x = i => W * (i + .5) / n, rows = Math.max(d.all || 0, d.msgs.length, 3), top = 52, gap = Math.min(54, Math.max(26, (H - top - 16) / rows)), tall = top + rows * gap + 14, at = v => typeof v === 'number' ? v : Math.max(0, d.who.findIndex(w => (w.id || w) === v));
  return `<svg class="own" role="img" aria-label="${esc(d.msgs.map(m => `${who[at(m[0])]} → ${who[at(m[1])]}: ${m[2]}`).join('; '))}" viewBox="0 0 ${W} ${tall}" style="height:${W < 560 ? tall : Math.min(tall, H)}px"><defs><marker id="sar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 10 5 0 10z" fill="context-stroke"/></marker></defs>${who.map((w, i) => { const l = wrap(w, Math.max(8, W / n / 8.5 | 0)); return l.map((s, k) => `<text x="${x(i)}" y="${18 + k * 15}" font-size="13" font-weight="700">${esc(s)}</text>`).join('') + `<line x1="${x(i)}" x2="${x(i)}" y1="${top - 12}" y2="${tall - 4}" stroke="var(--edge)" stroke-dasharray="3 5"/>` }).join('')}${d.msgs.map(([a, z, s, kind = 'main', lost, fresh], k) => { const y = top + 16 + k * gap, p = x(at(a)), q0 = x(at(z)), q = lost ? p + (q0 - p) * .62 : q0, c = color(kind), room = Math.max(6, Math.abs(q0 - p) / 7.4 | 0), w = String(s).length > room ? String(s).slice(0, room - 1) + '…' : s; if (a === z) return `<text x="${p + 10}" y="${y + 6}" font-size="12.5" font-weight="600" style="text-anchor:start;fill:${c}">${esc(s)}</text><circle cx="${p}" cy="${y + 2}" r="5" fill="${c}"/>`; return `<g class="${fresh ? 'fresh' : ''}"><polyline pathLength="1" points="${p},${y} ${q},${y + Math.min(9, gap * .2)}" fill="none" stroke="${c}" stroke-width="2.4" ${lost ? '' : 'marker-end="url(#sar)"'}/>${lost ? `<path transform="translate(${q} ${y + 5})" d="M-6-6 6 6m0-12L-6 6" stroke="var(--red)" stroke-width="3.5"/>` : ''}<text x="${(p + q0) / 2}" y="${y - 6}" font-size="12.5" font-weight="600" paint-order="stroke" stroke="var(--bg)" stroke-width="5" style="fill:${c}">${esc(w)}</text></g>` }).join('')}</svg>`;
}
/* events on a line of time; names take the first free row above or below. On a phone it runs downward */
function timeline(d, W, H) {
  const ev = [...d.events].sort((a, b) => a.at - b.at), lo = d.from ?? ev[0].at, hi = d.to ?? Math.max(...ev.map(e => e.to ?? e.at)), show = d.show || (v => v), c = e => e.tone ? `var(--${({ good: 'green', bad: 'red', warn: 'amber', accent: 'line' })[e.tone]})` : 'var(--main)', open = `<svg class="own" role="img" aria-label="${esc(ev.map(e => `${show(e.at)}: ${e.text}`).join('; '))}"`;
  if (W < 560) { const L = ev.map(e => wrap(e.text, (W - 100) / 7.4 | 0)); let y = 20; const rows = ev.map((e, i) => { const at = y; y += L[i].length * 18 + 22; return `<circle cx="70" cy="${at - 4}" r="${e.now ? 8 : 5.5}" fill="${c(e)}"/><text x="58" y="${at}" font-size="13" font-weight="700" style="text-anchor:end">${esc(show(e.at))}</text>${L[i].map((s, k) => `<text x="86" y="${at + k * 18}" font-size="14" ${e.now ? 'font-weight="700"' : ''} style="text-anchor:start">${esc(s)}</text>`).join('')}` }).join(''); return `${open} viewBox="0 0 ${W} ${y}" style="height:${y}px"><line x1="70" x2="70" y1="6" y2="${y - 20}" stroke="var(--edge)" stroke-width="2"/>${rows}</svg>` }
  const x = v => 40 + (v - lo) / (hi - lo || 1) * (W - 80), mid = H / 2, used = [], out = ev.map((e, i) => {
    const L = wrap(e.text, 20), w = Math.max(...L.map(s => s.length), String(show(e.at)).length) * 7.4 + 16, h = L.length * 16 + 24, X = x(e.at), bx = Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, X)); let best;
    for (const [s, up] of [[0, i % 2 === 0], [0, i % 2 === 1], [1, i % 2 === 0], [1, i % 2 === 1], [2, i % 2 === 0], [2, i % 2 === 1]]) { const by = up ? mid - 34 - h / 2 - s * 62 : mid + 34 + h / 2 + s * 62, r = { x: bx, y: by, w, h }, bad = used.filter(u => meet(u, r, 5)).length * 9 + s + (by - h / 2 < 0 || by + h / 2 > H ? 5 : 0); if (!best || bad < best.bad) best = { ...r, up, bad } } used.push(best);
    const edge = best.up ? best.y + h / 2 : best.y - h / 2;
    return `<g class="ev">${e.to ? `<rect x="${X}" y="${mid - 7}" width="${Math.max(6, x(e.to) - X)}" height="14" rx="4" fill="${c(e)}" opacity=".45"/>` : ''}<line x1="${X}" x2="${X}" y1="${mid}" y2="${edge}" stroke="${c(e)}" stroke-width="1.6"/><circle cx="${X}" cy="${mid}" r="${e.now ? 9 : 6}" fill="${c(e)}" stroke="var(--bg)" stroke-width="2"/><rect x="${best.x - w / 2}" y="${best.y - h / 2}" width="${w}" height="${h}" rx="6" fill="${e.now ? mixed(c(e), 20, 'var(--panel)') : 'var(--panel)'}" stroke="${e.now ? c(e) : 'var(--rule)'}"/><text x="${best.x}" y="${best.y - h / 2 + 16}" font-size="12.5" font-weight="700" style="fill:${c(e)}">${esc(show(e.at))}</text>${L.map((s, k) => `<text x="${best.x}" y="${best.y - h / 2 + 33 + k * 16}" font-size="13">${esc(s)}</text>`).join('')}</g>`;
  }).join('');
  return `${open} viewBox="0 0 ${W} ${H}" style="height:${H}px"><line x1="24" x2="${W - 16}" y1="${mid}" y2="${mid}" stroke="var(--edge)" stroke-width="2.4"/>${out}</svg>`;
}
/* what a course's own drawing gets to work with: draws: { orbit: (data, k) => '<circle …>' } */
const kit = (W, H, t) => { const c = x => `var(--${({ good: 'green', bad: 'red', warn: 'amber', accent: 'line', main: 'main', alt: 'violet', dim: 'dim', ink: 'ink', edge: 'edge', rule: 'rule', panel: 'panel', bg: 'bg', soft: 'soft' })[x] || x})`; const k = { W, H, phone: W < 560, timed: false, get t() { k.timed = true; return t }, c, iso, pen: n => pen(skin(n || {})), say: (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 14}" font-weight="${o.bold ? 700 : 500}" paint-order="stroke" stroke="var(--bg)" stroke-width="5" style="text-anchor:${o.anchor || 'middle'};fill:${c(o.tone || 'ink')}">${s}</text>`, arrow: (x1, y1, x2, y2, o = {}) => { const a = Math.atan2(y2 - y1, x2 - x1), h = o.head ?? 9, p = d => `${x2 - h * Math.cos(a + d)} ${y2 - h * Math.sin(a + d)}`; return `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${c(o.tone || 'ink')}" stroke-width="${o.wide || 2.4}" ${o.dash ? 'stroke-dasharray="6 5"' : ''}/><path d="M${x2} ${y2}L${p(.45)}L${p(-.45)}z" fill="${c(o.tone || 'ink')}"/>` } }; return drawTools(k) };
const blend = (a, b, k) => typeof b === 'number' && typeof a === 'number' ? a + (b - a) * k : Array.isArray(b) && Array.isArray(a) && a.length === b.length ? b.map((x, i) => blend(a[i], x, k)) : b && a && typeof b === 'object' && typeof a === 'object' && !Array.isArray(b) ? Object.fromEntries(Object.keys(b).map(q => [q, blend(a[q], b[q], k)])) : b;
/* the state table: names and values, or a log that grows a row at a time */
function boardOn(el, b) {
  if (!el) return; el.hidden = !b; if (!b) return; const on = new Set(b.fresh || []), v = x => { const [s, t] = Array.isArray(x) ? x : [x]; return `<b class="${t || ''}">${s}</b>` };
  el.innerHTML = `<h3>${b.title || ''}</h3>` + (b.cols ? `<table><tr>${b.cols.map(c => `<th>${c}</th>`).join('')}</tr>${b.rows.map(r => `<tr class="${on.has(r[0]) ? 'on' : ''}">${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>${b.rows.length ? '' : `<p class="none">${b.empty || '–'}</p>`}` : `<dl>${b.rows.map(([k, x, note]) => `<div class="${on.has(k) ? 'on' : ''}"><dt>${k}${note ? `<small>${note}</small>` : ''}</dt><dd>${(x && x.chips ? x.chips : [x]).map(v).join('')}</dd></div>`).join('')}</dl>`); if (b.cols) el.scrollTop = el.scrollHeight;
}
/* evidence: real output, or words from a source, with ==the part that matters== marked */
const exhibit = x => `<figure class="ex-hibit ${x.as === 'words' ? 'words' : ''}" role="group" aria-label="${plain(x.alt || '')}"><${x.as === 'words' ? 'blockquote' : 'pre tabindex="0"'}>${esc(x.text).replace(/==(.+?)==/g, '<mark>$1</mark>')}</${x.as === 'words' ? 'blockquote' : 'pre'}>${x.from ? `<figcaption>${x.from}</figcaption>` : ''}</figure>`;
function stage(el, o = {}) {
  stop();
  el.innerHTML = `<div class="top"><div class="nums"></div><div class="ctl"><button class="vw" aria-pressed="false" style="display:none">${icon('list')}${T.sequence}</button><button class="bk" aria-label="${T.before}">←</button><button class="re">${icon('replay')}${T.replay}</button><button class="pa"></button><button class="fw" aria-label="${T.after}">→</button></div></div><div class="draw"><div class="slot"></div><div class="pic"></div><div class="over" hidden></div></div><div class="cap" hidden></div><div class="lg"></div>`;
  const draws = $('.draw', el), box = $('.pic', el), slot = $('.slot', el), nums = $('.nums', el), cap = $('.cap', el), pa = $('.pa', el), NS = 'http://www.w3.org/2000/svg', make = (t, to) => to.appendChild(document.createElementNS(NS, t));
  let svg, G, lbl, scene = {}, geo, cur = new Map, wires = [], order = '', changed = [], moving = false, live = false, tokens = [], rings = [], lanesOn = [], clock = 0, prevT = 0, paused = false, raf = 0, w0 = 0, h0 = 0, fit, play = null, base = {};
  const tone = t => t ? `var(--${({ good: 'green', bad: 'red', warn: 'amber', accent: 'line', edge: 'edge' })[t] || 'ink'})` : 'var(--ink)';
  function numbers(m = {}, ms = 700) {
    const def = o.metrics || {}, keys = Object.keys(def); nums.style.display = keys.length ? '' : 'none';
    if (!nums.children.length) nums.innerHTML = keys.map(k => `<div><small>${def[k]}</small><b><i></i><span></span></b></div>`).join('');
    keys.forEach((k, i) => {
      const [v, t] = [].concat(m[k] ?? '–'), cell = nums.children[i], b = $('b', cell), s = $('span', b), was = s.dataset.v; b.className = t || ''; cell.className = t || '';
      $('i', b).innerHTML = t === 'bad' || t === 'warn' ? '<svg width="13" height="13" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0 12 11H0z" fill="currentColor"/></svg> ' : '';
      if (was === String(v)) return; count(s, v, was === undefined ? 0 : ms);
      if (was !== undefined && ms) { cell.offsetWidth; cell.classList.add('moved') }
    });
  }
  /* a block: top, two sides and a dark outline; a drum for stores, a figure for people, a flat card for notes */
  const paint = hueOf, path = (pts, more) => `<path d="M${pts.map(q => q.join(' ')).join('L')}z" stroke-linejoin="round" ${more}/>`;
  const figure = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c.edge}" stroke-width="2.4"><path d="M-10-4v-20a10 10 0 0 1 20 0v20a10 5 0 0 1-20 0z" fill="${c.left}"/><circle cy="-41" r="8.5" fill="${c.page}"/></g>`;
  /* cells standing in a tray; each glides to its new place, and hops when it overtakes another */
  function trayOf(n, p, at, F) {
    const { q, a, b, s, base, pad } = p, P = pen(F), R = rowsOf(n), one = R.length === 1, plain0 = D.blocks === 'line' ? F : { ...F, top: D.blocks === 'hatch' ? 'var(--bone)' : mixed('var(--steel)', 55, '#fff'), left: D.blocks === 'hatch' ? 'var(--on)' : 'var(--steel)', right: D.blocks === 'hatch' ? F.right : mixed('var(--steel)', 84, '#14161c'), text: D.blocks === 'hatch' ? 'var(--bone)' : 'var(--on)' };
    const mid = (i, j) => [a / 2 - pad - (i + .5) * q, -b / 2 + pad + (j + .5) * q], Q = pen(plain0); let g = Q.box(-a / 2, -b / 2, 0, a, b, base);
    const cols = n.index?.cols || (n.index !== false && one ? R[0].map((_, j) => j) : []), rows = n.index?.rows || []; cols.forEach((s, j) => { g += Q.text(-a / 2, mid(0, j)[1], base / 2, esc(s), 12) });
    rows.forEach((s, i) => { const [x, y] = iso(mid(i, 0)[0], b / 2, base / 2); g += `<text transform="matrix(.894 -.447 0 1 ${x} ${y})" y="4.5" font-size="12" font-weight="700" ${D.blocks === 'hatch' ? 'paint-order="stroke" stroke="var(--bone)" stroke-width="5"' : ''} style="fill:${D.blocks === 'hatch' ? 'var(--on)' : plain0.text}">${esc(s)}</text>` });
    const list = slots(n); list.forEach(c => { const [u, v] = mid(c.i, c.j), h = s / 2; g += P.poly([[u - h, v - h, base], [u - h, v + h, base], [u + h, v + h, base], [u + h, v - h, base]], 'transparent', 'stroke-opacity=".28"') });
    return g + list.filter(c => c.v !== '').map(c => { const i = at[`i:${c.key}`] ?? c.i, j = at[`j:${c.key}`] ?? c.j, z = base + (at[`z:${c.key}`] || 0), [u, v] = mid(i, j); return { c, z, u, v, near: v - u } }).sort((x, y) => x.near - y.near).map(({ c, z, u, v }) => { const f = skin({ hue: n.hue, ...c }), B = pen(f), h = s * .72, len = String(c.v).length, size = Math.max(11, Math.min(17, s * TX * .95 / (len * .6))); return `<g ${c.off ? 'opacity=".34"' : ''}>${B.box(u - s / 2, v - s / 2, z, s, s, h)}${B.text(u - s / 2, v, z + h / 2, esc(c.v), size)}</g>` }).join('');
  }
  const pointed = (n, p, at) => { const seen = {}; return (n.marks || []).map(m => { const i = at[`mi:${m.label}`] ?? 0, j = at[`mj:${m.label}`] ?? 0, spot = [].concat(m.at).join(), up = seen[spot] = (seen[spot] || 0) + 1, [x, y] = iso(p.a / 2 - p.pad - (i + .5) * p.q, -p.b / 2 + p.pad + (j + .5) * p.q, p.base + p.s * .72), w = m.label.length * 7.6 + 16, Y = y - p.s * .3 - 6 - up * 25, c = tone(m.tone || 'accent'); return `${up === 1 ? `<path d="M${x} ${Y + 10}V${y - 3}" stroke="${c}" stroke-width="2"/><circle cx="${x}" cy="${y - 2}" r="3.6" fill="${c}"/>` : ''}<rect x="${x - w / 2}" y="${Y - 11}" width="${w}" height="22" rx="5" fill="${mixed(c, 24, 'var(--panel)')}" stroke="${c}" stroke-width="1.4"/><text x="${x}" y="${Y + 4.5}" font-size="13" font-weight="700" style="fill:var(--ink)">${esc(m.label)}</text>` }).join('') };
  function body(n, p, at = {}) {
    const { w, k, d, lines, lab } = p, F = skin(n), own = D.blocks !== 'pastel', c = own ? F.left : `var(--${paint(n)})`, wide = D.blocks === 'line' ? 1 : 4, out = n.tone === 'accent' ? 'stroke="var(--line)" stroke-width="5"' : `stroke="${F.edge}" stroke-width="${wide}"`, flat = f => own ? `fill="${f}" stroke="${F.edge}" stroke-width="1.6"` : `fill="${f}" stroke="${f}" stroke-width="3"`; let a = '';
    if (n.kind === 'slab') return `<g ${n.off ? 'opacity=".38"' : ''}>${trayOf(n, p, at, F)}</g>`;
    if (shapes[n.shape]) return `<g ${n.off ? 'opacity=".38"' : ''} ${n.tone === 'bad' ? 'style="filter:drop-shadow(0 0 13px var(--red))"' : ''}><g transform="scale(${p.z})">${shapes[n.shape].draw(pen(F), n)}</g></g>`;
    if (n.kind === 'cell') { const s = w / TX, B = pen(F); return `<g ${n.off ? 'opacity=".38"' : ''}>${B.box(-s / 2, -s / 2, 0, s, s, d)}${B.text(-s / 2, 0, d / 2, esc(n.label), Math.max(11, Math.min(17, w / (n.label.length * .6))))}</g>` }
    if (p.sheet) a = `<rect x="${-w}" y="${-k}" width="${2 * w}" height="${2 * k}" rx="8" fill="var(--soft)" stroke="${tone(n.tone || 'edge')}" stroke-width="1.5"/>`;
    else if (n.kind === 'person') { const s = 7; a = path([[0, k], [w, 0], [w, -s], [0, -s - k], [-w, -s], [-w, 0]], out + ` fill="${own ? F.left : 'var(--on)'}"`) + path([[-w, -s], [0, k - s], [0, k], [-w, 0]], flat(own ? F.left : '#8b909c')) + path([[w, -s], [0, k - s], [0, k], [w, 0]], flat(own ? F.right : '#6b707c')) + path([[0, -s - k], [w, -s], [0, k - s], [-w, -s]], flat(own ? F.top : '#aeb3bf')); if (n.crowd) { const u = w / 4.6; for (const [i, j] of [[1, -1], [1, 0], [0, -1], [1, 1], [0, 0], [-1, -1], [0, 1], [-1, 0], [-1, 1]]) a += figure((i + j) * u, (j - i) * u / 2 - s + 3, .42, own ? skin({ ...n, hue: (i * 3 + j + 7) % 3 ? '' : 'accent' }) : skin({ hue: ['peach', 'sky', 'lilac', 'mint', 'sand'][(i * 3 + j + 7) % 5] })) } else a += figure(0, 0, .92, F) }
    else if (n.kind === 'store') a = `<path d="M${-w} ${-d}v${d}a${w} ${k} 0 0 0 ${2 * w} 0v${-d}a${w} ${k} 0 0 0 ${-2 * w} 0z" fill="${c}" ${out}/><path d="M${-w} ${-d}v${d}a${w} ${k} 0 0 0 ${2 * w} 0v${-d}a${w} ${k} 0 0 1 ${-2 * w} 0z" fill="${D.blocks === 'hatch' ? 'none' : 'url(#side)'}"/>${D.blocks === 'hatch' ? `<path d="M0 ${k - d}v${d}a${w} ${k} 0 0 0 ${w} ${-k}v${-d}a${w} ${k} 0 0 1 ${-w} ${k}z" fill="${F.right}"/>` : ''}<ellipse cy="${-d}" rx="${w}" ry="${k}" fill="${own ? F.top : `color-mix(in oklab,${c} 62%,#fff)`}" stroke="${F.edge}" stroke-width="1.6"/>`;
    else a = path([[0, k], [w, 0], [w, -d], [0, -d - k], [-w, -d], [-w, 0]], own ? `${out} fill="${F.left}"` : `${out.replace('width="4"', 'width="7"').replace('width="5"', 'width="9"')} fill="var(--on)"`) + path([[-w, -d], [0, k - d], [0, k], [-w, 0]], flat(c)) + path([[w, -d], [0, k - d], [0, k], [w, 0]], flat(F.right)) + path([[0, -d - k], [w, -d], [0, k - d], [-w, -d]], flat(F.top)) + (own ? '' : `<path d="M${-w + 4} ${1.5 - d}L0 ${k - d}L${w - 4} ${1.5 - d}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>`);
    const face = n.icon || ({ queue: 'list' })[n.kind];
    if (face && lab && !p.sheet) { const z = p.w > 45 ? .84 : .68; a += `<g transform="translate(${-12 * z} ${(n.kind === 'store' ? -d : -d - k * .26) - 12 * z}) scale(${z})"><path d="${ICON[face] || ICON.box}" fill="none" stroke="${F.text}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></g>` }
    if (lab && F.plate && !p.sheet) a += `<rect x="${-lab.w / 2 - 5}" y="${lab.dy - lab.h / 2 - 3}" width="${lab.w + 10}" height="${lab.h + 6}" rx="4" fill="var(--bone)" stroke="${F.edge}" stroke-width="1.2"/>`;
    if (lab) lines.forEach((l, i) => { a += `<text y="${lab.dy + 4.6 + (i - (lines.length - 1) / 2) * 15}" font-size="13" font-weight="700" style="fill:${p.sheet ? 'var(--ink)' : F.text}">${esc(l)}</text>` });
    return `<g ${n.off ? 'opacity=".38"' : ''} ${n.tone === 'bad' ? 'style="filter:drop-shadow(0 0 13px var(--red))"' : ''}>${a}</g>`;
  }
  function pills(n, p) {
    return p.pills.map(q => {
      const t = q.type === 'tag' ? n.tagTone || n.tone : '', c = t ? tone(t) : 'var(--ink)', x = q.dx - q.w / 2, y = q.dy - q.h / 2; let a = `<rect x="${x}" y="${y}" width="${q.w}" height="${q.h}" rx="${Math.min(12, q.h / 2)}" fill="${t ? `color-mix(in oklab,${c} 20%,var(--panel))` : 'var(--panel)'}" stroke="${q.type === 'sub' || q.type === 'name' ? 'var(--edge)' : c}" stroke-width="1.4"/>`;
      if (q.type === 'load') { const l = n.load, f = l > .85 ? 'red' : l > .65 ? 'amber' : 'green'; a += `<rect x="${x + 10}" y="${q.dy - 3}" width="${q.w - 51}" height="6" rx="3" fill="var(--rule)"/><rect x="${x + 10}" y="${q.dy - 3}" width="${(q.w - 51) * unit(l)}" height="6" rx="3" fill="var(--${f})"/><text x="${x + q.w - 10}" y="${q.dy + 4.4}" font-size="12.5" font-weight="700" style="text-anchor:end">${Math.round(l * 100)}%</text>` }
      else if (q.type === 'cells') { const f = n.fill ?? 2; for (let i = 0; i < 5; i++) a += `<rect x="${x + 10 + i * 12.4}" y="${q.dy - 5}" width="10" height="10" rx="2" fill="var(--rule)"/><rect x="${x + 10 + i * 12.4}" y="${q.dy - 5}" width="10" height="10" rx="2" fill="var(--main)" opacity="${unit(f - (4 - i))}"/>` }
      else a += q.lines.map((s, i) => `<text x="${q.dx}" y="${y + 16 + i * 15}" font-size="12.5" font-weight="600" style="fill:${t ? c : 'var(--ink)'}">${esc(s)}</text>`).join('');
      return `<g ${n.off ? 'opacity=".6"' : ''}>${a}</g>`;
    }).join('');
  }
  /* code, charts and html sit in the slot; what stayed the same is kept, so only the change moves */
  let shown = {}, own = null;
  /* a picture of one's own: it glides to its new data, and after that may act its story out, three times; act() is 1 whenever the finished picture should stand */
  function paintOwn(now, dt = 0) {
    const k = own.ms ? unit((now - own.t0) / own.ms) : 1, api = kit(own.W, own.H, still.matches ? 0 : now / 1000), telling = play && !play.over && !play.hand;
    if (k >= 1 && dt && now - own.last < 30) { own.due = (own.due || 0) + dt; return } own.last = now;
    if (k >= 1 && !telling && !(paused && !play?.hand)) own.idle += dt + (own.due || 0); own.due = 0;
    Object.assign(api, { p: k, from: own.from, to: own.to, fade: 1, act: (sec = 4, rest = 2) => { if (still.matches) return 1; own.loops = true; if (k < 1 || telling) { api.on = true; return 1 } if (own.idle > .6 + 3 * (sec + rest)) return 1; api.on = true; if (own.idle < .6) return 1; const q = (own.idle - .6) % (sec + rest) / sec; if (q < .06) { api.fade = 1 - q / .06; return 1 } if (q >= 1) return 1; api.fade = unit((q - .06) / .05); return (q - .06) / .94 } });
    own.s.innerHTML = (D.blocks === 'hatch' ? `<defs>${hatch('own')}</defs>` : '') + own.f(blend(own.from, own.to, soft(k)), api).replaceAll('url(#hat', 'url(#own'); own.live = k < 1 || api.timed || api.on; own.now = k < 1 ? blend(own.from, own.to, soft(k)) : own.to
  }
  function fillSlot(sc, quick) {
    const was = shown; shown = sc; const code = sc.code && !o.codes; own = null; slot.style.display = code || sc.line || sc.bars || sc.html || sc.exhibit || sc.draw || sc.seq || sc.time ? '' : 'none';
    if (o.codes) { const pre = $('pre', o.codes), c = sc.code; o.codes.hidden = !c; if (c) { const now = c.lines.join('\n'); if (pre.dataset.v !== now) { pre.dataset.v = now; pre.innerHTML = c.lines.map(l => `<span>${esc(l) || ' '}</span>`).join('') } [...pre.children].forEach((s, i) => s.classList.toggle('hi', !!c.hi?.includes(i + 1))); const h = $('.hi', pre); if (h) pre.scrollTop = h.offsetTop - pre.offsetTop - 34 } }
    const W = draws.clientWidth || 640, H = innerWidth < 900 ? 330 : Math.max(120, draws.clientHeight - parseFloat(getComputedStyle(slot).paddingTop) - 8);
    if (sc.draw) { const old = was.draw === sc.draw && was.data; const top = code ? sc.code.lines.join('\n') : ''; if (!$('.own', slot) || !old || (slot.dataset.v || '') !== top) { slot.dataset.v = top; slot.innerHTML = (code ? `<pre tabindex="0">${sc.code.lines.map(l => `<span>${esc(l) || ' '}</span>`).join('')}</pre>` : '') + '<svg class="own" role="img"></svg>' } if (code) [...$('pre', slot).children].forEach((s, i) => s.classList.toggle('hi', !!sc.code.hi?.includes(i + 1))); const s = $('.own', slot); s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.style.height = H + 'px'; s.dataset.draw = sc.draw; s.setAttribute('aria-label', plain(sc.data?.alt || '')); own = { s, W, H, f: C.draws[sc.draw], from: old || sc.data || {}, to: sc.data || {}, t0: performance.now(), ms: quick || still.matches || !old ? 0 : sc.data?.pace || D.pace || 900, idle: 0, last: 0 }; paintOwn(performance.now()); return }
    if (sc.seq) { const n = was.seq?.msgs.length ?? 0; slot.innerHTML = sequence({ ...sc.seq, msgs: sc.seq.msgs.map((m, i) => [m[0], m[1], m[2], m[3], m[4], !quick && i >= n]) }, W, H); return }
    if (sc.time) { slot.innerHTML = timeline(sc.time, W, H); return }
    if (code) {
      const { lines, hi = [] } = sc.code, old = was.code?.lines;
      if (old?.join('\n') === lines.join('\n')) return [...$('pre', slot).children].forEach((s, i) => s.classList.toggle('hi', hi.includes(i + 1)));
      slot.innerHTML = `<pre tabindex="0">${lines.map((l, i) => `<span class="${hi.includes(i + 1) ? 'hi' : ''} ${old && l.trim() && !old.includes(l) ? 'fresh' : ''}">${esc(l) || ' '}</span>`).join('')}</pre>`;
    } else if (sc.bars) {
      const b = sc.bars, top = b.max || Math.max(...b.items.map(i => i.value)) || 1, same = was.bars?.items.length === b.items.length && $('.chart', slot);
      if (!same) slot.innerHTML = `<div class="chart"><h3></h3>${b.items.map(() => '<div class="bar"><span><span></span><b></b></span><i style="width:0"></i></div>').join('')}</div>`;
      const h = $('h3', slot); h.innerHTML = b.title || ''; h.style.display = b.title ? '' : 'none'; if (!same) slot.offsetWidth;
      [...slot.querySelectorAll('.bar')].forEach((r, k) => { const i = b.items[k], v = $('b', r), bar = $('i', r); $('span span', r).innerHTML = i.label; v.className = i.tone || ''; count(v, i.text ?? i.value, quick ? 0 : 600); bar.style.transitionDuration = quick ? '.12s' : ''; bar.style.width = i.value / top * 100 + '%'; bar.style.background = i.tone ? tone(i.tone) : '' });
    } else slot.innerHTML = sc.line ? line(sc.line, quick || was.line) : sc.exhibit ? exhibit(sc.exhibit) : sc.html || '';
  }
  const hud = flat => { if (flat || innerWidth < 900) return; const b = box.getBoundingClientRect(), l = [...nums.children].reduce((m, c) => Math.max(m, c.getBoundingClientRect().right), 0), r = $('.ctl', el).getBoundingClientRect(); return [l - b.left + 8, r.width ? b.right - r.left + 8 : 0, nums.getBoundingClientRect().bottom - b.top + 4] };
  const LOOK = ['label', 'sub', 'kind', 'tone', 'tag', 'tagTone', 'off', 'load', 'fill', 'hue', 'icon', 'shape', 'cells', 'marks'];
  function draw(sc, { fresh, quick } = {}) {
    if (fresh) { shown = {}; slot.innerHTML = '' }
    const was = scene.nodes || {}; scene = sc; rings = [];
    const picture = sc.nodes && Object.keys(sc.nodes).length, side = picture && ((sc.code && !o.codes) || sc.bars || sc.line || sc.html || sc.exhibit), flat = innerWidth < 640; draws.classList.toggle('two', !!side); box.style.display = picture ? '' : 'none'; fillSlot(sc, quick);
    const calm = quick || still.matches, now = performance.now();
    if (!picture || fresh) { svg?.remove(); svg = lbl = null; order = ''; cur.clear(); wires = [] }
    if (!picture) { geo = null; box.style.display = 'none'; tokens = []; $('.lg', el).innerHTML = ''; foot(); return settle() }
    const first = !svg;
    if (!svg) {
      svg = make('svg', box); svg.setAttribute('role', o.pick ? 'group' : 'img');
      svg.innerHTML = `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.4" markerHeight="5.4" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="context-stroke"/></marker><linearGradient id="side"><stop stop-color="#fff" stop-opacity=".28"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#14161c" stop-opacity=".26"/></linearGradient><pattern id="tile" width="44" height="22" patternUnits="userSpaceOnUse"><path d="M0 11 22 0 44 11 22 22z" fill="none" stroke="var(--rule)" stroke-width=".8"/></pattern><radialGradient id="glow"><stop stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>${hatch('hat')}<pattern id="spots" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="13" cy="13" r="1.3" fill="var(--rule)"/></pattern><pattern id="square" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="var(--rule)" stroke-width=".8"/></pattern><mask id="fade"><rect width="100%" height="100%" fill="url(#glow)"/></mask></defs>` + '<g></g>'.repeat(7); G = svg.querySelectorAll(':scope>g');
    }
    w0 = box.clientWidth; h0 = box.clientHeight; geo = place(sc, w0 || 640, { H: h0 || 380, fit: o.fit || fit, flat, hud: hud(flat) });
    svg.setAttribute('viewBox', `0 0 ${geo.W} ${geo.H}`); svg.style.height = flat ? geo.H + 'px' : '';
    svg.setAttribute('aria-label', Object.values(sc.nodes).map(n => n.label + (n.tag ? ` (${n.tag})` : '')).join(', '));
    G[0].innerHTML = `<rect width="100%" height="100%" fill="${D.ground === 'plain' ? 'none' : `url(#${D.ground === 'dots' ? 'spots' : sc.view === 'front' ? 'square' : 'tile'})`}" mask="url(#fade)"/>` + geo.zones.map(z => path(z.pts, 'fill="var(--ink)" fill-opacity=".045" stroke="var(--edge)" stroke-width="1.4" stroke-dasharray="6 5"') + `<text ${z.tilt ? `transform="matrix(.894 .447 -.894 .447 ${z.text.join(' ')})"` : `x="${z.text[0]}" y="${z.text[1]}"`} font-size="13" font-weight="700" style="text-anchor:start;fill:var(--dim)">${esc(z.label || '')}</text>`).join('');
    changed = [];
    let leave = 0, shift = 0, add = 0; const ids = Object.keys(sc.nodes);
    for (const [id, c] of cur) if (!sc.nodes[id]) { if (calm) { c.g.remove(); c.h.remove(); cur.delete(id) } else { leave = PACE.out; c.tw = { from: { ...c.at }, to: { ...c.at, y: c.at.y - 16, o: 0, s: .9 }, t0: now, ms: PACE.out, ease: soft }; c.gone = true } }
    for (const id of ids) { const c = cur.get(id), p = geo.nodes[id]; if (c && Math.abs(c.at.x - p.x) + Math.abs(c.at.y - p.y) > 1) shift = PACE.move }
    for (const id of ids) {
      const n = sc.nodes[id], p = geo.nodes[id], to = { x: p.x, y: p.y, s: 1, o: 1, load: n.load ?? 0, fill: n.fill ?? 2 }; let c = cur.get(id);
      if (n.kind === 'slab') { slots(n).forEach(s => { to['i:' + s.key] = s.i; to['j:' + s.key] = s.j }); (n.marks || []).forEach(m => { const [j, i = 0] = [].concat(m.at).reverse(); to['mi:' + m.label] = i; to['mj:' + m.label] = j }) }
      if (!c) {
        c = { g: make('g', G[3]), h: make('g', G[5]), at: { ...to, y: p.y - 34, s: .85, o: 0, load: 0 } }; c.g.dataset.id = id; c.g.setAttribute('class', 'nd'); cur.set(id, c); if (!first) changed.push(id);
        c.tw = { from: { ...c.at }, to, t0: now + leave * .6 + shift * .7 + add++ * PACE.gap, ms: PACE.in, ease: land };
      } else {
        if (LOOK.some(k => was[id]?.[k] !== n[k])) changed.push(id);
        c.tw = { from: { ...to, ...c.at }, to, t0: now + leave * .5, ms: n.kind === 'slab' ? 760 : PACE.move, ease: soft };
      }
      c.gone = false; c.n = n; c.p = p; c.poly = p.poly; c.turn = p.turn; c.drawn = null;
      if (calm) { c.at = to; c.tw = null }
      if (o.pick?.[id]) { const g = c.g; g.setAttribute('role', 'button'); g.setAttribute('tabindex', 0); g.setAttribute('aria-label', n.label); g.onclick = () => o.onpick(id); g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); o.onpick(id) } } }
    }
    /* what stands nearer the viewer is drawn later */
    const rank = [...cur].sort((a, b) => a[1].p.y - b[1].p.y), key = rank.map(x => x[0]).join(); if (key !== order) { order = key; const f = document.activeElement; rank.forEach(([, c]) => G[3].append(c.g)); if (f?.closest?.('.nd')) f.focus() }
    const old = new Map(wires.map(x => [x.key, x])), ready = id => { const t = cur.get(id).tw; return t ? t.t0 + t.ms * .8 : now }; let nth = 0;
    const next = geo.links.map(l => { const key = l.from + '>' + l.to, w = old.get(key); old.delete(key); return w && !w.gone ? { ...w, l } : { key, l, k: calm ? 1 : 0, o: 1, t0: Math.max(ready(l.from), ready(l.to)) + nth++ * 70 } });
    wires = [...next, ...(calm ? [] : [...old.values()].filter(w => !w.gone).map(w => ({ ...w, gone: now })))];
    const flows = [...(sc.flows || []), ...(play ? play.beats.flatMap(b => b.send || []) : [])], kinds = new Set(flows.flatMap(f => [...(f.kinds || [f.kind || 'main']), ...(f.back ? [f.backKind || 'ok'] : [])]));
    $('.lg', el).innerHTML = Object.entries(o.legend || {}).filter(([k]) => kinds.has(k)).map(([k, t]) => `<span><svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true">${shape(k)}</svg>${t}</span>`).join('');
    if (!quick) { tokens = []; G[2].innerHTML = G[4].innerHTML = G[6].innerHTML = '' }
    foot(); live = false; moving = true; frame(now);
  }
  const foot = () => { const run = play || own?.loops || (scene.nodes && scene.flows?.length && !still.matches), q = (s, on) => $(s, el).style.display = on ? '' : 'none'; q('.ctl', run); q('.bk', play); q('.fw', play); q('.re', !play); q('.pa', !play || !still.matches);  if (play) { $('.bk', el).disabled = play.i === 0; $('.fw', el).disabled = play.i === play.beats.length - 1 } const [ic, tx] = play?.over ? ['replay', T.replay] : paused ? ['play', T.play] : ['pause', T.pause]; if (pa.dataset.k !== ic) { pa.dataset.k = ic; pa.innerHTML = icon(ic) + tx } };
  /* one frame of a scene change */
  function frame(now) {
    let busy = false;
    for (const [id, c] of cur) {
      if (c.tw) {
        const { from, to, t0, ms, ease } = c.tw, k = unit((now - t0) / ms), e = ease(k), plainK = soft(k);
        for (const q in to) c.at[q] = lerp(from[q], to[q], q === 'o' ? unit(k * 1.6) : q === 'x' || q === 'y' || q === 's' ? e : plainK);
        if (c.n.kind === 'slab') for (const q in to) if (q[0] === 'j' && q[1] === ':') { const far = from[q] - to[q]; c.at['z:' + q.slice(2)] = far > 0 && k < 1 ? Math.sin(Math.PI * plainK) * Math.min(46, 20 + far * 6) : 0 }
        if (k >= 1) { c.tw = null; if (c.gone) { c.g.remove(); c.h.remove(); cur.delete(id); continue } } else busy = true;
      }
      const a = c.at, look = `${a.load.toFixed(3)} ${a.fill.toFixed(2)}${c.n.kind === 'slab' ? Object.entries(a).map(([q, v]) => q.includes(':') ? v.toFixed(2) : '').join() : ''}`; c.x = a.x; c.y = a.y;
      if (c.drawn !== look) { c.drawn = look; const n = { ...c.n, ...(c.n.load != null && { load: a.load }), ...(c.n.kind === 'queue' && { fill: a.fill }) }; c.g.innerHTML = body(n, c.p, a); c.h.innerHTML = pills(n, c.p) + (n.marks ? pointed(n, c.p, a) : '') }
      c.g.style.transform = c.h.style.transform = `translate(${a.x}px,${a.y}px) scale(${a.s})`; c.g.style.opacity = c.h.style.opacity = a.o;
    }
    wires = wires.filter(w => { if (w.gone) { w.o = 1 - unit((now - w.gone) / PACE.out); busy ||= w.o > 0; return w.o > 0 && cur.has(w.l.from) && cur.has(w.l.to) } if (w.k < 1) { w.k = unit((now - w.t0) / PACE.draw); busy ||= w.k < 1 } return true });
    G[1].innerHTML = wires.filter(w => w.k > 0).map(({ l, k, o }) => { const pts = wire(cur.get(l.from), cur.get(l.to), l.way, geo.straight), done = k > .97; return `<polyline opacity="${o}" points="${(done ? pts : upto(pts, soft(k))).map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${l.off ? 'var(--rule)' : l.tone ? tone(l.tone) : 'color-mix(in oklab,var(--ink) 82%,var(--bg))'}" stroke-width="2" stroke-linejoin="round" ${l.dash || l.off ? 'stroke-dasharray="6 5"' : ''} ${l.both && done && length(pts) > 24 ? 'marker-start="url(#ar)"' : ''} ${l.plain || !done ? '' : 'marker-end="url(#ar)"'}/>` }).join('');
    const said = wires.filter(w => w.l.box && !w.gone && w.k > .5).map(({ l, k }) => `<g opacity="${(k - .5) * 2}"><rect x="${l.box.x - l.box.w / 2}" y="${l.box.y - l.box.h / 2}" width="${l.box.w}" height="${l.box.h}" rx="${Math.min(11, l.box.h / 2)}" fill="var(--panel)" stroke="${l.tone ? tone(l.tone) : 'var(--rule)'}" stroke-width="1.2"/>${l.box.lines.map((s, i) => `<text x="${l.box.x}" y="${l.box.y - l.box.h / 2 + 15 + i * 15}" font-size="12.5" font-weight="600" style="fill:${l.tone ? tone(l.tone) : 'var(--ink)'}">${esc(s)}</text>`).join('')}</g>`).join(''); if (!lbl) lbl = make('g', svg); if (lbl.previousSibling !== G[4]) svg.insertBefore(lbl, G[5]); lbl.innerHTML = said;
    if (!busy) settle();
  }
  /* everything is in place: ring what changed, then let the traffic go */
  function settle() {
    moving = false; live = true; clock = 0;
    if (!geo) { lanesOn = []; if (play) play.need = Math.max(reading(), own ? own.ms / 1000 + 1 : 0); return }
    if (changed.length && changed.length < 4 && !still.matches) rings = changed.map(id => ({ id, t: 0 })); changed = [];
    lanesOn = play ? [] : (scene.flows || []).map(f => ({ f, born: 0, n: 0 }));
    tokens = tokens.filter(k => k.f.path.flat().every(id => geo.nodes[id])).map(k => ({ ...k, tr: trace(k.path, k.lost) }));
    if (play) { const s = play.beats[play.i].send || []; tokens = []; s.forEach(f => (f.all ? lanes(f.path) : [f.path.map(h => [].concat(h)[0])]).forEach(p => launch(f, p, f.kind, f.after))); play.need = Math.max(reading(), ...tokens.map(k => (k.f.after || 0) + (k.f.back ? 2 : 1) * k.tr.len / speed(k.f, k.tr.len) + (k.f.hold || 0) + .7)) }
    if (still.matches) { const f = play ? tokens : lanesOn.map(p => ({ f: p.f, kind: (p.f.kinds || [p.f.kind])[0], tr: trace(lanes(p.f.path)[0]) })); tokens = []; G[4].innerHTML = f.map(k => dot(along(k.tr, k.tr.first / 2), k.kind)).join(''); G[6].innerHTML = f.map(k => k.f.label ? sign(along(k.tr, k.tr.first / 2), k.f.label) : '').join('') }
  }
  /* in a play even a short hop takes long enough to follow */
  const speed = (f, len) => (play ? Math.min(280, len / .9) : 170) * (f.speed || 1), reading = () => { const b = play.beats[play.i]; return Math.max(1.5, .9 + plain(b.say).split(/\s+/).length * (C.lang === 'vi' ? .21 : .28), b.hold || 0) };
  function trace(path, lost) {
    /* along the wires; inside a block the dot is out of sight */
    const pts = [], hide = new Set(); let first = 0;
    path.slice(1).forEach((id, i) => { const l = geo.links.find(l => (l.from === path[i] && l.to === id) || (l.from === id && l.to === path[i])), w = l ? (l.from === path[i] ? l.pts : [...l.pts].reverse()) : [path[i], id].map(q => [geo.nodes[q].x, geo.nodes[q].y]); if (pts.length) hide.add(pts.length - 1); else first = length(w); pts.push(...w) });
    const seg = pts.slice(1).map((q, i) => hide.has(i) ? 26 : Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])); return { pts, seg, hide, first, len: seg.reduce((a, b) => a + b, 0) };
  }
  const launch = (f, path, kind, wait = 0) => { const lost = f.lost || Math.random() < (f.fail || 0); tokens.push({ f, path, kind, lost, tr: trace(path, lost), t: -wait }) };
  function emit(p) {
    const { f, n } = p, kind = f.kinds ? f.kinds[n % f.kinds.length] : f.kind; p.n++;
    if (f.all) return lanes(f.path).forEach(x => launch(f, x, kind));
    launch(f, f.path.map(h => { if (!Array.isArray(h)) return h; if (Array.isArray(f.pick)) { let r = Math.random() * f.pick.reduce((a, b) => a + b, 0); return h[Math.max(0, f.pick.findIndex(w => (r -= w) <= 0))] } return h[f.pick === 'random' ? Math.random() * h.length | 0 : n % h.length] }), kind);
  }
  const along = (p, d) => { let i = 0; while (i < p.seg.length - 1 && d > p.seg[i]) d -= p.seg[i++]; if (p.hide.has(i)) return null; const k = unit(d / (p.seg[i] || 1)), [a, b] = [p.pts[i], p.pts[i + 1]]; return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)] };
  const dot = (at, k, s = 1) => { if (!at) return ''; const [x, y] = at; return `<g transform="translate(${x} ${y}) scale(${s})">${shape(k)}</g>` };
  const sign = (at, s) => { if (!at) return ''; const [x, y] = at, w = s.length * 7.4 + 14, W = geo.W, cx = Math.min(W - w / 2 - 2, Math.max(w / 2 + 2, x)); return `<g transform="translate(${cx} ${y < 30 ? y + 24 : y - 22})"><rect x="${-w / 2}" y="-11" width="${w}" height="21" rx="5" fill="var(--ink)"/><text y="4" font-size="13" font-weight="600" style="fill:var(--bg)">${esc(s)}</text></g>` };
  function tick(t) {
    raf = requestAnimationFrame(tick); let dt = Math.min(.05, (t - prevT) / 1000 || 0); prevT = t;
    if (own?.live && !(innerWidth < 900 && el.getBoundingClientRect().bottom < 120)) paintOwn(t, dt);
    if (moving) return frame(t);
    if (still.matches || !live) return;
    /* a play waits while the picture is scrolled out of sight */
    if (play && innerWidth < 900 && el.getBoundingClientRect().bottom < 120) return;
    if (play && !play.over && !paused && (clock += dt) >= play.need) { if (play.i < play.beats.length - 1) return moment(play.i + 1); play.over = true; foot() }
    if (!svg) return; let out = '', top = '', floor = '';
    rings = rings.filter(r => { const p = geo.nodes[r.id], k = (r.t += dt) / 1.1; if (k >= 1 || !p) return false; const g = 1.15 + .5 * (1 - (1 - k) ** 3); floor += path([[p.x, p.y - p.w * g / 2], [p.x + p.w * g, p.y], [p.x, p.y + p.w * g / 2], [p.x - p.w * g, p.y]], `fill="none" stroke="var(--line)" stroke-width="2.6" opacity="${1 - k}"`); return true });
    const run = paused && !play?.hand ? 0 : dt; if (!play) clock += run;
    if (run) for (const p of lanesOn) if (clock >= p.born / (p.f.rate || 1) && tokens.length < 90) { p.born = Math.floor(clock * (p.f.rate || 1)) + 1; emit(p) }
    tokens = tokens.filter(k => {
      k.t += run; if (k.t < 0) return true; const { tr: p, f } = k, sp = speed(f, p.len), go = p.len / sp, wait = f.hold || .12, end = p.pts[p.pts.length - 1], put = (at, kind, s) => { out += dot(at, kind, s); if (f.label) top += sign(at, f.label) };
      if (k.t < go) return put(along(p, k.t * sp), k.kind), true;
      const since = k.t - go;
      if (k.lost) { if (since > .6) return false; const s = 1 + .4 * Math.sin(unit(since / .3) * Math.PI); out += `<path transform="translate(${end[0]} ${end[1]}) scale(${s})" opacity="${unit((.6 - since) * 5)}" d="M-7-7l14 14m0-14l-14 14" stroke="var(--red)" stroke-width="4"/>`; return true }
      if (since < .45) out += `<ellipse cx="${end[0]}" cy="${end[1]}" rx="${8 + 30 * since}" ry="${4 + 15 * since}" fill="none" stroke="${color(k.kind)}" stroke-width="2.5" opacity="${1 - since / .45}"/>`;
      if (since < wait) { if (f.hold) put(end, k.kind, 1 + .22 * Math.sin(since * 9)); return true }
      if (f.back && since < go + wait) { const at = along(p, Math.max(0, p.len - (since - wait) * sp)); out += dot(at, f.backKind || 'ok'); if (f.backLabel) top += sign(at, f.backLabel); return true }
      return since < .45;
    });
    G[2].innerHTML = floor; G[4].innerHTML = out; G[6].innerHTML = top;
  }
  /* a play: the step told in moments, each with a caption, and stoppable */
  function moment(i, hand) {
    play.i = i; play.over = false; play.hand = hand; if (hand) paused = true; clock = 0; live = false; const b = play.beats[i];
    [...cap.querySelectorAll('p')].forEach((p, k) => p.classList.toggle('on', k === i)); [...cap.querySelectorAll('.seg i')].forEach((s, k) => s.className = k <= i ? 'on' : '');
    if (hand) $('#say').textContent = plain(b.say); numbers(b.metrics); draw(b.scene); foot(); boardOn(o.board, b.board); overlay();
  }
  /* the same play, seen as a sequence */
  let ordered = false; const over = $('.over', el), vw = $('.vw', el);
  function overlay() { const can = play && play.also === 'sequence'; vw.style.display = can ? '' : 'none'; over.hidden = !(can && ordered); vw.setAttribute('aria-pressed', !over.hidden); if (!over.hidden) over.innerHTML = sequence(talk(play.beats, play.i, scene.nodes), draws.clientWidth, draws.clientHeight - 70) }
  vw.onclick = () => { ordered = !ordered; overlay() };
  function line(d, quick) {
    const W = draws.clientWidth || 640, H = innerWidth < 900 ? 320 : Math.max(150, Math.min(520, draws.clientHeight - parseFloat(getComputedStyle(slot).paddingTop) - 12)), L = 54, R = 18, head = d.title ? wrap(d.title, (W - 72) / 8.6 | 0) : [], U = 34 + head.length * 24, B = 48, all = d.series.flatMap(s => s.points), X = Math.max(...all.map(p => p[0])), X0 = Math.min(...all.map(p => p[0])), Y = d.yMax || Math.max(...all.map(p => p[1]));
    const x = v => L + (v - X0) / (X - X0) * (W - L - R), y = v => H - B - Math.min(v, Y) / Y * (H - U - B), t = (a, b, s, more = '') => `<text x="${a}" y="${b}" font-size="13" ${more}>${s}</text>`, fx = d.fx || (v => local(v, { maximumFractionDigits: 2, useGrouping: false })), fy = d.fy || fx;
    return `<svg class="${quick ? '' : 'fresh'}" role="img" aria-label="${esc(plain(d.title || ''))}" viewBox="0 0 ${W} ${H}" style="height:${H}px">${[0, .5, 1].map(k => `<line x1="${L}" x2="${W - R}" y1="${y(Y * k)}" y2="${y(Y * k)}" stroke="var(--rule)"/>${t(L - 8, y(Y * k) + 4, fy(Y * k), 'style="text-anchor:end"')}`).join('')}${[0, .5, 1].map(k => t(x(X0 + (X - X0) * k), H - B + 20, fx(X0 + (X - X0) * k), k === 1 ? 'style="text-anchor:end"' : '')).join('')}${t((L + W - R) / 2, H - 8, esc(d.x || ''))}${head.map((s, i) => `<text x="${L}" y="${18 + i * 20}" font-size="14" font-weight="700" style="text-anchor:start">${esc(s)}</text>`).join('')}${t(L, 18 + head.length * 24, esc(d.y || ''), 'style="text-anchor:start"')}${d.series.map(s => { const c = s.tone ? tone(s.tone) : 'var(--main)', e = s.points[Math.floor(s.points.length * (s.at ?? .75))]; return `<polyline pathLength="1" points="${s.points.map(p => x(p[0]) + ',' + y(p[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>${t(x(e[0]) - 8, y(e[1]) - 12, esc(s.label || ''), `font-weight="800" style="fill:${c};text-anchor:end"`)}` }).join('')}${d.mark ? `<circle cx="${x(d.mark[0])}" cy="${y(d.mark[1])}" r="9" fill="var(--ink)" stroke="var(--bg)" stroke-width="3"/>` : ''}</svg>`;
  }
  const ro = new ResizeObserver(() => { const l = (scene.line || scene.draw || scene.seq || scene.time) && draws.clientWidth, a = l || box.clientWidth, b = l ? draws.clientHeight : box.clientHeight; if (l ? Math.abs(a - w0) > 2 || Math.abs(b - h0) > 2 : svg && (Math.abs(a - w0) > 2 || (innerWidth >= 640 && Math.abs(b - h0) > 2))) { if (l) { w0 = a; h0 = b } draw(scene, { quick: true }) } }); ro.observe(draws);
  const again = () => { if (play) { paused = false; moment(0) } else draw(scene, { fresh: true }) }, hold = () => { if (play?.over) return again(); paused = !paused; if (play) play.hand = false; foot() };
  $('.re', el).onclick = again; pa.onclick = hold; $('.bk', el).onclick = () => moment(Math.max(0, play.i - 1), true); $('.fw', el).onclick = () => moment(Math.min(play.beats.length - 1, play.i + 1), true);
  raf = requestAnimationFrame(tick); stop = () => { cancelAnimationFrame(raf); ro.disconnect() };
  return {
    replay: again, pause: hold,
    show(sc, m, { quick, beats, keep, board, also } = {}) {
      play = beats?.length ? { beats, i: 0, also } : null; if (!play) { boardOn(o.board, board); overlay() } fit = keep || frame0([sc, ...(beats || []).map(b => b.scene)]); cap.hidden = !play;
      if (!play) { numbers(m, quick ? 0 : 700); return draw(sc, { quick }) }
      cap.innerHTML = `<div class="seg" aria-hidden="true">${beats.map(() => '<i></i>').join('')}</div>${beats.map(b => `<p>${b.say}</p>`).join('')}`; paused = still.matches; moment(0);
    }
  };
}

/* pages */
const fold = i => `<svg class="fold" viewBox="0 0 20 16" aria-hidden="true"><path d="M1 3a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="color-mix(in oklab,var(--${HUE[i % HUE.length]}) 72%,#14161c)"/><path d="M1 6h18v7a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="var(--${HUE[i % HUE.length]})"/></svg>`;
const nice = m => m.title.replace(/^\d+[.:]?\s*/, ''), two = i => String(i + 1).padStart(2, '0');
const isDone = l => mem.done[l.id];
function chrome(on) {
  const n = due().length + essays().length; if (on) chrome.on = on; const w = plain(C.title).split(' '), z = w.pop();
  $('#brand').innerHTML = (D.mark ? `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="${D.corners === 'square' ? 0 : 7}" fill="var(--line)"/><path transform="translate(5.500 5.500) scale(.875)" d="${ICON[D.mark]}" fill="none" stroke="var(--bg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>` : `<svg viewBox="0 0 32 32" aria-hidden="true" stroke="var(--on)" stroke-width="1.6" stroke-linejoin="round"><path d="m16 2 7 3.5v7L16 16l-7-3.500v-7z" fill="var(--peach)"/><path d="m8 15 7 3.500v7L8 29l-7-3.500v-7z" fill="var(--sky)"/><path d="m24 15 7 3.500v7L24 29l-7-3.500v-7z" fill="var(--lilac)"/></svg>`) + `<span>${esc(w.join(' '))} <i>${esc(z)}</i></span>`;
  $('#nav').innerHTML = [['learn', '#'], P && ['plan', '#plan'], C.practice?.length && ['practice', '#practice'], C.sheet?.length && ['sheet', '#cheatsheet'], bank.length && ['review', '#review']].filter(Boolean).map(([k, h]) => `<a href="${h}" ${chrome.on === k ? 'aria-current="page"' : ''}>${icon(k)}<span>${T[k]}${k === 'review' && n ? ` (${n})` : ''}</span></a>`).join('');
}
/* the course list stands beside the page, or is put away behind the menu button */
const docked = () => innerWidth >= 1200 && !['reader', 'stage'].includes(D.frame) && !mem.shut;
function aside(shut) { mem.shut = shut ? 1 : 0; save(); document.documentElement.dataset.side = shut ? 'shut' : 'open'; roomy(true) }
/* gives the text of a step the width it needs to be read without scrolling: first the key hints go, then the column grows, then the type tightens */
function roomy(anew) {
  const g = $('.gb', app), c = app.classList; if (anew) app.style.removeProperty('--guide'); c.remove('snug', 'tight'); if (!view || !g || innerWidth < 900 || innerHeight < 640 || D.frame === 'stage') return;
  const over = () => g.scrollHeight > g.clientHeight + 4, most = app.clientWidth * (D.frame === 'reader' ? .5 : .44); let w = $('.guide', app).offsetWidth;
  if (over()) c.add('snug'); while (over() && w < most) app.style.setProperty('--guide', (w = Math.min(most, w + 24)) + 'px'); if (over()) c.add('tight');
}
/* the course as folders; the one you are in is open */
function tree(id) {
  const shut = new Set([...document.querySelectorAll('.tree details')].filter(d => d.dataset.by && !d.open).map(d => d.dataset.m)), openBy = new Set([...document.querySelectorAll('.tree details')].filter(d => d.dataset.by && d.open).map(d => d.dataset.m)), at = lessons.find(l => l.id === id)?.no ?? -1, top = $('.tree')?.scrollTop || 0;
  $('#side').innerHTML = `<div class="sh">${icon('layers')}<span>${T.course}</span><span>${lessons.length} ${lessons.length > 1 ? T.lessons : T.lesson.toLowerCase()}</span><button aria-label="${T.hideside}" title="${T.hideside}">${icon('aside')}</button></div><nav class="tree" aria-label="${T.course}" style="display:block">${C.modules.map((m, i) => `<details data-m="${i}" ${i === at || openBy.has(String(i)) || (at < 0 && !i && !shut.has('0')) ? 'open' : ''}><summary>${icon('chev')}${fold(i)}<span>${two(i)}. ${nice(m)}</span><span>${m.lessons.filter(isDone).length}/${m.lessons.length}</span></summary><ul>${m.lessons.map(l => `<li>${l.steps ? `<a class="les ${isDone(l) ? 'ok' : ''}" href="${href(l.id)}" ${l.id === id ? 'aria-current="true"' : ''}>${icon(isDone(l) ? 'check' : 'file')}<span>${l.title}</span></a>` : `<span class="les">${icon('file')}<span>${l.title}<br><small>${T.planned}</small></span></span>`}</li>`).join('')}</ul></details>`).join('')}</nav><a class="prog panel" href="${P ? '#plan' : '#'}">${T.progress}<span>${lessons.filter(isDone).length} / ${lessons.length}</span>${icon('chev')}</a>`;
  $('.sh button').onclick = () => { if (docked()) { aside(true); $('#menu').focus() } else document.body.classList.remove('open') };
  $('.tree').scrollTop = top; document.querySelectorAll('.tree summary').forEach(s => s.onclick = () => { s.parentElement.dataset.by = 1 });
}
function look() { document.documentElement.dataset.look = mem.look || C.look || 'dark' }
/* search: every step, from the header */
function finder() {
  const q = $('#q'), hits = $('#hits'), shut = () => { hits.hidden = true };
  q.placeholder = T.search; q.setAttribute('aria-label', T.search); $('.find').insertAdjacentHTML('afterbegin', icon('search'));
  q.oninput = () => {
    const w = q.value.toLowerCase().split(/\s+/).filter(Boolean); if (!w.length) return shut(); hits.hidden = false;
    const hit = written.flatMap(l => l.steps.map((s, i) => { const t = (s.title + ' ' + s.short).toLowerCase(), b = (l.title + ' ' + plain([].concat(s.body || [], s.takeaways || [], s.callout?.text || '', s.read ? [s.read.part, ...s.read.look] : []).join(' '))).toLowerCase(); return w.every(x => t.includes(x) || b.includes(x)) ? { l, s, i, n: w.filter(x => t.includes(x)).length } : null })).filter(Boolean).sort((a, b) => b.n - a.n).slice(0, 12);
    hits.innerHTML = hit.length ? hit.map(({ l, s, i }) => `<a href="${href(l.id, i)}"><b>${s.title}</b><span class="dim">${l.title}, ${T.step.toLowerCase()} ${i + 1}</span></a>`).join('') : `<p>${T.none}</p>`;
  };
  q.onfocus = () => { if (q.value) q.oninput() }; q.onkeydown = e => { if (e.key === 'Enter') $('a', hits)?.click(); if (e.key === 'Escape') { shut(); q.blur() } };
  addEventListener('click', e => { if (!e.target.closest('.find') || e.target.closest('#hits a')) shut(); if (!e.target.closest('#side,#menu,.find')) document.body.classList.remove('open') });
  addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (innerWidth < 900) document.body.classList.add('open'); q.focus(); q.select() } if (e.key === 'Escape') document.body.classList.remove('open') });
  const menu = $('#menu'), lk = $('#look'); menu.innerHTML = icon('menu'); menu.setAttribute('aria-label', T.menu); menu.onclick = () => { if (mem.shut && innerWidth >= 1200 && !['reader', 'stage'].includes(D.frame)) { aside(false); $('.sh button').focus() } else document.body.classList.toggle('open') }; document.documentElement.dataset.side = mem.shut ? 'shut' : 'open';
  let last = innerWidth + 'x' + innerHeight; addEventListener('resize', () => { const now = innerWidth + 'x' + innerHeight; if (now !== last) { last = now; roomy(true) } }); document.fonts?.ready.then(() => roomy());
  lk.innerHTML = icon('look'); lk.setAttribute('aria-label', T.look); lk.title = T.look; lk.onclick = () => { mem.look = (mem.look || C.look) === 'light' ? 'dark' : 'light'; save(); look() }; look();
}
const page = html => { app.className = 'page panel'; app.innerHTML = html };
function home() {
  chrome('learn'); const at = mem.at && lesson(mem.at[0]) ? mem.at : null;
  page(`<div class="hero"><div><h1>${C.title}</h1><p style="margin:14px 0 18px">${C.description}</p><a class="btn go" href="${at ? href(...at) : href(written[0].id)}">${at ? `${T.resume}: ${lesson(at[0]).title}` : T.start}${icon('next')}</a></div>${P ? `<div class="can panel"><h2>${T.outcomes}</h2><ul>${P.outcomes.map(o => `<li>${o.text}</li>`).join('')}</ul></div>` : ''}</div>${C.modules.map((m, i) => `<section class="mod"><h2>${fold(i)}${two(i)}. ${nice(m)}</h2><div class="grid">${m.lessons.map(l => l.steps ? `<a class="card" href="${href(l.id)}"><h3>${l.title}</h3><p>${l.summary}</p><span class="dim">${mins(l)}, ${l.steps.length} ${T.steps}</span>${isDone(l) ? ` <b class="good">✓</b>` : ''}</a>` : `<div class="card soon"><h3>${l.title}</h3><p>${l.summary}</p><span>${T.planned}</span></div>`).join('')}</div></section>`).join('')}`);
}
let view = null;
const builds = l => { const from = P ? [...new Set(arr(l.uses).map(u => written.find(x => arr(x.teaches).includes(u))).filter(x => x && x.id !== l.id))] : []; return from.length ? `<p class="dim">${T.builds}: ${from.map(x => `<a href="${href(x.id)}">${x.title}</a>`).join(', ')}</p>` : '' };
const BADGE = { problem: 'red', technique: 'main', solution: 'green', tradeoff: 'amber', insight: 'violet', example: 'main', yourturn: 'violet', reading: 'green', recap: 'line' };
/* the minutes of a lesson, and beside them those spent in the source */
const toRead = l => (l.steps || []).reduce((n, s) => n + (s.read?.minutes || 0), 0), mins = l => `${l.minutes} ${T.min}${toRead(l) ? ` + ${toRead(l)} ${T.reading.toLowerCase()}` : ''}`;
const source = k => P?.sources?.[k] || {}, pageOf = (x, cls) => `<a class="${cls}" href="${esc(x.url)}" target="_blank" rel="noopener">`;
function learn(l, i) {
  chrome('learn'); mem.at = [l.id, i]; if (i === l.steps.length - 1) mem.done[l.id] = 1; save();
  if (view?.id !== l.id) {
    app.className = 'lesson'; const g = l.goals || [], table = l.steps.some(s => s.board || s.play?.some(b => b.board)) ? '<section class="board panel" hidden></section>' : '';
    app.innerHTML = `<section class="mid panel"><div class="head"><div><p class="crumb">${two(l.no)}. ${nice(l.mod)}<i>/</i>${T.lesson} ${l.mod.lessons.findIndex(x => x.id === l.id) + 1} ${T.of} ${l.mod.lessons.length}</p><h1>${l.title}</h1><p class="sum">${l.summary}</p></div><div class="pills"><span class="pl" style="--c:var(--amber)">${icon('clock')}${mins(l)}</span><span class="pl" style="--c:var(--violet)">${icon('steps')}${l.steps.length} ${T.steps}</span></div></div><div class="stage"></div><div class="time panel"><div class="th"><b>${T.inlesson}</b><span></span></div><ol class="rail"></ol></div>${D.board === 'dock' ? table : ''}</section><div class="guide"><div class="txt panel step"></div>${D.code === 'panel' && innerWidth >= 900 && l.steps.some(s => s.scene?.code) ? `<section class="codes panel" hidden><h3>${T.code}</h3><pre tabindex="0"></pre></section>` : ''}${D.board === 'dock' ? '' : table}${g.length ? `<div class="goals panel"><h3>${T.goals}</h3><ul>${g.map(x => `<li><a href="${href(l.id, x.step - 1)}" data-n="${x.step}"><i>${icon('check')}</i><span>${x.text}</span></a></li>`).join('')}</ul></div>` : ''}</div>`;
    const scs = scenes(l.steps), bds = boards(l.steps), pls = l.steps.map((s, k) => beats(s, scs[k], bds[k]));
    view = { id: l.id, st: stage($('.stage', app), { ...l, board: $('.board', app), codes: $('.codes', app) }), sc: scs, bd: bds, pl: pls, at: i };
  }
  const s = l.steps[i], txt = $('.txt', app), last = i === l.steps.length - 1, nx = written[written.findIndex(x => x.id === l.id) + 1];
  document.title = `${s.title} · ${C.title}`; $('#say').textContent = `${T.step} ${i + 1} ${T.of} ${l.steps.length}`; $('#skip').textContent = T.skipto;
  $('.rail', app).innerHTML = l.steps.map((x, k) => `<li class="${k < i ? 'past' : k === i ? 'now' : ''}"><a href="${href(l.id, k)}" aria-label="${T.step} ${k + 1}: ${esc(plain(x.short))}" ${k === i ? 'aria-current="step"' : ''}>${k + 1}</a><span>${x.short}</span></li>`).join('');
  $('.th span', app).textContent = `${T.step} ${i + 1} ${T.of} ${l.steps.length}`; mem.far ??= {}; mem.far[l.id] = Math.max(mem.far[l.id] || 0, i + 1); save(); tree(l.id);
  app.querySelectorAll('.goals a').forEach(a => a.classList.toggle('ok', +a.dataset.n <= mem.far[l.id]));
  const top = `<div class="gh"><span>${T.step} ${i + 1} / ${l.steps.length}</span><span class="pl" style="--c:var(--${BADGE[s.chapter] || 'dim'})">${T[s.chapter]}</span></div>`;
  const foot = `<div class="next"><a class="btn" ${i ? `href="${href(l.id, i - 1)}"` : 'href="#"'}>${icon('back')}${T.back}</a>${last ? `<a class="btn go" href="${nx ? href(nx.id) : '#'}"><span>${nx ? `${T.finish}: ${nx.title}` : T.done}</span>${icon('next')}</a>` : `<a class="btn go" href="${href(l.id, i + 1)}"><span>${T.next}: ${l.steps[i + 1].short}</span>${icon('next')}</a>`}</div><p class="keys"><kbd>←</kbd><kbd>→</kbd><span>${T.keystep}</span><kbd>R</kbd><span>${T.replay.toLowerCase()}</span><kbd>Space</kbd>${T.pause.toLowerCase()}</p>`;
  txt.style.setProperty('--from', i < view.at ? '-14px' : '14px'); view.at = i;
  const show = () => { { const e = $('.stage', app); e.classList.toggle('rest', s.pic?.role === 'none' || !!s.read); e.dataset.role = s.pic?.role || ''; e.dataset.say = s.pic?.say || '' } view.st.show(view.sc[i], s.metrics, { beats: view.pl[i], board: view.bd[i], also: s.also }) };
  const words = () => {
    const co = s.callout;
    const C3 = { '+': 'green', '-': 'red', '−': 'red' };
    return `${paras(s.body)}<div class="ex"></div>${s.takeaways ? `<div class="rc"></div>` : ''}${co ? note(co.kind, T[co.kind === 'next' ? 'coming' : co.kind], paras(co.text)) : ''}${s.changes ? `<p class="sub">${T.changed}</p><ul class="chg">${s.changes.map(c => `<li data-s="${c[0]}" style="--c:var(--${C3[c[0]] || 'amber'})">${c.slice(1).trim()}</li>`).join('')}</ul>` : ''}${i ? '' : builds(l)}${i === 0 && l.goals ? note('right', T.goals, `<ul>${l.goals.map(g => `<li>${g.text}</li>`).join('')}</ul>`, 'g1') : ''}`;
  };
  const extras = () => {
    if (s.explore) {
      const ex = $('.ex', txt), v = Object.fromEntries(s.explore.inputs.map(x => [x.id, x.value]));
      ex.innerHTML = s.explore.inputs.map(x => `<label class="sl"><span><span>${x.label}</span><b data-o="${x.id}"></b></span><input id="x-${x.id}" type="range" min="${x.min}" max="${x.max}" step="${x.step || 1}" value="${x.value}"></label>`).join('');
      const run = quick => { for (const x of s.explore.inputs) $(`[data-o="${x.id}"]`, ex).textContent = (x.show || (n => local(n) + (x.unit || '')))(v[x.id]); const r = s.explore.run(v); view.st.show(resolve(r.scene, view.sc[i]), r.metrics || s.metrics, { quick, board: merge(view.bd[i] && { ...view.bd[i], fresh: [] }, r.board) }) };
      ex.oninput = e => { v[e.target.id.slice(2)] = +e.target.value; run(true) }; run();
    }
    if (s.takeaways) {
      const rc = $('.rc', txt), list = `<ul>${s.takeaways.map(t => `<li>${t}</li>`).join('')}</ul>`;
      rc.innerHTML = `<label for="note-${l.id}"><b>${s.recall || T.recall}</b></label><textarea id="note-${l.id}" style="margin:8px 0 4px"></textarea><p class="dim" style="font-size:14px">${T.saved}</p><div class="tk"><button>${T.reveal}</button></div>`;
      const ta = $('textarea', rc); ta.value = mem.notes[l.id] || ''; ta.oninput = () => { mem.notes[l.id] = ta.value; save() };
      $('.tk button', rc).onclick = () => { $('.tk', rc).innerHTML = list; roomy() };
    }
  };
  /* a reading: what to look for, the page itself, then questions with the page closed */
  const reading = () => {
    const r = s.read, from = arr(r.from).map(source), rest = () => { if (!$('.next', txt)) txt.insertAdjacentHTML('beforeend', foot); roomy() };
    const quiz = n => {
      const q = r.ask[n];
      $('.gb', txt).innerHTML = `<p class="dim">${n ? '' : T.closeit + ' '}${n + 1} ${T.of} ${r.ask.length}</p><h2>${q.q}</h2><div class="pq"></div>`; $('.gb', txt).scrollTop = 0;
      ask($('.pq', txt), q, () => { if (n === r.ask.length - 1) { mem.read[l.id] = 1; save(); return rest() } $('.pq', txt).insertAdjacentHTML('beforeend', `<button class="go more">${T.next}${icon('next')}</button>`); $('.more', txt).onclick = () => { quiz(n + 1); roomy() }; roomy() });
      if (innerWidth < 900) txt.scrollIntoView({ block: 'start' });
    };
    txt.innerHTML = `${top}<div class="gb"><h2>${s.title}</h2>${paras(s.body)}<div class="rd"><p><b>${r.part}</b><span class="dim">${from.length > 1 ? '' : from[0].name + ', '}${r.minutes} ${T.min}</span></p><div class="row">${from.map((x, k) => `${pageOf(x, `btn ${k || mem.read[l.id] ? '' : 'go'}`)}${icon('page')}${from.length > 1 ? x.name : T.openit}</a>`).join('')}</div></div><h3>${T.lookfor}</h3><ul>${r.look.map(x => `<li>${x}</li>`).join('')}</ul>${r.stuck?.length ? `<h3>${T.stuck}</h3>${r.stuck.map(x => `<details class="hd"><summary>${icon('chev')}<span>${x.at}</span></summary>${paras(x.help)}</details>`).join('')}<p class="dim">${T.askmore}</p>` : ''}</div><div class="next did"><button class="hr">${icon('check')}${T.haveread}</button><button class="link skip">${T.later}</button></div>`;
    const start = () => { txt.querySelectorAll('.next,.keys').forEach(x => x.remove()); quiz(0); roomy() }, on = () => { txt.querySelectorAll('.rd .go').forEach(b => b.classList.remove('go')); $('.gb', txt).append($('.hr', txt)); $('.did', txt).remove(); rest() };
    $('.hr', txt).onclick = start; $('.skip', txt).onclick = on; if (mem.read[l.id]) on();
    txt.querySelectorAll('.hd').forEach(d => d.ontoggle = () => roomy()); show(); roomy();
  };
  const read = () => { txt.innerHTML = `${top}<div class="gb"><h2>${s.title}</h2>${words()}</div>${foot}`; roomy(); if (!s.explore) show(); extras(); roomy() };
  if (s.read) reading(); else if (s.predict && !mem.q[qid(s.predict)]) {
    $('.stage', app).classList.remove('rest');
    const p = Math.max(0, i - 1); const e = view.pl[p].at(-1); view.st.show(e?.scene || view.sc[p], e?.metrics || l.steps[p].metrics, { board: e ? e.board : view.bd[p], keep: frame([view.sc[p], ...view.pl[p].map(b => b.scene)]) });
    txt.innerHTML = `${top}<div class="gb"><h2>${s.predict.q}</h2><div class="pq"></div><div class="rest"></div></div>`;
    ask($('.pq', txt), s.predict, () => { $('.skip', txt)?.remove(); $('.rest', txt).innerHTML = `<h2>${s.title}</h2>${words()}`; txt.insertAdjacentHTML('beforeend', foot); if (!s.explore) show(); extras(); roomy() }, `<button class="link skip">${T.skip}</button>`);
    $('.skip', txt).onclick = () => { read(); if (innerWidth < 900) $('.stage', app).scrollIntoView({ block: 'start' }) }; roomy();
  } else read();
}
function practice() {
  chrome('practice'); app.className = 'page panel'; const by = {}; C.practice.forEach(p => (by[p.kind] ??= []).push(p));
  app.innerHTML = `<h1>${T.practice}</h1><div class="grid">${Object.entries(by).map(([k, ps]) => `${ps.map(p => `<a class="card" href="#try-${p.id}"><span class="pl" style="--c:var(--${{ choice: 'main', spot: 'amber', quiz: 'line', drill: 'violet', essay: 'line' }[k]})">${T[k]}</span>${P?.capstone === p.id ? ` <span class="pl">${T.capstone}</span>` : ''}<h3>${p.title}</h3><p>${p.blurb}</p><span class="dim">${p.minutes || 3} ${T.min}${mem.done['p:' + p.id] ? ' ✓' : ''}</span></a>`).join('')}`).join('')}</div>`;
}
function exercise(p) {
  chrome('practice'); const fin = () => { mem.done['p:' + p.id] = 1; save() }, head = `<div class="head"><div><p class="crumb"><a href="#practice">${T.practice}</a><i>/</i>${T[p.kind]}</p><h1>${p.title}</h1></div></div>`; app.className = 'page panel';
  if (p.kind === 'essay') return essay(p, head, fin);
  if (p.kind === 'quiz') { app.innerHTML = head; return run(app, p.questions, fin) }
  if (p.kind === 'drill') {
    const round = () => {
      const qs = p.round(); let left = qs.length;
      app.innerHTML = `${head}<p>${p.rule || ''}</p>${p.handy ? note('tip', T.sheet, `<p>${p.handy.join('<br>')}</p>`) : ''}${qs.map((q, i) => `<form class="card" style="margin:14px 0"><label for="d${i}">${q.q}</label><div class="row" style="margin-top:10px"><input id="d${i}" inputmode="decimal" autocomplete="off" style="width:150px"><span>${q.unit || ''}</span><button>${T.check}</button></div><div aria-live="polite"></div></form>`).join('')}<button class="go" id="again">${T.again}</button>`;
      app.querySelectorAll('form').forEach((f, i) => f.onsubmit = e => { e.preventDefault(); const q = qs[i], v = typed($('input', f).value); if (isNaN(v)) { f.lastElementChild.innerHTML = `<p class="bad" style="margin:8px 0 0">${T.number}</p>`; return $('input', f).focus() } const k = q.factor || p.factor || 1.05, ok = q.answer === 0 ? v === 0 : v / q.answer <= k && v / q.answer >= 1 / k; f.lastElementChild.innerHTML = note(ok ? 'right' : 'wrong', `${ok ? T.right : T.wrong} ${local(+q.answer.toPrecision(3), { maximumFractionDigits: 20 })} ${q.unit || ''}`, paras(q.working)); if (!f.dataset.d) { f.dataset.d = 1; --left || fin() } });
      $('#again').onclick = round;
    }; return round();
  }
  app.className = 'lesson'; app.innerHTML = `<section class="mid panel">${head}<div class="stage"></div></section><div class="guide"><div class="txt panel"><div class="gb"></div></div></div>`;
  const spot = p.kind === 'spot', opts = spot ? Object.entries(p.targets) : shuffle(Object.entries(p.options)), txt = $('.gb', app), tried = {};
  const st = stage($('.stage', app), { ...p, fit: frame([p.start.scene, ...opts.map(([, o]) => resolve(o.scene, p.start.scene)), ...opts.flatMap(([, o]) => beats(o, resolve(o.scene, p.start.scene)).map(b => b.scene))]), pick: spot ? p.targets : null, onpick: id => pick(id) }), start = p.start.scene;
  const list = () => `${paras(p.brief)}<h3>${p.ask}</h3><div class="opts">${opts.map(([k, o]) => `<button data-k="${k}" class="${tried[k] ? tried[k] : ''}">${spot ? start.nodes[k].label : o.text}</button>`).join('')}</div>`;
  const reset = () => { txt.innerHTML = list() + `<p class="dim">${T.all}</p>`; st.show(start, p.start.metrics) };
  const pick = k => {
    const o = (spot ? p.targets : p.options)[k], v = o.verdict; tried[k] = v === 'best' ? 'r' : v === 'bad' ? 'w' : ' '; fin();
    { const sc = resolve(o.scene, start), m = o.metrics || p.start.metrics; st.show(sc, m, { beats: beats({ ...o, metrics: m }, sc) }) }
    txt.innerHTML = `${list()}<div aria-live="polite">${note({ best: 'right', bad: 'wrong', ok: 'tip' }[v], o.title, `${paras(o.why)}${o.see ? `<p>${see(o.see)}</p>` : ''}`)}</div>${v === 'best' ? note('idea', T.takeaway, `<p>${p.takeaway}</p>${see(p.see)}`) : ''}<button id="undo">${T.undo}</button>`; $('#undo').onclick = reset; if (innerWidth >= 900) $('[aria-live]', txt).scrollIntoView({ block: 'center' });
  };
  txt.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) pick(b.dataset.k) }); reset();
}
/* an answer written from memory, then marked by its writer against the real points */
function essay(p, head, fin) {
  mem.e ??= {}; const all = p.parts.flatMap(x => x.points), was = mem.e[p.id], key = 'p:' + p.id, num = (a, b) => `${a} / ${b} ${T.points}`;
  app.innerHTML = `${head}<div class="es slim"><h2>${p.ask}</h2>${was ? `<p class="dim">${T.last}: ${num(was.n, all.length)}</p>` : ''}<label for="es" class="sub" style="display:block">${T.draft}</label><textarea id="es"></textarea><p class="dim" style="font-size:13px;margin-top:6px">${T.saved}</p><div class="row"><button id="fr">${T.frame}</button><button class="go" id="cp">${T.compare}${icon('next')}</button></div><div id="out" aria-live="polite"></div></div>`;
  const ta = $('#es'), out = $('#out'); ta.value = mem.notes[key] || ''; ta.oninput = () => { mem.notes[key] = ta.value; save() };
  $('#fr').onclick = () => { out.innerHTML = note('tip', p.title, `<ul>${p.parts.map(x => `<li>${x.title}: ${x.points.length} ${T.points}</li>`).join('')}</ul>`) };
  $('#cp').onclick = () => {
    let i = 0; out.innerHTML = `<p style="margin:18px 0 0">${T.tick}</p>${p.parts.map(x => `<fieldset><legend>${x.title}<span></span></legend>${x.points.map(t => `<label class="tick ${was?.miss?.includes(i) ? 'again' : ''}"><input type="checkbox" data-i="${i++}"><span>${t}</span></label>`).join('')}</fieldset>`).join('')}<div class="tot"><b></b><button class="go" id="fi">${T.finishit}</button></div><div id="rs"></div>`;
    const boxes = [...out.querySelectorAll('input')], tally = () => { out.querySelectorAll('fieldset').forEach(f => { const b = [...f.querySelectorAll('input')]; $('legend span', f).textContent = `${b.filter(x => x.checked).length} / ${b.length}` }); $('.tot b', out).textContent = num(boxes.filter(x => x.checked).length, boxes.length) };
    out.onchange = tally; tally(); out.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
    $('#fi').onclick = () => {
      const miss = boxes.filter(x => !x.checked).map(x => +x.dataset.i), n = boxes.length - miss.length, ok = n >= boxes.length * .8, box = ok ? Math.min(5, (was?.box || 0) + 1) : 0;
      mem.e[p.id] = { n, miss, box, due: Date.now() + [1, 1, 3, 7, 16, 35][box] * 864e5 }; fin(); chrome();
      let k = 0; const gaps = p.parts.map(x => { const g = x.points.filter(() => miss.includes(k++)); return g.length ? `<li><b>${x.title}</b>${x.see ? ` (${see(x.see)})` : ''}<ul>${g.map(t => `<li>${t}</li>`).join('')}</ul></li>` : '' }).join('');
      $('#rs').innerHTML = `${note(ok ? 'right' : 'warn', num(n, boxes.length), gaps ? `<p>${T.missed}:</p><ul>${gaps}</ul>` : `<p>${T.full}</p>`)}<button id="rw">${T.rewrite}</button>`;
      $('#rw').onclick = () => { mem.notes[key] = ''; save(); exercise(p); scrollTo(0, 0); app.scrollTop = 0 }; $('#rs').scrollIntoView({ block: 'nearest' });
    };
  };
}
function run(el, qs, fin) {
  let i = 0, good = 0; const box = document.createElement('div'); box.className = 'slim'; el.append(box);
  const step = () => {
    if (i >= qs.length) { box.innerHTML = `<h2>${good} / ${qs.length} ${T.score}</h2><p style="margin-top:12px"><a href="#review">${T.review}</a></p>`; return fin?.() }
    const q = qs[i]; box.innerHTML = `<span class="dim">${i + 1} ${T.of} ${qs.length}</span><h2 style="margin:6px 0 4px">${q.q}</h2><div class="a"></div><div class="b"></div>`;
    ask($('.a', box), q, ok => { good += ok; $('.b', box).innerHTML = `${q.see ? `<p>${see(q.see)}</p>` : ''}<button class="go">${T.next}${icon('next')}</button>`; $('.b button', box).onclick = () => { i++; step() } });
  }; step();
}
function review() { chrome('review'); app.className = 'page panel'; const d = shuffle(due()), es = essays(); app.innerHTML = `<div class="head"><div><h1>${T.review}</h1><p>${d.length + es.length ? `${d.length + es.length} ${T.due}` : T.nothing}</p></div></div>${es.length ? `<div class="grid">${es.map(p => `<a class="card" href="#try-${p.id}"><span class="pl">${T.essay}</span><h3>${p.title}</h3><span class="dim">${T.last}: ${mem.e[p.id].n} / ${p.parts.flatMap(x => x.points).length} ${T.points}</span></a>`).join('')}</div>` : ''}`; if (d.length) run(app, d) }
function plan() {
  chrome('plan'); app.className = 'page panel'; const seen = new Set(), order = lessons.flatMap(l => arr(l.teaches).filter(i => !seen.has(i) && seen.add(i)).map(i => ({ i, l }))), name = r => { const [id, n] = r.split('/'), p = C.practice?.find(p => p.id === id); return p ? `<a href="#try-${id}">${p.title}</a>` : see(`${id}/${n || 1}`) };
  app.innerHTML = `<h1>${T.plan}</h1><p style="margin-top:10px">${P.learner}</p><h2 style="margin-top:28px">${T.outcomes}</h2><div class="grid">${P.outcomes.map(o => `<div class="card"><h3>${o.text}</h3><span class="dim">${T.provedby}: ${arr(o.evidence).map(name).filter(Boolean).join(', ') || T.planned}</span></div>`).join('')}</div>${(list => list.length ? `<h2>${T.readings}</h2><ol class="ideas">${list.map(({ l, s, n }) => `<li><div><b><a href="${href(l.id, n)}">${arr(s.read.from).map(k => source(k).name).join(' · ')}</a></b><span class="dim">${l.title}, ${s.read.minutes} ${T.min}. ${s.read.part}</span></div><span class="st ${mem.read[l.id] ? 'ok' : 'new'}">${mem.read[l.id] ? T.isread : T.toread}</span></li>`).join('')}</ol>` : '')(written.flatMap(l => l.steps.map((s, n) => ({ l, s, n })).filter(x => x.s.read)))}<h2>${T.ideas}</h2><p style="margin-top:8px">${T.ideasNote}</p><ol class="ideas">${order.map(({ i, l }) => { const x = P.ideas[i], s = l.steps ? state(i) : ''; return `<li><div><b>${x.name}</b><span class="dim">${l.steps ? `<a href="${href(l.id)}">${l.title}</a>` : `${l.title}, ${T.planned.toLowerCase()}`}${arr(x.needs).length ? ` · ${T.needs} ${arr(x.needs).map(n => P.ideas[n].name.toLowerCase()).join(', ')}` : ''}</span></div><span class="st ${s}">${s ? T['at_' + s] : ''}</span></li>` }).join('')}</ol>`;
}
function sheet() {
  chrome('sheet'); app.className = 'page panel';
  app.innerHTML = `<h1>${T.sheet}</h1>${C.sheet.map(s => `<h2 style="margin-top:32px">${s.title}</h2>${s.note ? `<p style="margin-top:8px">${s.note}</p>` : ''}<div class="grid">${s.cards.map(c => `<div class="card"><h3>${c.title}</h3>${paras(c.text)}${(c.rows || []).map(([a, b]) => `<div class="kv"><span>${a}</span><b>${b}</b></div>`).join('')}${c.list ? `<ul>${c.list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}${c.see ? `<p style="margin:12px 0 0">${see(c.see)}</p>` : ''}</div>`).join('')}</div>`).join('')}`;
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1)), m = /^(.+)-(\d+)$/.exec(h), l = m && lesson(m[1]), p = h.startsWith('try-') && C.practice?.find(x => 'try-' + x.id === h), same = l && view?.id === l.id;
  document.body.classList.remove('open'); if (!same) { stop(); view = null; app.style.removeProperty('--guide'); if (!l) tree() } document.title = C.title;
  if (l) learn(l, Math.min(l.steps.length, Math.max(1, +m[2])) - 1); else if (p) exercise(p); else if (h === 'practice' && C.practice) practice(); else if (h === 'cheatsheet' && C.sheet) sheet(); else if (h === 'review') review(); else if (h === 'plan' && P) plan(); else home();
  if (!same) { scrollTo(0, 0); app.scrollTop = 0; if (route.ran) app.focus({ preventScroll: true }) } else { if (innerWidth < 900) $('.stage', app).scrollIntoView({ block: 'start' }); if (document.activeElement === document.body) ($('.next .go', app) || app).focus({ preventScroll: true }) }
}
/* no scrollbars: a fading edge says there is more to the side */
const edges = () => { document.querySelectorAll('.gb,.tree,#hits').forEach(x => x.classList.toggle('under', x.scrollHeight - x.scrollTop - x.clientHeight > 6 && x.scrollHeight > x.clientHeight + 6)); return document.querySelectorAll('.rail,pre,#nav').forEach(x => x.classList.toggle('more', x.scrollWidth - x.scrollLeft - x.clientWidth > 3)) };
addEventListener('scroll', edges, { capture: true, passive: true }); new ResizeObserver(edges).observe(app); new MutationObserver(edges).observe(app, { childList: true, subtree: true });
addEventListener('hashchange', route);
addEventListener('keydown', e => {
  if (e.target.closest?.('input,textarea') || e.metaKey || e.ctrlKey || e.altKey || !view) return;
  const [id, i] = mem.at, n = lesson(id).steps.length;
  if (e.key === 'ArrowRight' && i < n - 1) location.hash = href(id, i + 1); else if (e.key === 'ArrowLeft' && i) location.hash = href(id, i - 1); else if (e.key === 'r') view.st.replay(); else if (e.key === ' ' && !e.target.closest?.('button,a,[role=button]')) { e.preventDefault(); view.st.pause() }
});
$('#skip').textContent = T.skipnav; finder(); route(); route.ran = true;
