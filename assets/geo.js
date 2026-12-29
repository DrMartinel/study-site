// Where everything in a scene goes. Used by the page and by scripts/build.mjs, so the build can
// catch overlaps before anyone looks. Wide stages are a tilted floor: x runs up and to the right,
// y runs down and to the right. On a phone (flat) the same blocks stand in rows, top to bottom.
export const wrap = (s, max) => {
  const out = [];
  for (const w of String(s || '').split(/\s+/).filter(Boolean)) {
    const l = out[out.length - 1];
    if (l != null && (l + ' ' + w).length <= max) out[out.length - 1] = l + ' ' + w; else out.push(w);
  }
  return out;
};
export const TX = .894, TY = .447; const CH = 7.9, PH = 7.3; // the tilt; width of a letter on a block and in a pill
export const shapes = {}; // extra blocks by name: { w, d, draw }, filled by shapes.js and by the course
// a tray of cells: one row, or a list of rows. Columns run down to the right, rows come toward the viewer
export const rowsOf = n => Array.isArray(n.cells?.[0]) ? n.cells : [n.cells || []];
export const cellOf = c => c && typeof c === 'object' ? c : { v: c };
export function slots(n) { const seen = {}; return rowsOf(n).flatMap((r, i) => r.map((x, j) => { const c = cellOf(x), v = c.v ?? ''; seen[v] = (seen[v] || 0) + 1; return { ...c, v, i, j, key: c.id ?? `${v}#${seen[v]}` } })) }
function tray(n, flat) {
  const G = rowsOf(n), R = G.length, K = Math.max(1, ...G.map(r => r.length)), long = Math.max(1, ...slots(n).map(c => String(c.v).length)), need = (long * 7.8 + 6) / .76 / TX, most = flat ? 300 : 600;
  const q = Math.min(Math.max(flat ? 32 : R + K < 10 ? 60 : 44, need), (most / TX - 16) * 2 / (R + K)), pad = 8, a = R * q + pad * 2, b = K * q + pad * 2, s = q * .76, base = 20;
  return { q, a, b, s, base, pad, tight: q < need * .9 || q < 22, w: (a + b) / 2 * TX, k: (a + b) / 2 * TY, d: base + s * .72, lift: n.marks?.length ? 30 : 0 };
}
// every x and y a lesson uses, so the camera holds still from step to step
export const frame = list => { const n = list.filter(Boolean).flatMap(s => Object.values(s.nodes || {})); return { xs: n.map(v => v.x), ys: n.map(v => v.y) } };
const axis = v => { const s = [...new Set(v)].sort((a, b) => a - b); let n = 0, last = s[0]; for (const x of s) if (x - last > 13) { n++; last = x } return { lo: s[0] ?? 0, hi: s.at(-1) ?? 0, n: s.length > 1 ? Math.max(1, n) : 0 } };
function solid(n, flat, slim) {
  const lines = wrap(n.label, slim ? 11 : flat ? 13 : 14), long = Math.max(1, ...lines.map(l => l.length)), more = (lines.length - 1) * 15;
  if (n.kind === 'slab') return { ...tray(n, flat), lines, name: lines.join(' ') };
  if (shapes[n.shape]) { const h = shapes[n.shape], z = (flat ? .8 : 1) * (n.size || 1); return { w: h.w * z, k: (h.k ?? h.w / 2) * z, d: h.d * z, z, lines, name: lines.join(' ') } }
  if (n.kind === 'cell') { const w = Math.max(flat ? 21 : 25, long * 7.6 + 7); return { w, k: w / 2, d: w * .84, lines } }
  if (n.kind === 'person') { const w = n.crowd ? (flat ? 44 : 60) : 28; return { w, k: w / 2, d: n.crowd ? 34 : 50, lines, name: lines.join(' ') } }
  if (n.kind === 'note') return { w: long * CH / 2 + 12, k: lines.length * 8.5 + 8, d: 0, sheet: true, lines, lab: { y: 0, w: long * CH, h: lines.length * 16 } };
  const w = Math.min(slim ? 49 : flat ? 58 : 66, Math.max(long < 5 && !n.icon ? 36 : flat ? 40 : 52, long * CH / 2 + 7)), drum = n.kind === 'store', k = w * (drum ? .32 : .5), d = (drum ? 42 : flat ? 26 : 34) + more;
  return { w, k, d, lines, lab: { y: drum ? k - d / 2 : 6 - d / 2, w: long * CH, h: lines.length * 15 } };
}
const hull = p => p.a ? (([x, y, z, o]) => [x, y, [y[0], y[1] - p.d], [z[0], z[1] - p.d], [o[0], o[1] - p.d], o])([[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([u, v]) => [(u * p.a + v * p.b) / 2 * TX, (v * p.b - u * p.a) / 2 * TY])) : p.sheet ? [[-p.w, -p.k], [p.w, -p.k], [p.w, p.k], [-p.w, p.k]] : [[0, p.k], [p.w, 0], [p.w, -p.d], [0, -p.d - p.k], [-p.w, -p.d], [-p.w, 0]];
export const inside = (p, x, y, g = 0) => { x -= p.x; y -= p.y; return p.poly.every(([ax, ay], i) => { const [bx, by] = p.poly[(i + 1) % p.poly.length], l = Math.hypot(bx - ax, by - ay) || 1, s = ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / l; return p.turn * s > -g }) };
export const over = (r, p, g = 0) => { let n = 0; for (const i of [-1, -.5, 0, .5, 1]) for (const j of [-1, 0, 1]) if (inside(p, r.x + i * r.w / 2, r.y + j * r.h / 2, g)) n++; return n / 15 };
export const meet = (a, b, g = 0) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 + g && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + g;
const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
// a wire follows the floor's two directions, bends softly, and stops at the edge of each block
export function wire(a, b, way = 0, flat) {
  const p = [a.x, a.y], q = [b.x, b.y], dx = q[0] - p[0], dy = q[1] - p[1], u = (dx / TX - dy / TY) / 2, v = (dx / TX + dy / TY) / 2;
  const go = (o, i, j) => [o[0] + (i + j) * TX, o[1] + (j - i) * TY];
  let pts = [p, q];
  if (!flat && Math.abs(u) > 6 && Math.abs(v) > 6) pts = way === 0 ? [p, go(p, u, 0), q] : way === 1 ? [p, go(p, 0, v), q] : way === 2 ? [p, go(p, u / 2, 0), go(p, u / 2, v), q] : [p, go(p, 0, v / 2), go(p, u, v / 2), q];
  const soft = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) { const [o, c, e] = [pts[i - 1], pts[i], pts[i + 1]], r = Math.min(16, dist(o, c) / 2, dist(c, e) / 2), s = mix(c, o, r / (dist(o, c) || 1)), t = mix(c, e, r / (dist(c, e) || 1)); for (let k = 0; k <= 4; k++) soft.push(mix(mix(s, c, k / 4), mix(c, t, k / 4), k / 4)) }
  soft.push(pts.at(-1));
  const cut = (list, n, g) => { for (let i = 1; i < list.length; i++) { const l = dist(list[i - 1], list[i]); for (let s = 0; s < l; s += 2) { const x = mix(list[i - 1], list[i], s / l); if (!inside(n, x[0], x[1], g)) return [x, ...list.slice(i)] } } return list.slice(-2) };
  return cut(cut(soft, a, 3).reverse(), b, 5).reverse();
}
export const length = pts => pts.slice(1).reduce((n, q, i) => n + dist(pts[i], q), 0);
export const upto = (pts, k) => { let left = length(pts) * k; const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const l = dist(pts[i - 1], pts[i]); if (l >= left) { out.push(mix(pts[i - 1], pts[i], left / (l || 1))); break } out.push(pts[i]); left -= l } return out };

export function place(scene, W, { H = 380, fit, flat = false, hud = [0, 0, 0] } = {}) {
  const N = Object.entries(scene.nodes || {}), f = frame([scene]), X = axis([...f.xs, ...(fit?.xs || [])]), Y = axis([...f.ys, ...(fit?.ys || [])]);
  let z = 1, at; const front = scene.view === 'front', big = N.map(([, n]) => [n, solid(n, flat)]).filter(([n, p]) => front || n.kind === 'slab' || n.shape).map(([, p]) => p), most = (f, d) => Math.max(d, ...big.map(f));
  if (front) {
    // seen straight on: x runs left to right, y top to bottom, wires are straight
    const side = most(p => p.w + 12, 0), up = most(p => p.d + p.k + 34, 0), low = most(p => p.k + 34, 0), P = N.map(([, n]) => [n, solid(n, flat)]), ny = axis(f.ys).n; if (flat) H = Math.round(up + low + ny * most(p => p.d + p.k * 2 + 56, 96)); let best;
    for (const z of flat ? [1] : [1.4, 1.3, 1.2, 1.1, 1, .94, .88, .8, .72, .64, .56, .48]) {
      // columns stay near each other, and the picture drops below the figures only when it would run into them
      const w = W / z, h = H / z, reach = Math.min(w - 2 * side, flat ? 1e9 : axis(f.xs).n * (side * 2 + 110)), left = (w - reach) / 2; let top = up, c = h < top + low || w < 2 * side ? 9 : 0;
      const at = (x, y) => [left + x / 100 * reach, top + y / 100 * (h - top - low)]; if (!flat && P.some(([n, p]) => { const [x, y] = at(n.x, n.y); return (y - up) * z < hud[2] && ((x - p.w) * z < hud[0] || (x + p.w) * z > W - hud[1]) })) top += hud[2] / z * .8; if (h < top + low) c += 9;
      P.forEach(([n, p], i) => P.slice(i + 1).forEach(([m, q]) => { const [x, y] = at(n.x, n.y), [X, Y] = at(m.x, m.y); if (Math.abs(x - X) < p.w + q.w + 16 && Math.abs(y - Y) < (y < Y ? p.k + q.d + q.k : q.k + p.d + p.k) + 40) c += 1 }));
      const score = z - c; if (!best || score > best.score) best = { score, z, w, h, at };
    }
    ({ z, at } = best); W = best.w; H = best.h;
  } else if (flat) {
    // only as tall as its rows need
    const rows = axis(f.xs).n + 1, tall = Math.max(Math.min(104, 460 / rows), most(p => p.k + p.d * .6 + 30, 0)), mt = most(p => p.d + p.k + 36, 72), last = axis(f.xs).hi, mb = N.some(([, n]) => last - n.x < 14 && (n.sub || n.tag && n.load != null)) ? 72 : most(p => p.k + 34, 42); H = Math.round(mt + mb + (rows - 1) * tall);
    const all = axis(f.xs); at = (x, y) => [62 + y / 100 * (W - 124), mt + (all.hi > all.lo ? (x - all.lo) / (all.hi - all.lo) : .5) * (H - mt - mb)];
  } else {
    // the largest zoom that leaves room between blocks and keeps clear of the figures and buttons
    // that float over the top corners (hud: [left, right, height])
    // how far the blocks really reach along the screen, counted in cells: empty corners take no room
    const xs = [...f.xs, ...(fit?.xs || [])], ys = [...f.ys, ...(fit?.ys || [])], on = (v, A) => A.hi > A.lo ? (v - A.lo) / (A.hi - A.lo) * A.n : 0, su = xs.map((x, i) => on(x, X) + on(ys[i], Y)), di = xs.map((x, i) => on(ys[i], Y) - on(x, X));
    const s0 = Math.min(...su), s1 = Math.max(...su), d0 = Math.min(...di), d1 = Math.max(...di), need = (scene.links || []).some(l => l.label) ? 172 : 132, top = Math.min(1.4, Math.max(1.05, W / 780)), [hl, hr, hh] = hud, wide = most(p => p.w * 2 + 18, 150), up = most(p => p.d + p.k + (p.lift || 0) + 26, 92), high = up + most(p => p.k + 32, 64); let best;
    for (const z of [1.4, 1.3, 1.2, 1.1, 1.05, 1, .94, .88, ...(big.length ? [.8, .7, .6, .5] : [])].filter(v => v <= top + .02)) for (const drop of [0, 28, 56]) for (const slip of [0, 50, -50, 100, -100, 150]) for (const tight of [1, .85, .72, .6]) {
      const w = W / z, h = H / z; if (big.length && z > .5 && (w < wide || h < high + drop / z)) continue;
      const cell = Math.min(205, (w - wide) / TX / (s1 - s0 || 1), (h - high - drop / z) / TY / (d1 - d0 || 1)) * tight, cy = up + drop / z + (h - high - drop / z) / 2;
      const at = (x, y) => { const u = on(x, X), v = on(y, Y); return [w / 2 + slip / z + (u + v - (s0 + s1) / 2) * cell * TX, cy + (v - u - (d0 + d1) / 2) * cell * TY] };
      if (slip && (s1 - s0) * cell * TX / 2 + Math.abs(slip) / z > w / 2 - wide / 2 + 1) continue;
      const hidden = N.filter(([, n]) => { const p = solid(n), [x, y] = at(n.x, n.y), up = (y - p.d - p.k * .95 - (n.tag || n.load != null || n.kind === 'queue' ? 26 : 0) - (n.tag && n.load != null ? 26 : 0)) * z; return up < hh && ((x - p.w) * z < hl || (x + p.w) * z > W - hr) }).length;
      const score = Math.min(1, cell / need) * 10 + z - hidden * 3 - drop / 90 - Math.abs(slip) / 220 - (1 - tight) * 1.5; if (!best || score > best.score) best = { score, z, w, h, at };
    }
    ({ z, at } = best); W = best.w; H = best.h;
  }
  const nodes = {};
  // on a phone, a block with a close neighbour in its row is kept narrow
  for (const [id, n] of N) { const p = solid(n, flat, flat && N.some(([b, q]) => b !== id && Math.abs(q.x - n.x) < 14 && Math.abs(q.y - n.y) < 58)), [x, y] = at(n.x, n.y); Object.assign(p, { x, y, poly: hull(p), turn: p.sheet ? 1 : -1 }); if (p.lab) p.lab = { ...p.lab, x, y: y + p.lab.y, dy: p.lab.y }; nodes[id] = p }
  const all = Object.values(nodes), taken = [];
  const links = (scene.links || []).filter(l => nodes[l.from] && nodes[l.to]).map(l => {
    const a = nodes[l.from], b = nodes[l.to]; let best;
    for (const way of flat || front ? [0] : [0, 1, 2, 3]) {
      const pts = wire(a, b, way, flat || front), long = length(pts); let bad = way > 1 ? 4 : way * .5;
      for (let s = 0; s <= 24; s++) { const m = upto(pts, s / 24).at(-1); for (const n of all) if (n !== a && n !== b && inside(n, m[0], m[1], 4)) bad += 6; for (const t of taken) if (Math.hypot(m[0] - t[0], m[1] - t[1]) < 9) bad += .7; if (!flat && (m[0] < 8 || m[0] > W - 8 || m[1] < 8 || m[1] > H - 8)) bad += 3 }
      if (!best || bad < best.bad - .01) best = { bad, way, pts, long };
    }
    for (let s = 1; s < 24; s++) taken.push(upto(best.pts, s / 24).at(-1));
    return { ...l, way: best.way, pts: best.pts };
  });
  // pills look for free space round their block: over, under, right, left
  const used = flat ? [] : [[0, hud[0]], [W - hud[1] / z, W]].filter(([a, b]) => b > a && hud[2]).map(([a, b], i) => { const w = i ? b - a : b / z, h = hud[2] / z; return { x: a + w / 2, y: h / 2, w, h } }), price = (r, own) => { let c = 0; if (r.x - r.w / 2 < 2 || r.x + r.w / 2 > W - 2 || r.y - r.h / 2 < 2 || r.y + r.h / 2 > H - 2) c += 9; for (const p of all) { if (p.lab && meet(r, p.lab, 2)) c += 8; c += over(r, p) * 4 } for (const u of used) if (meet(r, u, 3)) c += 8; for (const t of taken) if (Math.abs(t[0] - r.x) < r.w / 2 + 3 && Math.abs(t[1] - r.y) < r.h / 2 + 3) c += .5; return c };
  for (const [id, n] of N) {
    const p = nodes[id], want = [], pill = (type, lines, up, extra = 0) => want.push({ type, lines, up, w: Math.max(...lines.map(l => l.length), 0) * PH + 18 + extra, h: lines.length * 15 + 8 }); p.pills = [];
    if (p.name) pill('name', [p.name], false); if (n.sub) pill('sub', wrap(n.sub, flat ? 15 : 20), false);
    if (n.load != null) pill('load', ['100%'], true, flat ? 26 : 48); if (n.kind === 'queue') pill('cells', [''], true, 62); if (n.tag) pill('tag', [n.tag], true);
    for (const q of want) {
      const top = -(p.sheet ? p.k : p.d + p.k) - (p.lift || 0) - q.h / 2 - 5, low = p.k + q.h / 2 + 5, side = p.w + q.w / 2 + 6, mid = -p.d / 2, step = q.h + 4;
      const spots = [...(q.up ? [[0, top], [0, top - step], [0, low]] : [[0, low], [0, low + step], [0, top]]), [side, mid], [-side, mid], [side * .8, q.up ? top : low], [-side * .8, q.up ? top : low], [side, mid + step], [-side, mid + step]];
      let best; spots.forEach(([dx, dy], i) => { const x = Math.min(W - q.w / 2 - 3, Math.max(q.w / 2 + 3, p.x + dx)), r = { ...q, x, y: p.y + dy }, c = price(r, p) + i * .3; if (!best || c < best.c) best = { ...r, c } });
      used.push(best); p.pills.push({ ...best, dx: best.x - p.x, dy: best.y - p.y });
    }
  }
  for (const l of links) if (l.label) {
    const lines = wrap(l.label, flat ? 14 : 20), w = Math.max(...lines.map(s => s.length)) * PH + 14, h = lines.length * 15 + 7; let best;
    [l.at ?? .5, .5, .4, .6, .3, .7, .2, .8].forEach((t, i) => [0, -1, 1].forEach(j => { const [A, Z] = [l.pts[0], l.pts.at(-1)], aside = front ? Math.abs(Z[1] - A[1]) > Math.abs(Z[0] - A[0]) : flat, m = upto(l.pts, t).at(-1), r = { x: Math.min(W - w / 2 - 3, Math.max(w / 2 + 3, m[0] + (aside ? j * (w / 2 + 6) : 0))), y: m[1] + (aside ? 0 : j * (h / 2 + 7)), w, h }, c = price(r) + i * .3 + (j ? .6 : 0); if (!best || c < best.c) best = { ...r, c } }));
    used.push(best); l.box = { ...best, lines };
  }
  const zones = (scene.zones || []).map(q => {
    // round the blocks it holds, whatever size the stage gives them
    const held = N.filter(([, n]) => n.x >= q.x && n.x <= q.x + q.w && n.y >= q.y && n.y <= q.y + q.h).map(([id]) => nodes[id]);
    if (flat) { const b = held.length ? held.flatMap(p => [[p.x - p.w - 12, p.y - p.d - p.k - 34], [p.x + p.w + 12, p.y + p.k + 14]]) : [at(q.x, q.y), at(q.x + q.w, q.y + q.h)], xs = b.map(v => v[0]), ys = b.map(v => v[1]), x1 = Math.max(3, Math.min(...xs)), x2 = Math.min(W - 3, Math.max(...xs)), y1 = Math.max(3, Math.min(...ys)), y2 = Math.min(H - 3, Math.max(...ys)); return { label: q.label, pts: [[x1, y1], [x2, y1], [x2, y2], [x1, y2]], text: [x1 + 10, y1 + 17] } }
    const uv = held.length ? held.map(p => [(p.x / TX - p.y / TY) / 2, (p.x / TX + p.y / TY) / 2]) : [at(q.x, q.y), at(q.x + q.w, q.y + q.h)].map(([x, y]) => [(x / TX - y / TY) / 2, (x / TX + y / TY) / 2]), g = held.length ? 82 : 0;
    const u1 = Math.min(...uv.map(p => p[0])) - g, u2 = Math.max(...uv.map(p => p[0])) + g, v1 = Math.min(...uv.map(p => p[1])) - g, v2 = Math.max(...uv.map(p => p[1])) + g, to = (u, v) => [(u + v) * TX, (v - u) * TY];
    return { label: q.label, pts: [to(u1, v1), to(u2, v1), to(u2, v2), to(u1, v2)], text: to(u1 + 8, v1 + 12), tilt: true };
  });
  return { W, H, z, flat, straight: flat || front, nodes, links, zones };
}
// A step's scene: whole, or changes on top of the step before ({ with: {...}, drop: [...] }).
export function scenes(steps) {
  let prev = null;
  return steps.map(s => { const start = resolve(s.scene, prev); prev = beats(s, start).at(-1)?.scene || start; return start });
}
// A step's play, moment by moment: each one changes the scene and the figures the last one left.
// board is the state table beside the picture: { title, rows } starts one, a bare list of rows updates it.
export const merge = (b, add) => {
  if (add === undefined) return b; if (!Array.isArray(add)) return add || null; if (!b) return null;
  return { ...b, fresh: add.map(r => r[0]), rows: b.cols ? [...b.rows, ...add] : [...b.rows.map(r => add.find(x => x[0] === r[0]) || r), ...add.filter(x => !b.rows.some(r => r[0] === x[0]))] };
};
export function boards(steps) { let b = null; return steps.map((s, i) => { const at = b = merge(b && { ...b, fresh: [] }, s.board); for (const x of s.play || []) b = merge(b && { ...b, fresh: [] }, x.board); return at }) }
export function beats(step, start, bd = null) {
  let sc = start, m = step.metrics || {};
  return (step.play || []).map(b => {
    if (b.with || b.drop) sc = resolve({ with: b.with, drop: b.drop }, sc);
    if (b.hi && sc.code) sc = { ...sc, code: { ...sc.code, hi: b.hi } };
    m = { ...m, ...b.metrics };
    bd = merge(bd && { ...bd, fresh: [] }, b.board);
    return { ...b, scene: sc, metrics: m, board: bd };
  });
}
// Every way through a path in which a hop may be a list: ['a', ['b', 'c']] gives a-b and a-c.
export const lanes = path => path.reduce((all, h) => all.flatMap(p => [].concat(h).map(x => [...p, x])), [[]]);
export function resolve(sc, prev) {
  if (!sc) return prev || { nodes: {} };
  if (!sc.with && !sc.drop) return sc;
  const base = prev || { nodes: {} }, w = sc.with || {}, gone = new Set(sc.drop || []);
  if (base.draw && !w.nodes) return { ...base, data: { ...base.data, ...w.data }, ...(w.code && { code: w.code }) };
  if (base.seq && !w.nodes) return { ...base, seq: { ...base.seq, msgs: [...base.seq.msgs, ...(w.msgs || [])] } };
  if (base.time && !w.nodes) return { ...base, time: { ...base.time, ...w.time, events: [...base.time.events.filter(e => !gone.has(e.id)), ...(w.time?.events || [])] } };
  const nodes = {};
  for (const [id, n] of Object.entries(base.nodes || {})) if (!gone.has(id)) nodes[id] = n;
  for (const [id, n] of Object.entries(w.nodes || {})) nodes[id] = { ...nodes[id], ...n };
  const key = l => l.from + '>' + l.to, links = new Map();
  for (const l of base.links || []) if (nodes[l.from] && nodes[l.to] && !gone.has(key(l))) links.set(key(l), l);
  for (const l of w.links || []) links.set(key(l), { ...links.get(key(l)), ...l });
  const flows = (w.flows || base.flows || []).filter(f => f.path.flat().every(id => nodes[id]));
  const code = w.code || (gone.has('code') ? undefined : base.code);
  return { nodes, links: [...links.values()], flows, zones: w.zones || base.zones, view: w.view || base.view, ...(code && { code }) };
}
