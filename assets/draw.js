// Tools for a course's own pictures: a camera, solids, names that find free room, the same scene twice, things that travel, turn-taking, tiles to count.
// Used by the page and by scripts/build.mjs. k is what a drawing gets as its second argument.
const placed = new Map();
export const drawTools = k => {
  const held = v => v > 1 - 1e-9 ? 1 : Math.max(0, v), n1 = v => Math.round(v * 10) / 10;
  const breadth = (s, size) => [...String(s)].reduce((a, c) => { const b = c.normalize('NFD')[0]; return a + (/[iljtfrI.,:;|!'()\s-]/.test(b) ? .34 : /[mwMW–—%@]/.test(b) ? .9 : b !== b.toLowerCase() ? .7 : /[⺀-鿿가-힯]/.test(b) ? 1 : .59) }, 0) * size;
  const tint = (tone, strength = 24) => `color-mix(in oklab, ${k.c(tone)} ${strength}%, ${k.c('panel')})`;
  const middle = b => [b.x + b.w / 2, b.y + b.h / 2];
  // where the line from the middle of a box towards a point leaves the box
  const edge = (b, [x, y]) => { const [cx, cy] = middle(b), dx = x - cx, dy = y - cy, f = Math.min(dx ? b.w / 2 / Math.abs(dx) : Infinity, dy ? b.h / 2 / Math.abs(dy) : Infinity); return Number.isFinite(f) ? [cx + dx * f, cy + dy * f] : [cx, cy] };
  const within = (q, x, y) => { let on = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if (q[i][1] > y !== q[j][1] > y && x < (q[j][0] - q[i][0]) * (y - q[i][1]) / (q[j][1] - q[i][1]) + q[i][0]) on = !on; return on };
  const corners = b => Array.isArray(b) ? b : [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]];
  return Object.assign(k, {
    // looks at the part [x, y, w, h] of a drawing made in its own units, as large as the stage allows. In data, a view glides: the camera moves in
    camera: ([x, y, w, h], { most = 2.4, edge: e = 6 } = {}) => {
      const s = Math.min((k.W - 2 * e) / w, (k.H - 2 * e) / h, most), ox = k.W / 2 - (x + w / 2) * s, oy = k.H / 2 - (y + h / 2) * s, at = ([u, v]) => [ox + u * s, oy + v * s];
      return { s, at, wrap: svg => `<g transform="translate(${n1(ox)} ${n1(oy)}) scale(${s.toFixed(4)})">${svg}</g>`, area: b => corners(b).map(at),
        // the outline on the screen of a solid whose foot stands at p: for names() to keep clear of
        shape: ([px, py], [u, v, z, a, b, h]) => [[u, v, z], [u, v + b, z], [u + a, v + b, z], [u + a, v + b, z + h], [u + a, v, z + h], [u, v, z + h]].map(q => { const [X, Y] = k.iso(...q); return at([px + X, py + Y]) }) };
    },
    put: ([x, y], svg, { o = 1, s = 1 } = {}) => o < .02 ? '' : `<g transform="translate(${n1(x)} ${n1(y)})${s !== 1 ? ` scale(${s.toFixed(3)})` : ''}"${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}>${svg}</g>`,
    // solids on the tilted floor: u up to the right, v down to the right, z up. Lettering lies on the top, the left or the right side
    solid: () => {
      k.deep?.(); const pts = q => q.map(p => k.iso(...p).map(n1).join(' ')).join('L'), dark = (c, p) => `color-mix(in oklab, ${c} ${100 - p}%, black)`;
      const face = (q, { tone = 'ink', fill = 24, shade = 0, lit, o = .55 } = {}) => `<path d="M${pts(q)}z" fill="${shade ? dark(tint(tone, fill), shade) : tint(tone, fill)}" stroke="${k.c(lit === true ? 'ink' : lit || 'ink')}" stroke-opacity="${lit ? 1 : o}" stroke-width="${lit ? 2 : 1.1}" stroke-linejoin="round"/>`;
      const letter = m => (u, v, z, s, { size = 14, tone = 'ink', bold = true } = {}) => { const [x, y] = k.iso(u, v, z); return `<text transform="matrix(${m} ${n1(x)} ${n1(y)})" y="${n1(size * .36)}" font-size="${size}" font-weight="${bold ? 700 : 500}" style="text-anchor:middle;fill:${k.c(tone)}">${s}</text>` };
      return { face, top: letter('.894 .447 -.894 .447'), left: letter('.894 .447 0 1'), right: letter('.894 -.447 0 1'),
        box: (u, v, z, a, b, h, o = {}) => face([[u, v, z], [u, v + b, z], [u, v + b, z + h], [u, v, z + h]], { ...o, shade: 20 }) + face([[u, v + b, z], [u + a, v + b, z], [u + a, v + b, z + h], [u, v + b, z + h]], { ...o, shade: 40 }) + face([[u, v, z + h], [u, v + b, z + h], [u + a, v + b, z + h], [u + a, v, z + h]], o),
        line: (q, { tone = 'ink', wide = 2, o = 1, dash } = {}) => `<path d="M${pts(q)}" fill="none" stroke="${k.c(tone)}" stroke-width="${wide}" stroke-linecap="round" stroke-linejoin="round"${dash ? ' stroke-dasharray="4 5"' : ''} opacity="${o}"/>` };
    },
    // names with a line to the thing: [{ at: [x, y], text: 'Name|a small note', tone }]. Each goes to the nearest free room, clear of the shapes in avoid
    names: (list, { avoid = [], size = 14, o = 1 } = {}) => {
      if (o < .02 || !list.length) return ''; const id = JSON.stringify([k.W, k.H, size, list, avoid], (_, v) => typeof v === 'number' ? Math.round(v) : v); let put = placed.get(id);
      if (!put) {
        const solid = avoid.map(corners), cross = (a, b, c, d) => { const f = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return f(a, b, c) * f(a, b, d) < 0 && f(c, d, a) * f(c, d, b) < 0 }; put = [];
        const spot = (n, rest) => {
          const lines = String(n.text).split('|'), w = Math.max(...lines.map((l, i) => breadth(l, i ? size - 1 : size * 1.05))) + 8, h = lines.length * 17 + 2, [ax, ay] = n.at; let best;
          const at = (cx, cy, far) => { const b = { x: cx - w / 2, y: cy - h / 2, w, h }, q = corners(b), e = edge(b, n.at); let c = far * .06;
            for (let p = 0; p <= 6; p++) for (let j = 0; j <= 2; j++) for (const t of solid) if (within(t, b.x + w * p / 6, b.y + h * j / 2)) c += 2;
            for (const m of rest) { if (b.x < m.b.x + m.b.w + 4 && m.b.x < b.x + w + 4 && b.y < m.b.y + m.b.h + 2 && m.b.y < b.y + h + 2) c += 60; if (cross(n.at, e, m.n.at, m.e)) c += 14; for (let p = 1; p < 9; p++) { if (within(corners(m.b), ax + (e[0] - ax) * p / 8, ay + (e[1] - ay) * p / 8)) c += 5; if (within(q, m.n.at[0] + (m.e[0] - m.n.at[0]) * p / 8, m.n.at[1] + (m.e[1] - m.n.at[1]) * p / 8)) c += 5 } }
            for (const z of list) if (within(q, ...z.at)) c += 12; if (!best || c < best.c) best = { c, b, e, n, lines } };
          for (const d of [22, 40, 60, 84, 112, 144, 180]) for (let i = 0; i < 16; i++) { const g = i * Math.PI / 8, cx = ax + Math.cos(g) * (d + w / 2 * Math.abs(Math.cos(g))), cy = ay + Math.sin(g) * (d + h / 2 * Math.abs(Math.sin(g))); if (cx - w / 2 >= 2 && cy - h / 2 >= 2 && cx + w / 2 <= k.W - 2 && cy + h / 2 <= k.H - 2) at(cx, cy, d) }
          if (!best) at(Math.max(w / 2 + 2, Math.min(k.W - w / 2 - 2, ax)), Math.max(h / 2 + 2, Math.min(k.H - h / 2 - 2, ay + 24)), 200); return best;
        };
        for (const n of list) put.push(spot(n, put)); for (let turn = 0; turn < 3; turn++) put.forEach((m, i) => { put[i] = spot(m.n, put.filter(x => x !== m)) });
        if (placed.size > 60) placed.clear(); placed.set(id, put);
      }
      return `<g${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}>${put.map(({ e, n }) => `<path d="M${n.at.map(n1)}L${e.map(n1)}" stroke="${k.c(n.tone || 'ink')}" stroke-width="1.4"/><circle cx="${n1(n.at[0])}" cy="${n1(n.at[1])}" r="3.2" fill="${k.c(n.tone || 'ink')}"/>`).join('')}${put.map(({ b, n, lines }) => lines.map((l, i) => k.say(n1(b.x + b.w / 2), n1(b.y + 14 + i * 16), l, { bold: !i, size: i ? size - 1 : size, tone: i ? 'dim' : n.tone || 'ink' })).join('')).join('')}</g>`;
    },
    // the same scene twice, side by side or one under the other: draw(k, i) gets half the stage, and nothing leaves its half. ends say what came out, once done is 1
    pair: (draw, { titles = [], ends = [], tones = [], done = 1 } = {}) => {
      const wide = k.W / k.H > 1.25, W = wide ? k.W / 2 : k.W, H = wide ? k.H : k.H / 2, head = titles.length ? 24 : 0, foot = ends.length ? 24 : 0;
      return [0, 1].map(i => { const x = wide ? i * W : 0, y = wide ? 0 : i * H, half = drawTools(Object.assign(Object.create(k), { W: W - 12, H: H - head - foot - 8 }));
        return (titles[i] ? k.say(x + W / 2, y + 17, titles[i], { bold: true, size: 15 }) : '') + `<svg x="${n1(x + 6)}" y="${n1(y + head + 4)}" width="${n1(half.W)}" height="${n1(half.H)}">${draw(half, i)}</svg>` + (ends[i] && done > .02 ? `<g opacity="${done.toFixed(2)}">${k.say(x + W / 2, y + H - 8, ends[i], { bold: true, size: 14, tone: tones[i] || 'ink' })}</g>` : '') }).join('') + `<path d="${wide ? `M${n1(W)} 8V${n1(k.H - 8)}` : `M8 ${n1(H)}H${n1(k.W - 8)}`}" stroke="${k.c('rule')}"/>`;
    },
    // something on its way: at is where it is now, trail the dotted line it follows while it moves
    travel: (a, b, t, { high = 40, tone = 'accent' } = {}) => ({ at: k.hop(a, b, k.ease(t), high), moving: t > 0 && t < 1, trail: t > 0 && t < 1 ? `<path d="M${a.map(n1)}Q${n1((a[0] + b[0]) / 2)} ${n1((a[1] + b[1]) / 2 - high * 2)} ${b.map(n1)}" fill="none" stroke="${k.c(tone)}" stroke-width="2.4" stroke-dasharray="2 7" stroke-linecap="round"/>` : '' }),
    part: (a, from, to) => held((a - from) / (to - from)),
    turn: (a, i, n, overlap = 0) => { const w = 1 / (n + overlap); return held((a - i * w) / (w * (1 + overlap))) },
    ease: t => t * t * (3 - 2 * t),
    hop: ([x, y], [u, v], t, height = 18) => [x + (u - x) * t, y + (v - y) * t - height * 4 * t * (1 - t)],
    tint, breadth, edge,
    rect: (x, y, w, h, { tone = 'edge', fill = 24, line = tone, r = 6, dash, wide = 1.8, o = 1 } = {}) => o < .02 ? '' : `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" fill="${fill ? tint(tone, fill) : 'none'}" stroke="${k.c(line)}" stroke-width="${wide}"${dash ? ' stroke-dasharray="5 5"' : ''}${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}/>`,
    dot: ([x, y], { tone = 'accent', r = 7, o = 1 } = {}) => o < .02 ? '' : `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${k.c(tone)}" stroke="${k.c('panel')}" stroke-width="1.5"${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}/>`,
    // lettering broken into lines no wider than width, its middle at x, y
    text: (x, y, s, width = 1e4, { size = 14, bold, tone = 'ink', anchor = 'middle', o = 1 } = {}) => { if (s == null || s === '' || o < .02) return ''; const out = []; for (const w of String(s).split(' ')) { const last = out.at(-1); if (last != null && breadth(last + ' ' + w, size * (bold ? 1.05 : 1)) <= width) out[out.length - 1] += ' ' + w; else out.push(w) } return out.map((l, i) => `<text x="${n1(x)}" y="${n1(y + (i - (out.length - 1) / 2) * size * 1.25 + size * .35)}" font-size="${size}" font-weight="${bold ? 700 : 500}"${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''} style="text-anchor:${anchor};fill:${k.c(tone)}">${l}</text>`).join('') },
    // n equal squares, as large as the box allows
    tiles: (b, n, cols, most = 54) => { const rows = Math.ceil(n / cols), c = Math.max(4, Math.min(b.w / cols, b.h / rows, most)), w = c * cols, h = c * rows, x = b.x + (b.w - w) / 2, y = b.y + (b.h - h) / 2; return { c, x, y, w, h, at: i => [x + (i % cols + .5) * c, y + (Math.floor(i / cols) + .5) * c] } },
    // a line from one box or point to another: it touches both, and at(t) is the place of a dot on it
    link: (a, b, { tone = 'edge', wide = 2, dash, bend = 0, tip } = {}) => {
      const isBox = v => !Array.isArray(v), ma = isBox(a) ? middle(a) : a, mb = isBox(b) ? middle(b) : b, p = isBox(a) ? edge(a, mb) : a, q = isBox(b) ? edge(b, ma) : b, dx = q[0] - p[0], dy = q[1] - p[1], m = [(p[0] + q[0]) / 2 - dy * bend, (p[1] + q[1]) / 2 + dx * bend];
      const at = t => { const e = 1 - t; return [e * e * p[0] + 2 * e * t * m[0] + t * t * q[0], e * e * p[1] + 2 * e * t * m[1] + t * t * q[1]] }, g = Math.atan2(q[1] - m[1], q[0] - m[0]), l = d => `${n1(q[0] - 9 * Math.cos(g + d))} ${n1(q[1] - 9 * Math.sin(g + d))}`;
      return { from: p, to: q, at, svg: `<path d="M${p.map(n1)}Q${m.map(n1)} ${q.map(n1)}" fill="none" stroke="${k.c(tone)}" stroke-width="${wide}"${dash ? ' stroke-dasharray="6 5"' : ''}/>${tip ? `<path d="M${q.map(n1)}L${l(.45)}L${l(-.45)}z" fill="${k.c(tone)}"/>` : ''}` };
    },
  });
};
