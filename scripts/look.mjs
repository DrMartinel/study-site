#!/usr/bin/env node
// Opens a built page in Chrome, walks all of it, and photographs every step.
// usage: node look.mjs index.html [folder for the pictures]
//        node look.mjs index.html folder --film [step,step]   each drawing of the course's own while it moves, at two widths
//        node look.mjs index.html folder --cover                every picture with all text covered, and the sentences they should give, apart
// Needs Node 22+ and any Chrome or Chromium. Set CHROME=/path/to/chrome if it is not found.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { delimiter, dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const covering = process.argv.includes('--cover'), filmAt = Math.max(process.argv.indexOf('--film'), process.argv.indexOf('--cover')), filming = filmAt > 0, wanted = filming && process.argv[filmAt + 1]?.split(',').map(s => '#' + s.replace(/^#/, '')), args = filming ? process.argv.slice(2, filmAt) : process.argv.slice(2);
const file = args[0]; if (!file || !existsSync(file)) { console.error('usage: node look.mjs index.html [folder]'); process.exit(2) }
if (!globalThis.WebSocket) { console.error('look.mjs needs Node 22 or newer. Without it, open the page by hand (SKILL.md, step 8).'); process.exit(2) }
const URL0 = pathToFileURL(resolve(file)).href, dir = resolve(args[1] || join(dirname(resolve(file)), 'look')); mkdirSync(dir, { recursive: true });
const wait = ms => new Promise(r => setTimeout(r, ms));

function findChrome() {
  const found = [process.env.CHROME, ...['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome'].flatMap(n => (process.env.PATH || '').split(delimiter).map(d => join(d, n))), '/opt/pw-browsers/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  const pw = join(homedir(), '.cache/ms-playwright'); if (existsSync(pw)) for (const d of readdirSync(pw).filter(d => d.startsWith('chromium-'))) for (const s of ['chrome-linux64', 'chrome-linux']) found.push(join(pw, d, s, 'chrome'));
  return found.find(p => p && existsSync(p));
}
const chrome = findChrome(); if (!chrome) { console.error('No Chrome or Chromium found. Set CHROME=/path, or open the page by hand (SKILL.md, step 8).'); process.exit(2) }
const profile = mkdtempSync(join(tmpdir(), 'study-look-'));
const proc = spawn(chrome, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--hide-scrollbars', '--mute-audio', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const done = code => { proc.once('exit', () => { try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }) } catch { } process.exit(code) }); proc.kill() };
setTimeout(() => { console.error('ERROR  gave up after 150 seconds'); done(1) }, 150e3).unref();
const ws = new WebSocket(await new Promise((ok, no) => { let t = ''; proc.stderr.on('data', d => { t += d; const m = /ws:\/\/\S+/.exec(t); if (m) ok(m[0]) }); proc.once('exit', () => no(new Error('Chrome did not start: ' + t.slice(0, 400)))) }));
await new Promise(r => ws.onopen = r);
let seq = 0; const calls = new Map(), tabs = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id) { const [ok, no] = calls.get(m.id); calls.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result) } else if (m.method === 'Runtime.exceptionThrown') tabs.get(m.sessionId)?.push(m.params.exceptionDetails.exception?.description?.split('\n')[0] || m.params.exceptionDetails.text) };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { calls.set(++seq, [ok, no]); ws.send(JSON.stringify({ id: seq, method, params, sessionId })) });

const flaws = [], flaw = (where, what) => { const s = `${where}: ${what}`; if (!flaws.includes(s)) flaws.push(s) };
async function tab(w, h, scale = 1) {
  const { browserContextId } = await send('Target.createBrowserContext'), { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId, newWindow: true }), { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const errs = []; tabs.set(sessionId, errs); const go = (m, p) => send(m, p, sessionId);
  await go('Page.enable'); await go('Runtime.enable'); await go('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: scale, mobile: false }); await go('Emulation.setFocusEmulationEnabled', { enabled: true });
  const run = async (f, ...a) => { const r = await go('Runtime.evaluate', { expression: `(${f})(...${JSON.stringify(a)})`, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description?.split('\n')[0]); return r.result.value };
  const t = { w, run, goto: url => go('Page.navigate', { url }), calm: () => go('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] }), size: (w, h) => go('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: scale, mobile: false }),
    open: async h => { await run(h => { location.hash = h }, h); await wait(60); for (const e of errs.splice(0)) flaw(`${h} at ${w}px`, 'page error ' + e) },
    shot: async (path, sel) => { const clip = sel && await run(s => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height, scale: 1 } }, sel); if (sel && !clip) return false; const { data } = await go('Page.captureScreenshot', { format: 'png', ...(clip && { clip, captureBeyondViewport: w < 900 }) }); writeFileSync(path, Buffer.from(data, 'base64')); return true } };
  await go('Page.navigate', { url: URL0 }); for (let i = 0; i < 100 && !await run(() => document.readyState === 'complete' && !!document.querySelector('main a')).catch(() => false); i++) await wait(100);
  return t;
}
// runs in the page: what is wrong with what is on screen now
const health = () => {
  const out = [], d = document.documentElement, m = document.querySelector('main'), st = document.querySelector('.draw');
  if (d.scrollWidth > innerWidth) out.push(`the page is ${d.scrollWidth - innerWidth}px too wide`); if (!m || m.innerText.trim().length < 20) out.push('the page is empty'); if (st && st.innerText.length + st.querySelectorAll('svg *').length < 5) out.push('the picture is empty');
  if (innerWidth >= 900 && document.querySelector('.rail')) { if (d.scrollHeight > innerHeight) out.push('a lesson should fit the window, but the page scrolls'); const n = document.querySelector('#nav'); if (n && n.scrollWidth > n.clientWidth + 1) out.push('the top menu is cut off');
    const s = document.querySelector('.stage').getBoundingClientRect(), q = document.querySelector('.nums'), f = q?.children.length ? q.getBoundingClientRect() : { bottom: 0 }; if ([...document.querySelectorAll('.slot > *')].some(e => { const r = e.getBoundingClientRect(); return r.height && r.top + 5 < f.bottom && r.left < f.right })) out.push('the picture runs up behind the figures'); for (const e of document.querySelectorAll('.slot > *')) { const r = e.getBoundingClientRect(); if (r.height && r.bottom > s.bottom + 3) { out.push(`the picture is cut off by ${Math.round(r.bottom - s.bottom)}px`); break } }
    const g = document.querySelector('.gb'); if (innerHeight >= 760 && innerWidth >= 1200 && g && g.clientHeight < (document.documentElement.dataset.frame === 'stage' ? 110 : 170) && g.scrollHeight > g.clientHeight + 12) out.push('the panels leave the text too little room: dock the board, or show the code on the stage') }
  return out;
};
const legible = () => {
  document.getAnimations().forEach(a => { try { a.finish() } catch { } });
  const k = document.createElement('canvas').getContext('2d', { willReadFrequently: true }), px = c => { k.clearRect(0, 0, 1, 1); k.fillStyle = c; k.fillRect(0, 0, 1, 1); return [...k.getImageData(0, 0, 1, 1).data] };
  const lum = c => { const f = c.slice(0, 3).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2] }, bg = e => { for (; e; e = e.parentElement) { const c = px(getComputedStyle(e).backgroundColor); if (c[3] > 200) return c } return [255, 255, 255, 255] };
  return [...new Set([...document.querySelectorAll('main *,header *')].filter(e => !e.closest('svg') && e.offsetParent && [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())).flatMap(e => { const a = lum(px(getComputedStyle(e).color)), b = lum(bg(e)), r = (Math.max(a, b) + .05) / (Math.min(a, b) + .05); return r < 4.5 ? [`"${e.textContent.trim().slice(0, 24)}" is hard to read (${r.toFixed(1)}:1)`] : [] }))].slice(0, 5);
};
const skip = () => { const b = document.querySelector('.skip'); if (b) b.click(); return !!b };

async function main() { try {
  const first = await tab(1280, 800), hrefs = s => first.run(s => [...document.querySelectorAll(s)].map(a => a.getAttribute('href')), s), steps = [];
  await first.open('#'); for (const l of [...new Set(await hrefs('main a.card'))]) { await first.open(l); steps.push(...await hrefs('.rail a')) }
  if (covering) {
    // the picture alone: no title, no text, no caption; a play at its start, its middle and its end
    const list = (wanted || steps).slice(), rows = [], jobs = list.map((h, i) => [h, i]), one = async () => { const t = await tab(1366, 768); await t.calm(); for (let j; j = jobs.shift();) { const [h, i] = j; await t.open(h); await wait(120); if (await t.run(skip)) await wait(120); await wait(300); const say = await t.run(() => ({ ...document.querySelector('.stage').dataset })); if (say.role === 'none') continue;
      const n = await t.run(() => document.querySelectorAll('.fw')[0]?.offsetParent ? 9 : 0), ps = [], snap = async () => { const p = join(dir, `cover-${i}-${ps.length}.png`); if (await t.shot(p, '.draw')) ps.push(p) }; await snap(); for (let m = 0; m < n && await t.run(() => { const f = document.querySelector('.fw:not([disabled])'); f?.click(); return !!f }); m++) { await wait(160); await snap() }
      rows.push({ i, h, say, ps: ps.length > 3 ? [ps[0], ps[ps.length >> 1], ps.at(-1)] : ps, all: ps }) } };
    await Promise.all(Array.from({ length: 4 }, one)); rows.sort((a, b) => a.i - b.i); const t = await tab(1366, 768), per = 12;
    for (let i = 0; i < rows.length; i += per) { const page = join(dir, 'sheet.html'), to = join(dir, `cover-${i / per + 1}.png`); writeFileSync(page, `<body style="margin:0;background:#888;font:bold 20px sans-serif"><div style="display:grid;grid-template-columns:repeat(3,620px);gap:10px;padding:10px;width:max-content;align-items:start">${rows.slice(i, i + per).map((r, k) => `<div style="background:#fff;padding:4px${r.ps.length > 1 ? ';grid-column:1/-1' : ''}"><span>${i + k + 1}</span><div style="display:flex;gap:4px">${r.ps.map(p => `<img src="${pathToFileURL(p).href}" style="width:${100 / r.ps.length - 1}%">`).join('')}</div></div>`).join('')}</div>`);
      await t.goto(pathToFileURL(page).href); for (let n = 0; n < 50 && !await t.run(() => document.images.length > 0 && [...document.images].every(i => i.complete)).catch(() => false); n++) await wait(100); const [W, H] = await t.run(() => { const r = document.querySelector('div').getBoundingClientRect(); return [Math.ceil(r.width), Math.ceil(r.height)] }); await t.size(W, H); await wait(150); await t.shot(to); rmSync(page); console.log('  ' + to) }
    writeFileSync(join(dir, 'cover-answers.md'), rows.map((r, i) => `${i + 1}. ${r.h} ${r.say.role || 'no role'}: ${r.say.say || 'no sentence planned'}`).join('\n') + '\n'); rows.flatMap(r => r.all).forEach(p => rmSync(p, { force: true }));
    console.log(`${rows.length} pictures. For each number write down the one sentence it tells you. Only then open ${join(dir, 'cover-answers.md')} and compare; where they differ, redraw.`); await done(0); return
  }
  if (filming) {
    let list = wanted; if (!list) { const by = {}; await first.calm(); for (const h of steps) { await first.open(h); await first.run(skip); await wait(40); const d = await first.run(() => document.querySelector('.own')?.dataset.draw); if (d) (by[d] ??= []).push(h) } list = Object.values(by).map(v => v[Math.floor(v.length / 2)]) }
    if (!list.length) { console.log('no drawings of its own to film'); await done(0); return }
    const jobs = list.flatMap(h => [[h, 1366, 768], [h, 390, 844]]), rows = {}, one = async () => { for (let j; j = jobs.shift();) { const [h, w, hh] = j, t = await tab(w, hh); await t.open(h); if (await t.run(skip)) await wait(100);
      // a play is stepped by hand, each moment shot on its way and at rest; anything else is shot as it acts
      const shots = [], snap = async () => { const p = join(dir, `film-${w}-${h.slice(1)}-${shots.length}.png`); if (await t.shot(p, '.draw')) shots.push(p) }, next = () => t.run(() => { const f = document.querySelector('.fw:not([disabled])'); if (!f?.offsetParent) return false; f.click(); return true });
      if (await t.run(() => !!document.querySelector('.fw')?.offsetParent)) { await wait(500); await snap(); while (shots.length < 16 && await next()) { await wait(650); await snap(); await wait(1700); await snap() } }
      else { const t0 = Date.now(); for (let i = 0; i < 8; i++) { await wait(Math.max(0, t0 + 900 + i * 750 - Date.now())); await snap() } } (rows[w] ??= {})[h] = shots } };
    await Promise.all(Array.from({ length: 5 }, one)); const t = await tab(1366, 768);
    for (const [w, set] of Object.entries(rows)) { const all = Object.entries(set).sort(([a], [b]) => steps.indexOf(a) - steps.indexOf(b)), per = 4, px = w > 900 ? 460 : 230, cols = w > 900 ? 4 : 8; for (let i = 0; i < all.length; i += per) { const page = join(dir, 'sheet.html'), to = join(dir, `film-${w > 900 ? 'wide' : 'phone'}-${i / per + 1}.png`);
      writeFileSync(page, `<body style="margin:0;background:#888;font:14px sans-serif"><div style="padding:8px;width:max-content">${all.slice(i, i + per).map(([h, s]) => `<b style="background:#fff;padding:1px 6px">${h}</b><div style="display:grid;grid-template-columns:repeat(${cols},${px}px);gap:6px;margin-bottom:10px">${s.map(p => `<img src="${pathToFileURL(p).href}" style="width:100%">`).join('')}</div>`).join('')}</div>`);
      await t.goto(pathToFileURL(page).href); for (let n = 0; n < 50 && !await t.run(() => document.images.length > 0 && [...document.images].every(i => i.complete)).catch(() => false); n++) await wait(100); const [W, H] = await t.run(() => { const r = document.querySelector('div').getBoundingClientRect(); return [Math.ceil(r.width), Math.ceil(r.height)] }); await t.size(W, H); await wait(150); await t.shot(to); rmSync(page); console.log('  ' + to) } }
    for (const s of Object.values(rows).flatMap(o => Object.values(o).flat())) rmSync(s, { force: true });
    flaws.forEach(f => console.log('check  ' + f)); console.log(`filmed ${list.length} drawings: ${list.join(' ')}`); await done(0); return
  }
  await first.open('#practice'); const tries = [...new Set((await hrefs('main a.card')).filter(h => h.startsWith('#try-')))], pages = ['#', '#plan', '#practice', '#cheatsheet', '#review'], shots = {};
  if (!steps.length) flaw('course', 'no lesson steps found');

  // every address, and every wrong turn in the exercises, at desktop and phone width
  const walk = async (t, list) => { for (const h of list) {
    await t.open(h); if (await t.run(skip)) await wait(40); (await t.run(health)).forEach(x => flaw(`${h} at ${t.w}px`, x));
    // a reading: every hint open, then its questions to the end
    if (await t.run(() => { const b = document.querySelector('.hr'); document.querySelectorAll('.hd').forEach(d => { d.open = true }); return !!b })) {
      await wait(40); (await t.run(health)).forEach(x => flaw(`${h} hints at ${t.w}px`, x)); await t.run(() => document.querySelector('.hr').click());
      for (let i = 0; i < 6; i++) { await t.run(() => document.querySelector('.pq .opts button')?.click()); await wait(40); (await t.run(health)).forEach(x => flaw(`${h} question ${i + 1} at ${t.w}px`, x)); if (!await t.run(() => { const b = document.querySelector('.pq .more'); b?.click(); return !!b })) break }
      if (!await t.run(() => !!document.querySelector('.next .go'))) flaw(`${h} at ${t.w}px`, 'the reading ends without a way on');
    }
    if (!h.startsWith('#try-')) continue;
    const n = await t.run(() => document.querySelectorAll('[data-k]').length); for (let i = 0; i < n; i++) { await t.run(i => document.querySelectorAll('[data-k]')[i]?.dispatchEvent(new MouseEvent('click', { bubbles: true })), i); await wait(50); (await t.run(health)).forEach(x => flaw(`${h} choice ${i + 1} at ${t.w}px`, x)) }
    for (let i = 0; i < 30 && await t.run(() => { const o = document.querySelector('.opts button:not([disabled])'); o?.click(); const g = document.querySelector('.b .go'); if (o && g) g.click(); return !!(o && g) }); i++) await wait(20);
    await t.open(h);
  } };
  // each step's picture once it has come to rest, a play at its last moment (less motion gets there at once)
  const film = async (t, list, name) => { await t.calm(); for (const h of list) {
    await t.open(h); await wait(120); if (await t.run(skip)) await wait(120);
    for (let i = 0; i < 10 && await t.run(() => { const f = document.querySelector('.fw:not([disabled])'); if (!f?.offsetParent) return false; f.click(); return true }); i++) await wait(60);
    await wait(350); if (name === 'wide') (await t.run(health)).forEach(x => flaw(`${h} at ${t.w}px`, x)); const p = join(dir, `${name}-${h.slice(1)}.png`); if (await t.shot(p, name === 'wide' ? '.lesson' : '.stage')) (shots[name] ??= {})[h] = p;
  } };
  const share = (list, n) => Array.from({ length: n }, (_, i) => list.slice(Math.ceil(i * list.length / n), Math.ceil((i + 1) * list.length / n)));
  const some = [steps[1], steps[Math.floor(steps.length / 2)], steps.at(-1), ...tries.slice(0, 3), ...pages].filter(Boolean);
  await Promise.all([
    walk(first, [...pages, ...steps, ...tries]), tab(360, 740).then(t => walk(t, [...pages, ...steps, ...tries])),
    (async () => { const t = await tab(1366, 768); for (const w of [900, 1119, 1120, 1199, 1200, 1359, 1366, 1920]) { await t.size(w, w > 1400 ? 922 : 768); t.w = w; for (const h of some.slice(0, 3)) { await t.open(h); await wait(120); (await t.run(health)).forEach(x => flaw(`${h} at ${w}px`, x)) } }
      await t.size(1366, 768); for (const look of ['light', 'dark']) { await t.run(l => { document.documentElement.dataset.look = l }, look); for (const h of some) { await t.open(h); await t.run(skip); await wait(300); (await t.run(legible)).forEach(x => flaw(`${h} ${look}`, x)) } } })(),
  ]);
  await Promise.all([...share(steps, 3).map(async s => film(await tab(1366, 768), s, 'wide')), ...share(steps, 3).map(async s => film(await tab(390, 844), s, 'phone'))]);
  const phone = await tab(390, 844), wide = await tab(1366, 768); for (const [t, n] of [[wide, 'wide'], [phone, 'phone']]) for (const h of ['#', '#plan', steps[2] || steps[0], ...tries.filter((_, i, a) => i < 2 || i === a.length - 1)]) { await t.open(h); await t.run(skip); await wait(1500); const p = join(dir, `${n}-page-${h.slice(1) || 'home'}.png`); await t.shot(p); (shots[n + '-pages'] ??= {})[h] = p }

  // contact sheets, so the whole course can be seen in a few pictures
  const sheets = []; for (const [name, set] of Object.entries(shots)) {
    const all = Object.entries(set).sort(([a], [b]) => steps.indexOf(a) - steps.indexOf(b)), [cols, px, per] = { wide: [3, 640, 12], phone: [8, 240, 24], 'wide-pages': [2, 960, 6], 'phone-pages': [6, 320, 6] }[name];
    for (let i = 0; i < all.length; i += per) {
      const html = `<body style="margin:0;background:#888;font:14px sans-serif"><div style="display:grid;grid-template-columns:repeat(${cols},${px}px);gap:8px;padding:8px;width:max-content;align-items:start">${all.slice(i, i + per).map(([h, p]) => `<div><b style="background:#fff;padding:1px 6px">${h}</b><img src="${pathToFileURL(p).href}" style="width:100%;display:block"></div>`).join('')}</div>`;
      const page = join(dir, 'sheet.html'), to = join(dir, `sheet-${name}-${i / per + 1}.png`); writeFileSync(page, html);
      await wide.goto(pathToFileURL(page).href); for (let k = 0; k < 50 && !await wide.run(() => document.images.length > 0 && [...document.images].every(i => i.complete)).catch(() => false); k++) await wait(100);
      const [w, h] = await wide.run(() => { const r = document.querySelector('div').getBoundingClientRect(); return [Math.ceil(r.width), Math.ceil(r.height)] }); await wide.size(w, h); await wait(150); await wide.shot(to);
      rmSync(page); sheets.push(to);
    }
  }
  flaws.forEach(f => console.log('check  ' + f)); console.log(`walked ${steps.length} steps and ${tries.length} exercises: ${flaws.length} to check\nlook at these:`); sheets.forEach(s => console.log('  ' + s)); done(0);
} catch (e) { flaws.forEach(f => console.log('check  ' + f)); console.error('ERROR  ' + e.stack); done(1) } }
main();
