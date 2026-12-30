#!/usr/bin/env node
// Checks a course file and writes it as one self-contained HTML page.
// usage: node build.mjs course.js out.html      build the page
//        node build.mjs course.js --plan       print and check the curriculum only
//        node build.mjs course.js --plan plan.md   the same, and write it as a page to read and agree on
//        node build.mjs course.js --check      check everything, write nothing
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve as abs, dirname, join } from 'node:path';
const [src, out] = process.argv.slice(2).filter(a => !a.startsWith('--')), planOnly = process.argv.includes('--plan'), only = planOnly || process.argv.includes('--check');
if (!src || (!out && !only)) { console.error('usage: node build.mjs course.js out.html | --plan [plan.md] | --check'); process.exit(2) }
const A = join(dirname(new URL(import.meta.url).pathname), '..', 'assets');
const { place, scenes, resolve, beats, lanes, frame, boards, rowsOf, shapes, inside, over, meet, upto } = await import(pathToFileURL(join(A, 'geo.js')));
const ICONS = [...readFileSync(join(A, 'engine.js'), 'utf8').match(/const ICON = \{([^}]+)\}/)[1].matchAll(/([a-z]+): '/g)].map(m => m[1]);
const { iso, pen } = await import(pathToFileURL(join(A, 'shapes.js')));
const { drawTools } = await import(pathToFileURL(join(A, 'draw.js')));
const { THEMES, HUES, themeOf, flaws, css, DESIGN, designOf, designCss, fontsOf } = await import(pathToFileURL(join(A, 'themes.js')));
const text = readFileSync(src, 'utf8');
const parsed = spawnSync(process.execPath, ['--input-type=module', '--check', '-'], { input: text, encoding: 'utf8' });
if (parsed.status) { console.error(`ERROR  ${src} does not parse\n` + parsed.stderr.split('\n').slice(0, 5).map(l => l.length > 300 ? l.slice(0, 300) + '…' : l).join('\n').replace('[stdin]', src)); process.exit(1) }
const C = await import('data:text/javascript;base64,' + Buffer.from(text).toString('base64')).then(m => m.default, e => { console.error(`ERROR  ${src}: ${String(e.message).replace(/data:text[^"' ]+/g, src).slice(0, 300)}`); process.exit(1) });
const SYL = C.lang === 'vi' ? 1.4 : 1; // Vietnamese puts a space between syllables, so a sentence counts more words
Object.assign(shapes, C.shapes);
const words0 = existsSync(join(A, `ui.${C.lang}.js`)) ? (await import(pathToFileURL(join(A, `ui.${C.lang}.js`)))).default : {};
const errs = [], warns = [], err = (w, m) => errs.push(`${w}: ${m}`), warn = (w, m) => warns.push(`${w}: ${m}`);
const CH = ['example', 'yourturn', 'reading', 'setup', 'problem', 'technique', 'solution', 'tradeoff', 'insight', 'recap'], KINDS = ['box', 'person', 'store', 'queue', 'note', 'slab', 'cell'], TONES = ['good', 'bad', 'warn', 'accent'], FLOW = ['main', 'ok', 'bad', 'warn', 'alt'];
const every = C.modules.flatMap(m => m.lessons), lessons = every.filter(l => l.steps), arr = x => [].concat(x || []), L = Object.fromEntries(lessons.map(l => [l.id, l]));
const NEED = { know: 2, explain: 5, deep: 10 }; // minutes a question takes, by how far the learner must get with it
const READ = { full: 'read in full', part: 'read in part', no: 'not read' }, SHAPES = ['chain', 'fade', 'contrast', 'explore', 'walk'], ROLES = { place: 'Place', mechanism: 'How', compare: 'Compare', amount: 'Amount', evidence: 'Evidence', none: 'No picture' };
const words = s => String(s || '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const see = (w, s) => { if (!s) return; const [id, n = 1] = s.split('/'); if (!L[id] || !L[id].steps[n - 1]) err(w, `see "${s}" points nowhere`) };

// a course's own drawing is run once with a stand-in for what the page gives it
const acts = new Set(), pics = new Set(), solids = new Set();
function drawn(w, sc) {
  pics.add(sc.draw);
  const f = C.draws?.[sc.draw]; if (!f) return err(w, `no drawing called ${sc.draw} under draws`);
  for (const W of [750, 330]) for (const q of [1, .1, .3, .5, .7, .9]) try { const s = f(sc.data || {}, drawTools({ W, H: 330, phone: W < 560, get t() { acts.add(sc.draw); return q * 3 }, get p() { acts.add(sc.draw); return 1 }, from: sc.data || {}, to: sc.data || {}, fade: 1, act: () => { acts.add(sc.draw); return q }, c: x => x, iso, deep: () => solids.add(sc.draw), pen: () => { solids.add(sc.draw); return pen({}) }, say: (x, y, s) => `<text x="${x}" y="${y}">${s}</text>`, arrow: (...a) => `<path d="M${a.slice(0, 4).join(' ')}"/>` })); if (typeof s !== 'string' || /NaN|undefined/.test(s.replace(/(fill|stroke)="undefined"|fill:undefined/g, ''))) err(w, `the drawing ${sc.draw} gives NaN, undefined or no text at width ${W}`) } catch (e) { err(w, `the drawing ${sc.draw} fails: ${e.message}`) }
  if (!sc.data?.alt) warn(w, `say what the drawing shows in data.alt, for readers who cannot see it`);
}
// every word written in a scene, at both widths where the course draws it itself
const bare = s => String(s ?? '').replace(/<[^>]+>/g, ' ');
function lettering(sc) {
  if (!sc) return ''; if (sc.draw) { const f = C.draws?.[sc.draw]; if (!f) return ''; return [750, 330].map(W => { try { return bare(f(sc.data || {}, drawTools({ W, H: 330, phone: W < 560, t: 0, p: 1, from: sc.data || {}, to: sc.data || {}, fade: 1, act: () => 1, c: x => x, iso, pen: () => pen({}), say: (x, y, s) => `<text>${s}</text>`, arrow: () => '' }))) } catch { return '' } }) }
  const all = [], go = v => { if (typeof v === 'string' || typeof v === 'number') all.push(bare(v)); else if (Array.isArray(v)) v.forEach(go); else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => ['alt', 'icon', 'hue', 'tone', 'kind', 'shape', 'path'].includes(k) || go(x)) }; go(sc); all.push(...Object.keys(sc.nodes || {}).map(k => sc.nodes[k].label || '')); return [all.join(' ')];
}
// what each picture is for: one role and one sentence, in the plan first (pictures) and then on the step (pic)
function picturing() {
  const cast = Object.keys(C.design?.cast || {}), seen = new Set(), bareSteps = [], noList = [];
  for (const [k, v] of Object.entries(C.design?.cast || {})) if (!v || words(v) < 3) err('design', `cast ${k}: say what it looks like, in a few words`);
  for (const l of every) {
    const list = l.steps ? l.steps.map(s => s.pic) : l.pictures, R = l.steps && !errs.length ? scenes(l.steps) : [];
    if (!list) { noList.push(l.id); continue } if (l.steps && !list.some(Boolean)) { bareSteps.push(l.id); continue }
    let placed = false; list.forEach((p, i) => {
      const at = `${l.id}/${i + 1}`, s = l.steps?.[i]; if (s?.read) return; if (!p) return warn(at, 'has no pic: { role, say }');
      if (!ROLES[p.role]) return err(at, `a picture's role is one of ${Object.keys(ROLES).join(', ')}`);
      if (p.role === 'none') { if (s?.play) warn(at, 'has role none, but plays something'); return }
      if (!p.say) return err(at, 'pic needs say: the sentence the learner can say after looking'); if (words(p.say) > 22 * SYL) warn(at, `the picture has to say ${words(p.say)} words; cut it to one point, or make two pictures`);
      if (/^(this|the) (picture|diagram|drawing|scene)|^(shows?|a (picture|diagram|drawing) of)\b/i.test(p.say)) warn(at, 'say is what the learner can say afterwards, not a description of the picture');
      const own = s && R[i]?.draw; if (p.role === 'place') { placed = true; if (own) seen.add(own) }
      if (['mechanism', 'compare'].includes(p.role) && !placed && !(own && seen.has(own))) warn(at, `shows ${p.role === 'compare' ? 'a difference' : 'something moving'} before the learner has met the parts standing still: put a place picture first`);
      if (!s || !R[i] || planOnly) return; const sc = R[i];
      if (p.role === 'mechanism' && !s.play && !sc.flows?.length && !(own && (acts.has(own) || R[i - 1]?.draw === own)) && !Object.keys(sc.nodes || {}).some(id => R[i - 1]?.nodes?.[id]) && !s.explore) warn(at, 'should show how it happens, but nothing moves: give it a play, or let the drawing act');
      if (p.role === 'amount' && (sc.nodes && Object.keys(sc.nodes).length && !sc.bars && !sc.line || own && solids.has(own))) warn(at, 'shows an amount in blocks: lengths side by side are easier to compare (bars, line, or a flat drawing)');
      if (p.role === 'evidence' && !sc.exhibit && !sc.code && !sc.html) warn(at, 'should show evidence: use an exhibit with the real output or the source\'s own words');
      const looks = [sc, ...beats(s, sc).map(b => b.scene)].map(lettering), n = Math.max(...looks.map(x => x.length)), full = Array.from({ length: n }, (_, w) => looks.map(x => x[w] ?? x[0] ?? '').join(' ').toLowerCase());
      for (const c of cast) if (new RegExp(`(^|[^\\p{L}])${c.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'u').test(p.say.toLowerCase())) { const miss = full.map((t, w) => t.includes(c.toLowerCase()) ? '' : n > 1 ? ['wide', 'phone'][w] : 'any width').filter(Boolean); if (miss.length) warn(at, `the sentence speaks of "${c}", but no name in the picture does (${miss.join(', ')})`) }
    });
    const roles = list.filter(Boolean).map(p => p.role); if (roles.length > 5 && new Set(roles.filter(x => x !== 'none')).size < 2) warn(l.id, `every picture has the role ${roles[0]}`);
  }
  if (planOnly && every.length > 3 && noList.length) warn('plan', `no pictures: [{ role, say }] planned yet: ${noList.join(', ')}`); if (bareSteps.length) warn('pictures', `steps that do not say what their picture is for (pic: { role, say }): ${bareSteps.length > 6 ? bareSteps.length + ' lessons' : bareSteps.join(', ')}`);
  if (planOnly && every.length > 3 && !cast.length) warn('design', 'no cast: settle once what each thing looks like (references/pictures.md)');
}
function sequenced(w, d) { const ids = (d.who || []).map(x => x.id || x); if (ids.length < 2 || !d.msgs) return err(w, 'seq needs who (two or more) and msgs'); if (ids.length > 5) warn(w, `${ids.length} lanes do not fit a phone; keep to 5`); d.msgs.forEach(m => [m[0], m[1]].forEach(v => { if (typeof v === 'number' ? !ids[v] : !ids.includes(v)) err(w, `message to ${v}, who is not in who`) })) }
function timed(w, d) { if (!(d.events?.length >= 2) || d.events.some(e => !Number.isFinite(e.at) || !e.text)) return err(w, 'time needs two or more events, each with at (a number) and text'); if (d.events.length > 9) warn(w, `${d.events.length} events on one line; 9 is the most that reads`) }
const boarded = (w, b) => { if (!b) return; if (!b.title || !Array.isArray(b.rows)) return err(w, 'a board starts with { title, rows }; later steps give a bare list of rows'); if (b.cols && b.rows.some(r => r.length !== b.cols.length)) err(w, 'a board row does not match its cols') };
const said = new Set();
function scene(w, sc, o = {}) {
  if (!sc) return;
  const N = sc.nodes || {}, ids = Object.keys(N);
  if (sc.line) for (const s of sc.line.series) if (s.points.length < 2 || s.points.flat().some(v => !Number.isFinite(v))) err(w, 'a line needs two or more finite points');
  if (sc.bars?.items.some(i => !Number.isFinite(i.value) || i.value < 0)) err(w, 'bar values must be numbers, 0 or more');
  if (!ids.length) { if (sc.draw) drawn(w, sc); else if (sc.seq) sequenced(w, sc.seq); else if (sc.time) timed(w, sc.time); else if (sc.exhibit) { if (!sc.exhibit.text || !sc.exhibit.from) err(w, 'an exhibit needs text and from: what it is, whose, and when'); else if (!/==.+?==/.test(sc.exhibit.text)) warn(w, 'mark the part of the exhibit that matters: ==like this=='); if (!sc.exhibit.alt) warn(w, 'say what the exhibit shows in alt') } else if (!sc.code && !sc.line && !sc.bars && !sc.html) err(w, 'the scene is empty'); return }
  if (sc.draw || sc.seq || sc.time) err(w, 'a scene has nodes, or draw, seq or time: not both'); if (sc.view && !['tilted', 'front'].includes(sc.view)) err(w, 'view is tilted or front');
  for (const [id, n] of Object.entries(N)) {
    if (!n.label) err(w, `node ${id} has no label`); if (n.shape && !shapes[n.shape]) err(w, `node ${id}: no shape called ${n.shape}; there is ${Object.keys(shapes).join(', ')}, or add your own under shapes`);
    if (n.kind === 'slab') { const R = rowsOf(n); if (!n.cells?.length) err(w, `${id}: a slab needs cells`); for (const m of n.marks || []) { const [j, i = 0] = [].concat(m.at).reverse(); if (!(R[i] && j >= 0 && j < R[i].length)) err(w, `${id}: the mark "${m.label}" points at no cell`) } } else if (n.cells || n.marks) err(w, `${id}: cells and marks belong to kind: 'slab'`); if (n.kind && !KINDS.includes(n.kind)) err(w, `node ${id}: unknown kind ${n.kind}`);
    if (n.tone && !TONES.includes(n.tone)) err(w, `node ${id}: unknown tone ${n.tone}`); if (n.hue && n.hue !== 'accent' && !HUES.includes(n.hue)) err(w, `node ${id}: hue is one of ${HUES.join(', ')}`); if (n.icon && !ICONS.includes(n.icon)) err(w, `node ${id}: no icon called ${n.icon}; there is ${ICONS.join(', ')}`);
    if (!(n.x >= 0 && n.x <= 100 && n.y >= 0 && n.y <= 100)) err(w, `node ${id}: x and y go from 0 to 100`);
  }
  const ends = new Set();
  for (const l of sc.links || []) { ends.add(l.from + '>' + l.to).add(l.to + '>' + l.from); for (const e of [l.from, l.to]) if (!N[e]) err(w, `link to missing node ${e}`) }
  for (const f of sc.flows || []) {
    for (const k of [f.kind, f.backKind, ...(f.kinds || [])]) if (k && !FLOW.includes(k)) err(w, `unknown flow kind ${k}`);
    if (f.path.length < 2) err(w, 'a flow needs two nodes');
    if (Array.isArray(f.path[0])) err(w, 'a flow starts at one node; only later hops may be a list');
    if (Array.isArray(f.pick) && !f.path.some(h => Array.isArray(h) && h.length === f.pick.length)) err(w, 'pick needs one weight for each node in the list');
    if (f.fail != null && !(f.fail >= 0 && f.fail <= 1)) err(w, 'fail goes from 0 to 1');
    for (const s of [f.label, f.backLabel]) if (s && s.length > 22) warn(w, `the label "${s}" on a moving dot is too long to read; keep it under 22 letters`);
    for (const way of lanes(f.path)) way.slice(1).forEach((id, i) => { if (!N[id] || !N[way[i]]) err(w, `flow through missing node ${id}`); else if (!ends.has(way[i] + '>' + id)) err(w, `flow ${way[i]}>${id} has no link under it`) });
    for (const k of [...(f.kinds || [f.kind || 'main']), ...(f.back ? [f.backKind || 'ok'] : [])]) if (o.legend && !o.legend[k]) warn(w, `flow kind "${k}" is not in the legend`);
  }
  if (errs.length) return;
  const side = sc.code || sc.bars || sc.line || sc.html;
  const room = designOf(C.design), full = room.frame === 'stage' ? 1200 : 750;
  for (const [name, W, H, flat] of [['wide', side ? full * .53 : full, room.board === 'dock' ? 240 : 300, false], ['phone', 330, 0, true]]) {
    const g = place(sc, W, { H, flat, fit: o.fit, hud: flat ? undefined : side ? [0, 200, 62] : [300, 200, 62] }), P = Object.entries(g.nodes), add = m => { const s = `${w} (${name}): ${m}`; if (!said.has(s)) { said.add(s); warns.push(s) } };
    for (const [a, p] of P) {
      for (const [b, q] of P) if (a !== b) {
        if (p.lab && q.y >= p.y && over(p.lab, q) > .2) add(`${b} hides the name of ${a}: move them apart`);
        if (!flat && q.y > p.y) { let n = 0, k = 0; for (let x = p.x - p.w; x <= p.x + p.w; x += 4) for (let y = p.y - p.d - p.k; y <= p.y + p.k; y += 4) if (inside(p, x, y)) { n++; if (inside(q, x, y)) k++ } if (k > n * .15) add(`${b} covers part of ${a}: spread them out, or show fewer blocks`) }
        if (!flat) for (const r of p.pills) if (r.lines[0] && over(r, q) > .3) add(`"${r.lines.join(' ')}" of ${a} lies across ${b}: shorten it or move one of them`);
        if (a < b && Math.hypot(p.x - q.x, (p.y - q.y) * 2) < (p.w + q.w) * .62) add(`${a} and ${b} stand in the same place`);
      }
      if (p.x - p.w < -2 || p.x + p.w > g.W + 2 || p.y - p.d - p.k < -4 || p.y + p.k > g.H + 4) add(`${a} sticks out of the stage`);
      for (const q of p.pills) if (q.c > 6) add(`no free room for "${q.type === 'load' ? 'load' : q.lines.join(' ')}" beside ${a}`);
    }
    for (const l of g.links) {
      for (const [id, n] of P) if (id !== l.from && id !== l.to) { let k = 0; for (let s = 1; s < 24; s++) { const m = upto(l.pts, s / 24).at(-1); if (inside(n, m[0], m[1], -4)) k++ } if (k > 2) add(`link ${l.from}>${l.to} runs behind ${id}`) }
      if (l.box?.c > 7) add(`no free room for the label "${l.label}"`);
    }
  }
}
// a step's play: each moment is checked as the scene the learner will see
function playing(w, step, start, o) {
  if (!step.play) return; const all = beats(step, start);
  if (all.length < 2 || all.length > 8) warn(w, `a play of ${all.length} moments; 3 to 7 reads best`);
  if (step.explore) err(w, 'a step has a play or an explore, not both');
  if (start.flows?.length) warn(w, 'flows do not run during a play: use send in its moments, and set flows: [] here');
  all.forEach((b, i) => {
    const at = `${w} moment ${i + 1}`; if (!b.say) err(at, 'needs say'); if (words(b.say) > 18 * SYL) warn(at, `${words(b.say)} words; a caption is read while things move, keep it under ${18 * SYL | 0}`);
    if (b.hi && !b.scene.code) err(at, 'hi without code'); (b.hi || []).forEach(n => { if (b.scene.code && !b.scene.code.lines[n - 1]) err(at, `no code line ${n}`) });
    if (b.send && !b.scene.nodes) err(at, 'send without nodes'); metrics(at, b.metrics, o.metrics); scene(at, { ...b.scene, flows: b.send || [] }, o);
    if (i && !b.send && !b.hi && !b.with && !b.drop && !b.metrics && !b.board) warn(at, 'nothing changes: say it in the text instead');
  });
}
const metrics = (w, m, def) => { for (const k of Object.keys(m || {})) if (!def?.[k]) err(w, `metric "${k}" is not declared`) };
const bank = [];
function question(w, q) {
  if (!q.q || !(q.options?.length >= 2) || !q.options[q.answer] || !q.why) return err(w, 'a question needs q, options, answer (an index) and why');
  bank.push(q); see(w, q.see);
}

if (C.look && !['light', 'dark'].includes(C.look)) err('course', 'look is light or dark');
if (!/^[a-z0-9-]+$/.test(C.id || '')) err('course', 'id must be lowercase letters, digits and hyphens');
for (const k of ['title', 'description']) if (!C[k]) err('course', `no ${k}`);
if (new Set(every.map(l => l.id)).size !== every.length) err('course', 'two lessons share an id');
for (const l of every) if (!l.steps && !l.planned) err(l.id, 'no steps: write them, or mark it planned: true');
if (!lessons.length && !planOnly) err('course', 'every lesson is only planned');
if (!planOnly) for (const l of lessons) {
  const w = l.id; if (!/^[a-z][a-z0-9-]*$/.test(w)) err(w, 'bad lesson id'); if (!l.title || !l.summary || !l.minutes) err(w, 'needs title, summary and minutes');
  { const n = l.steps.filter(s => !s.read).length; if (n < 5 || n > 14) warn(w, `${n} steps; 6 to 12 reads best`) }
  if (!['problem', 'setup'].includes(l.steps[0].chapter)) warn(w, 'open with a problem or a setup');
  if (l.steps.at(-1).chapter !== 'recap' || !l.steps.at(-1).takeaways) err(w, 'the last step must be a recap with takeaways');
  l.steps.forEach((s, i) => { if (s.chapter === 'yourturn' && !s.predict && !s.explore) err(`${w}/${i + 1}`, 'a yourturn step needs a predict or an explore') });
  if (!l.steps.some(s => s.predict)) warn(w, 'no predict step: the reader is never asked anything');
  if (!l.steps.some((s, i) => i && ['problem', 'tradeoff'].includes(s.chapter))) warn(w, 'nothing goes wrong after step 1: add a problem or a trade-off');
  (l.goals || []).forEach(g => { if (!l.steps[g.step - 1]) err(w, `goal "${g.text}" points to step ${g.step}`) });
  const R = scenes(l.steps), B = boards(l.steps); B.forEach((b, i) => boarded(`${w}/${i + 1}`, b)); { const has = l.steps.findIndex((s, i) => B[i]); l.steps.forEach((s, i) => { if ([s, ...(s.play || [])].some(x => Array.isArray(x.board)) && (has < 0 || i < has)) err(`${w}/${i + 1}`, 'board rows with no board yet: start one with { title, rows }') }) }
  l.steps.forEach((s, i) => {
    const at = `${w}/${i + 1}`; if (!CH.includes(s.chapter)) err(at, `unknown chapter ${s.chapter}`); if (!s.title || !s.short) err(at, 'needs title and short');
    if ((s.chapter === 'reading') !== !!s.read) err(at, 'the reading chapter and read go together'); if (s.read) (s.read.ask || []).forEach(q => question(at, q));
    if (!s.body && !s.takeaways) err(at, 'no body'); const n = words([].concat(s.body || []).join(' ')); if (n > 95 * SYL) warn(at, `${n} words; keep a step under ${95 * SYL | 0}`);
    if (s.callout && !['tip', 'warn', 'idea', 'next'].includes(s.callout.kind)) err(at, `unknown callout ${s.callout.kind}`);
    metrics(at, s.metrics, l.metrics); if (s.predict) { question(at, s.predict); if (!i) err(at, 'predict cannot be on step 1') }
    const o = { ...l, fit: frame([R[i], ...beats(s, R[i]).map(b => b.scene)]) }; scene(at, R[i], o); if (s.also && (s.also !== 'sequence' || !s.play?.some(b => b.send))) err(at, "also: 'sequence' needs a play that sends"); playing(at, s, R[i], o);
    if (s.explore) for (const pick of ['min', 'value', 'max']) { const v = Object.fromEntries(s.explore.inputs.map(x => [x.id, x[pick]])); try { const r = s.explore.run(v); if (/NaN|undefined/.test(JSON.stringify(r))) err(at, `explore gives NaN or undefined at ${pick}`); metrics(at, r.metrics, l.metrics); scene(`${at} explore ${pick}`, resolve(r.scene, R[i]), l) } catch (e) { err(at, `explore fails at ${pick}: ${e.message}`) } }
  });
}
if (!planOnly) for (const p of C.practice || []) {
  const w = 'try-' + p.id; if (!p.title || !p.blurb) err(w, 'needs title and blurb'); see(w, p.see);
  if (p.kind === 'quiz') p.questions.forEach((q, i) => question(`${w} q${i + 1}`, q));
  else if (p.kind === 'essay') { if (!p.ask || !p.parts?.length || p.parts.some(x => !x.title || !x.points?.length)) err(w, 'an essay needs ask and parts: [{ title, points, see }]'); (p.parts || []).forEach(x => see(w, x.see)) }
  else if (p.kind === 'drill') { for (let i = 0; i < 40; i++) for (const q of p.round()) if (!Number.isFinite(q.answer) || !q.q || !q.working) { err(w, 'a drill question needs q, a finite answer and working'); i = 99; break } }
  else if (['choice', 'spot'].includes(p.kind)) {
    const o = Object.entries(p.kind === 'spot' ? p.targets : p.options); p.fit = frame([p.start.scene, ...o.map(([, x]) => resolve(x.scene, p.start.scene)), ...o.flatMap(([, x]) => beats(x, resolve(x.scene, p.start.scene)).map(b => b.scene))]); scene(w, p.start.scene, p); metrics(w, p.start.metrics, p.metrics);
    if (!o.some(([, x]) => x.verdict === 'best')) err(w, 'no option has verdict best'); if (!p.takeaway) err(w, 'no takeaway');
    for (const [k, x] of o) { if (!['best', 'ok', 'bad'].includes(x.verdict) || !x.title || !x.why) err(`${w} ${k}`, 'needs verdict (best, ok, bad), title and why'); if (p.kind === 'spot' && !p.start.scene.nodes[k]) err(w, `target ${k} is not a node`); see(w, x.see); metrics(w, x.metrics, p.metrics); const sc = resolve(x.scene, p.start.scene); scene(`${w} ${k}`, sc, p); playing(`${w} ${k}`, x, sc, p) }
  } else err(w, `unknown kind ${p.kind}`);
}
if (!planOnly) (C.sheet || []).forEach(s => s.cards.forEach(c => see(`sheet "${c.title}"`, c.see)));
const plain = s => String(s).replace(/<[^>]+>/g, ''), longest = bank.filter(q => q.options.every((o, i) => i === q.answer || plain(o).length < plain(q.options[q.answer]).length));
if (bank.length > 3 && longest.length / bank.length > .5) warn('questions', `the right answer is the longest in ${longest.length} of ${bank.length}, and readers will spot it. Shorten it, or fill out a wrong one: ${longest.slice(0, 6).map(q => `"${plain(q.q).slice(0, 50)}"`).join(', ')}`);
const odd = (text.match(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi) || []).filter(t => !((C.draws || C.shapes) && /^<\/?(svg|g|path|circle|ellipse|rect|line|poly\w+|text|tspan|defs|clipPath|\w+Gradient|stop)\b/i.test(t)) && !/^<\/?(b|i|em|code|br|ul|ol|li|p|a|sub|sup|div|span|h3|table|tr|td|th)\b/i.test(t)); if (odd.length) warn('markup', `unexpected tags ${[...new Set(odd)].slice(0, 5).join(' ')}`);

const DS = C.design || {}; if (!C.design || !DS.why) warn('design', 'no design with a why: decide what the stage, the panels and the look should be for this subject (references/design.md)');
for (const [k, v] of Object.entries(DS)) if (DESIGN[k] ? !(k === 'type' && typeof v === 'object') && !DESIGN[k].includes(v) : !['why', 'css', 'mark', 'pace', 'solid', 'cast'].includes(k)) err('design', DESIGN[k] ? `${k} is one of ${DESIGN[k].join(', ')}` : `unknown choice ${k}`);
if (DS.mark && !ICONS.includes(DS.mark)) err('design', `mark is one of ${ICONS.join(', ')}`); if (/overflow[^;]*scroll|#[0-9a-f]{3,8}\b/i.test(DS.css || '')) warn('design', 'css: take colours from the theme (var(--line) and so on) and show no scrollbars');
{ const T = readFileSync(join(A, 'engine.js'), 'utf8').split('\n').find(l => l.startsWith('const T =')), keys = [...T.replace(/'(?:[^'\\]|\\.)*'/g, "''").matchAll(/([a-z_A-Z0-9]+): ''/g)].map(m => m[1]), miss = keys.filter(k => !(k in { ...words0, ...C.ui })); if (C.lang && C.lang !== 'en' && miss.length) warn('ui', `${miss.length} of the page's own words are still English: ${miss.slice(0, 12).join(', ')}. Translate them under ui, or as assets/ui.${C.lang}.js`) }
const theme = themeOf(C.theme); if (!theme || (C.theme?.base && !THEMES[C.theme.base])) err('theme', `pick one of ${Object.keys(THEMES).join(', ')}`); else flaws(theme).forEach(f => err('theme', f));
curriculum();
function curriculum() {
  const K = C.curriculum, w = 'plan'; if (!K) return err(w, 'no curriculum: design it first (references/curriculum.md)');
  if (!K.learner) err(w, 'who is the learner?'); const I = K.ideas || {}, ids = Object.keys(I), P = C.practice || [];
  const known = (at, list) => arr(list).filter(i => I[i] || (err(at, `unknown idea "${i}"`), false));
  const pos = {}; every.forEach((l, n) => { known(l.id, l.uses); known(l.id, l.teaches).forEach((i, k) => { if (pos[i]) err(l.id, `"${i}" is already taught in ${every[pos[i].n].id}: put it under uses`); else pos[i] = { n, k } }); const c = arr(l.teaches).length; if (!c) warn(l.id, 'teaches no idea'); if (c > 4) warn(l.id, `${c} new ideas in one lesson; split it`); arr(l.uses).forEach(i => { if (I[i] && !(pos[i]?.n < n)) err(l.id, `uses "${i}" before it is taught`) }) });
  for (const i of ids) {
    if (!I[i].name) err(w, `idea ${i} has no name`); if (!I[i].wrong) warn(w, `idea ${i}: what do people wrongly believe first? (wrong)`); if (!pos[i]) { err(w, `no lesson teaches "${i}"`); continue }
    for (const n of known(w, I[i].needs)) if (!pos[n] || pos[n].n > pos[i].n || (pos[n].n === pos[i].n && pos[n].k >= pos[i].k)) err(w, `"${i}" needs "${n}", which comes later (or they need each other)`);
  }
  // where each idea is asked about: in a lesson, or in Practice
  const asked = {}, note = (at, list, where) => known(at, list).forEach(i => (asked[i] ??= []).push(where)), tagless = at => warn(at, 'has no idea: tag it, so the answer counts toward one');
  every.forEach((l, n) => (l.steps || []).forEach((s, i) => [s.predict, ...(s.read?.ask || [])].filter(Boolean).forEach(q => { const at = `${l.id}/${i + 1}`; q.idea ? note(at, q.idea, { n, bank: q === s.predict }) : tagless(at); known(at, q.idea).forEach(x => { if (pos[x]?.n > n) err(at, `asks about "${x}" before it is taught`) }) })));
  for (const p of P) { const at = 'try-' + p.id, qs = p.kind === 'quiz' ? p.questions : p.kind === 'drill' ? p.round() : [p]; for (const q of qs) q.idea ? note(at, q.idea, { n: 1e9, bank: p.kind === 'quiz', practice: true }) : tagless(at) }
  if (!planOnly) for (const i of ids) { const l = every[pos[i]?.n]; if (!l?.steps) continue; const a = asked[i] || []; if (!a.some(x => x.bank)) warn(w, `no predict or quiz question asks about "${i}", so Review can never bring it back`); else if (!a.some(x => x.n > pos[i].n)) warn(w, `"${i}" is never asked again after its own lesson`) }
  const back = new Set(every.flatMap(l => arr(l.uses))); const lone = ids.filter(i => pos[i]?.n < every.length - 1 && !back.has(i) && !(asked[i] || []).some(x => x.practice) && !ids.some(j => arr(I[j].needs).includes(i) && pos[j]?.n > pos[i].n)); if (lone.length) warn(w, `never used again in a later lesson: ${lone.join(', ')}`);
  const O = K.outcomes || []; if (O.length < 2 || O.length > 6) warn(w, `${O.length} outcomes; aim for 2 to 5`);
  for (const o of O) {
    if (/^(understand|know|learn|appreciate|be familiar|hiểu|biết)\b/i.test(o.text)) warn(w, `"${o.text}": use a verb you could watch someone do`);
    const e = arr(o.evidence); if (!e.length && every.every(l => l.steps)) err(w, `"${o.text}" has no evidence`);
    if (!planOnly) for (const r of e) { const [id, n] = r.split('/'), s = L[id]?.steps[n - 1]; if (!P.some(p => p.id === id) && !s) err(w, `evidence "${r}" does not exist`); else if (s && !s.predict && !s.explore) err(w, `evidence "${r}" asks the learner for nothing`) }
    if (e.length && !e.some(r => !r.includes('/'))) warn(w, `"${o.text}" is only shown inside a lesson; give it an exercise`);
  }
  const cap = P.find(p => p.id === K.capstone); if (cap && arr(cap.idea).length < 3) warn(w, 'the capstone should need three ideas or more'); if (!cap && !K.capstone?.planned && !planOnly) warn(w, 'no capstone exercise');
  for (const l of lessons) { const t = words(l.steps.map(s => [].concat(s.body || [], s.takeaways || [], s.callout?.text || '', s.predict ? [s.predict.q, ...s.predict.options, s.predict.why] : []).join(' ')).join(' ')), m = t / (160 * SYL) + l.steps.reduce((a, s) => a + .35 + (s.predict ? .5 : 0) + (s.explore ? 1 : 0) + (s.takeaways ? 1.5 : 0), 0); if (l.minutes < m * .6 || l.minutes > m * 1.7) warn(l.id, `says ${l.minutes} minutes, looks like ${Math.round(m)}`) }
  picturing(); const { S, V } = groundwork(K, I, ids, P); reading(S);
  if (planOnly) {
    if (out && !errs.length) { writeFileSync(out, planPage(K, I, S, V)); console.log(`wrote ${abs(out)}\n`) }
    console.log(`For: ${K.learner}\n\nAt the end they can:`); O.forEach(o => console.log(`  - ${o.text}   [${arr(o.evidence).join(', ') || 'no evidence yet'}]`));
    C.modules.forEach(m => { console.log(`\n${m.title}`); m.lessons.forEach(l => { const r = readOf(l); console.log(`  ${l.title} (${l.minutes} min${r.minutes ? ` + ${r.minutes} reading` : ''}${l.steps ? '' : ', planned'})${arr(l.uses).length ? '   uses ' + arr(l.uses).join(', ') : ''}`); arr(l.teaches).filter(i => I[i]).forEach(i => console.log(`    + ${I[i].name}${arr(I[i].needs).length ? `   needs ${arr(I[i].needs).join(', ')}` : ''}${I[i].wrong ? `\n        not: ${I[i].wrong}` : ''}`)); if (r.part) console.log(`    read: ${r.part}, ${arr(r.from).map(k => S[k]?.name || k).join(' and ')}`); else if (r.none) console.log(`    read nothing: ${r.none}`) }) });
    if (V.length) { console.log('\nWhat it must answer:'); V.forEach(v => console.log(`  - ${v.ask}   [${v.depth}: ${arr(v.at).join(', ') || 'nowhere'}]`)) }
    if (Object.keys(S).length) { console.log('\nSources:'); Object.values(S).forEach(x => console.log(`  - ${x.name}: ${READ[x.read] || x.read}${x.note ? `, ${x.note}` : ''}`)) }
    console.log(`\n${every.reduce((n, l) => n + l.minutes, 0)} minutes of lessons, ${every.reduce((n, l) => n + (readOf(l).minutes || 0), 0)} of reading, ${ids.length} ideas, ${every.length} lessons (${lessons.length} written)\n`);
  }
}
// what the plan rests on: the questions it must answer, how deep, and what was read for it
function groundwork(K, I, ids, P) {
  const w = 'plan', S = K.sources || {}, V = K.covers || [], big = every.length > 3, home = {};
  if (planOnly && big && !V.length) warn(w, 'no covers: list what the material asks, or what someone who knows this can answer, and how deep each goes');
  if (planOnly && big && !Object.keys(S).length) warn(w, 'no sources: list what you read for this, and what you were given and did not read');
  for (const v of V) {
    const at = `covers "${String(v.ask).slice(0, 50)}"`; if (!v.ask || !NEED[v.depth]) { err(at, `needs ask and depth (${Object.keys(NEED).join(', ')})`); continue }
    const places = arr(v.at), own = [...new Set(places.map(x => x.split('/')[0]).filter(x => every.some(l => l.id === x)))];
    for (const x of places) { const [id, n] = x.split('/'), l = every.find(l => l.id === id); if (!l && !P.some(p => p.id === id)) err(at, `"${x}" is no lesson or exercise`); else if (n && (l ? l.steps && !l.steps[n - 1] : true)) err(at, `"${x}" is no step`) }
    if (!own.length) { if (!places.length) err(at, 'has no lesson: give it one, or move it to left with the reason'); else if (places.every(x => P.some(p => p.id === x))) err(at, 'is only asked in Practice, no lesson teaches it'); continue }
    own.forEach(id => (home[id] ??= []).push(NEED[v.depth] / own.length));
    if (v.depth === 'deep' && own.reduce((n, id) => n + arr(every.find(l => l.id === id).teaches).length, 0) < 2) warn(at, 'is to go deep, but its lessons teach a single idea');
  }
  for (const l of every) { const need = Math.round((home[l.id] || []).reduce((a, b) => a + b, 0)); if (need > l.minutes) err(l.id, `crammed: ${home[l.id].length === 1 ? '1 question needs' : home[l.id].length + ' questions need'} about ${need} minutes, it has ${l.minutes}. Split it, or lower a depth and tell the learner`); }
  if (planOnly && V.length) { const idle = every.filter(l => !home[l.id]); if (idle.length) warn(w, `lessons that answer nothing in covers, are they needed? ${idle.map(l => l.id).join(', ')}`) }
  for (const [k, x] of Object.entries(S)) {
    if (!x.name || !(x.read in READ)) err(w, `source ${k} needs name and read (${Object.keys(READ).join(', ')})`); if (x.read !== 'full' && !x.note) err(w, `source ${k}: say in note ${x.read === 'part' ? 'which part you read' : 'why it was not read'}`);
    if (planOnly && x.read !== 'no' && !ids.some(i => arr(I[i].from).includes(k)) && !every.some(l => arr(readOf(l).from).includes(k))) warn(w, `source ${k} was read, but no idea comes from it`);
  }
  for (const i of ids) { for (const k of arr(I[i].from)) if (!S[k]) err(w, `idea ${i} comes from "${k}", which is not under sources`); else if (S[k].read === 'no') err(w, `idea ${i} rests on "${k}", which nobody read`); if (planOnly && Object.keys(S).length && !arr(I[i].from).length) warn(w, `idea ${i} has no source (from)`) }
  if (planOnly && big) { const bare = every.filter(l => !l.steps && !['shape', 'case', 'breaks'].every(k => l.plan?.[k])); if (bare.length) warn(w, `no plan: { shape, case, breaks } yet: ${bare.map(l => l.id).join(', ')}`) }
  for (const l of every) if (l.plan?.shape && !SHAPES.includes(l.plan.shape)) err(l.id, `shape is one of ${SHAPES.join(', ')}`);
  for (const x of K.left || []) if (!x.what || !x.why) err(w, 'left needs what and why');
  return { S, V };
}
// what the learner reads in the source: planned on the lesson (reading), then on its step (read)
function readOf(l) { return l.steps?.find(s => s.read)?.read || l.reading || {} }
function reading(S) {
  const inUse = every.some(l => l.reading || readOf(l).from), silent = [];
  for (const l of every) {
    const r = readOf(l), n = (l.steps || []).findIndex(s => s.read), at = n < 0 ? l.id : `${l.id}/${n + 1}`; if (r.none) { if (words(r.none) < 4) err(at, 'reading: { none } needs the reason'); continue }
    if (!r.from) { if (Object.keys(r).length) err(at, 'a reading needs from: a source, or a list of them'); else silent.push(l.id); continue }
    for (const k of arr(r.from)) { const x = S[k]; if (!x) { err(at, `reading from "${k}", which is not under sources`); continue } if (!/^https?:\/\//.test(x.url || '')) err(at, `source ${k} needs a url the learner can open`); if (x.read === 'no') err(at, `sends the learner to "${x.name}", which you have not read`); else if (x.read === 'part' && !r.checked) warn(at, `sends the learner to "${x.name}", of which you read only ${x.note || 'a part'}. Read this part, then say checked: true`) }
    if (!r.part) err(at, 'a reading names its part: the heading to start at and where to stop'); if (!(r.minutes > 0)) err(at, 'a reading needs minutes'); else if (r.minutes > 15) warn(at, `${r.minutes} minutes in the source; choose the section that matters, or make it two readings`);
    if (n < 0) { for (const k of ['leaves', 'hard', 'check']) if (planOnly && !r[k]) warn(at, `reading: say in ${k} ${{ leaves: 'what the lesson leaves for the source to tell', hard: 'where most people get stuck in it', check: 'the question only this reading can answer' }[k]}`); continue }
    if (l.steps.filter(s => s.read).length > 1) err(l.id, 'one reading a lesson'); if (n === l.steps.length - 1) err(at, 'the recap comes after the reading'); if (!l.steps.slice(0, n).some(s => s.predict)) warn(at, 'nothing before the reading asks the learner to guess: they will read without a question in mind');
    if (!(r.look?.length >= 2 && r.look.length <= 4)) err(at, 'read.look: 2 to 4 things to look for'); if (!(r.ask?.length >= 2 && r.ask.length <= 4)) err(at, 'read.ask: 2 to 4 questions, answered with the page closed'); for (const x of r.stuck || []) if (!x.at || !x.help) err(at, 'read.stuck: [{ at, help }]'); if (!r.stuck?.length) warn(at, 'no stuck: which paragraph will stop them, and what other picture or example would help?');
  }
  if (silent.length && (inUse || planOnly && every.length > 3)) warn('plan', `lessons with nothing to read in a source, and no reason why (reading: { none: '…' }): ${silent.join(', ')}`);
}
function planPage(K, I, S, V) {
  const t = x => plain(x ?? '').replace(/\|/g, '\\|').replace(/\s+/g, ' '), title = id => every.find(l => l.id === id)?.title || (C.practice || []).find(p => p.id === id)?.title || id, out = [`# Plan: ${t(C.title)}`, `**For:** ${t(K.learner)}`];
  const part = (h, rows) => rows.length && out.push(`## ${h}`, rows.join('\n'));
  part('At the end you can', (K.outcomes || []).map(o => `- ${t(o.text)}`).concat(K.capstone ? `\nThe last test: ${t(K.capstone.planned || title(K.capstone))}` : []));
  C.modules.forEach((m, i) => part(`${i + 1}. ${t(m.title)}`, m.lessons.map(l => `- **${t(l.title)}** (${l.minutes} min${readOf(l).minutes ? ` + ${readOf(l).minutes} reading` : ''}). ${t(l.summary)}` + [['Case', l.plan?.case], ['Goes wrong', l.plan?.breaks], ['You will know', arr(l.teaches).filter(i => I[i]).map(i => I[i].name).join('; ')], ['You read', readOf(l).part && `${readOf(l).part}, ${arr(readOf(l).from).map(k => S[k]?.name || k).join(' and ')}${readOf(l).leaves ? `. It tells what the lesson leaves out: ${readOf(l).leaves}` : ''}`], ['Nothing to read', readOf(l).none]].filter(x => x[1]).map(([k, v]) => `\n  - ${k}: ${t(v)}`).join('') + ((p => p.length ? '\n  - Pictures:' + p.map(x => `\n    1. *${ROLES[x.role] || x.role}*${x.say ? `: ${t(x.say)}` : ''}${x.shows ? ` (${t(x.shows)})` : ''}`).join('') : '')((l.steps ? l.steps.map(s => s.pic) : l.pictures || []).filter(Boolean))))));
  part('What things look like', Object.entries(C.design?.cast || {}).map(([k, v]) => `- **${t(k)}**: ${t(v)}`));
  part('What it answers', V.length ? ['| Question | Depth | Where |', '|---|---|---|', ...V.map(v => `| ${t(v.ask)} | ${v.depth} | ${arr(v.at).map(x => t(title(x.split('/')[0]))).filter((x, i, a) => a.indexOf(x) === i).join(', ')} |`)] : []);
  part('Left out', (K.left || []).map(x => `- ${t(x.what)}: ${t(x.why)}`));
  part('Sources', Object.values(S).map(x => `- ${x.url ? `[${t(x.name)}](${x.url})` : t(x.name)}: ${READ[x.read]}${x.note ? `, ${t(x.note)}` : ''}`));
  part('Look', C.design?.why ? [t(C.design.why)] : []);
  out.push(`${every.length} lessons, ${every.reduce((n, l) => n + l.minutes, 0)} minutes, and ${every.reduce((n, l) => n + (readOf(l).minutes || 0), 0)} minutes of reading in the sources.`); return out.join('\n\n') + '\n';
}
if (DS.pace != null && !(DS.pace >= 400 && DS.pace <= 4000)) err('design', 'pace is how long a picture glides, 400 to 4000 ms');
const roleOf = {}; for (const l of lessons) if (!errs.length) scenes(l.steps).forEach((sc, i) => { if (sc?.draw && l.steps[i].pic) (roleOf[sc.draw] ??= new Set()).add(l.steps[i].pic.role) });
for (const d of solids) if (!DS.solid?.[d] && !roleOf[d]) warn(`drawing ${d}`, 'is drawn in solids: give its steps a pic, or say in design.solid what the depth shows (references/pictures.md, Solid or flat?)');
for (const d of pics) if (!acts.has(d) && !roleOf[d])  warn(`drawing ${d}`, 'only glides from one state to the next; let k.act() show the thing happening (references/pictures.md)');
errs.forEach(e => console.log('ERROR  ' + e)); warns.forEach(e => console.log('check  ' + e));
if (planOnly) console.log(`${errs.length} errors, ${warns.length} to check`); else console.log(`${lessons.length} lessons, ${lessons.reduce((n, l) => n + l.steps.length, 0)} steps, ${bank.length} questions, ${(C.practice || []).length} exercises: ${errs.length} errors, ${warns.length} to check`);
if (errs.length) process.exit(1);
if (!only) {
  const attr = s => String(s).replace(/<[^>]+>/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const js = s => s.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
  const design = designOf(C.design), attrs = ['frame', 'corners', 'board'].map(k => `data-${k}="${design[k]}"`).join(' ');
  const parts = { '{{THEME}}': css(theme) + '\n' + designCss(design), '{{FONTS}}': attr(fontsOf(design)), '{{DESIGN}}': attrs, '{{LANG}}': C.lang || 'en', '{{LOOK}}': C.look || 'dark', '{{TITLE}}': attr(C.title), '{{SEARCH}}': attr(C.search || `${C.description} An interactive course of short lessons with animated diagrams, questions, exercises and a cheatsheet.`).slice(0, 590), '/*{{GEO}}*/': js(readFileSync(join(A, 'geo.js'), 'utf8').replace(/^export /gm, '') + readFileSync(join(A, 'shapes.js'), 'utf8').replace(/^import .*$/gm, '').replace(/^export /gm, '') + readFileSync(join(A, 'draw.js'), 'utf8').replace(/^export /gm, '')), '/*{{COURSE}}*/': js('const COURSE = (() => {\n' + text.replace(/^export default/m, 'return') + '\n})();' + (Object.keys(words0).length ? `\nCOURSE.ui = Object.assign(${JSON.stringify(words0)}, COURSE.ui);` : '')), '/*{{ENGINE}}*/': js(readFileSync(join(A, 'engine.js'), 'utf8')) };
  let html = readFileSync(join(A, 'template.html'), 'utf8'); for (const [k, v] of Object.entries(parts)) html = html.replace(k, () => v);
  const run = spawnSync(process.execPath, ['--input-type=module', '--check', '-'], { input: html.split('<script type="module">')[1].split('</script>')[0], encoding: 'utf8' });
  if (run.status) { console.error('ERROR  the page script does not parse\n' + run.stderr.slice(0, 600)); process.exit(1) }
  writeFileSync(out, html); console.log(`wrote ${abs(out)} (${Math.round(html.length / 1024)} KB)`);
}
