// Tools for a course's own pictures: turn-taking, paths whose dots stay on the line, tinted boxes, wrapped lettering, tiles to count.
// Used by the page and by scripts/build.mjs. k is what a drawing gets as its second argument.
export const drawTools = k => {
  const held = v => v > 1 - 1e-9 ? 1 : Math.max(0, v), n1 = v => Math.round(v * 10) / 10;
  const breadth = (s, size) => [...String(s)].reduce((a, c) => { const b = c.normalize('NFD')[0]; return a + (/[iljtfrI.,:;|!'()\s-]/.test(b) ? .34 : /[mwMW–—%@]/.test(b) ? .9 : b !== b.toLowerCase() ? .7 : /[⺀-鿿가-힯]/.test(b) ? 1 : .59) }, 0) * size;
  const tint = (tone, strength = 24) => `color-mix(in oklab, ${k.c(tone)} ${strength}%, ${k.c('panel')})`;
  const middle = b => [b.x + b.w / 2, b.y + b.h / 2];
  // where the line from the middle of a box towards a point leaves the box
  const edge = (b, [x, y]) => { const [cx, cy] = middle(b), dx = x - cx, dy = y - cy, f = Math.min(dx ? b.w / 2 / Math.abs(dx) : Infinity, dy ? b.h / 2 / Math.abs(dy) : Infinity); return Number.isFinite(f) ? [cx + dx * f, cy + dy * f] : [cx, cy] };
  return Object.assign(k, {
    part: (a, from, to) => held((a - from) / (to - from)),
    turn: (a, i, n, overlap = 0) => { const w = 1 / (n + overlap); return held((a - i * w) / (w * (1 + overlap))) },
    ease: t => t * t * (3 - 2 * t),
    hop: ([x, y], [u, v], t, height = 18) => [x + (u - x) * t, y + (v - y) * t - height * 4 * t * (1 - t)],
    tint, breadth, edge,
    rect: (x, y, w, h, { tone = 'edge', fill = 24, r = 6, dash, wide = 1.8, o = 1 } = {}) => o < .02 ? '' : `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, w))}" height="${n1(Math.max(0, h))}" rx="${r}" fill="${fill ? tint(tone, fill) : 'none'}" stroke="${k.c(tone)}" stroke-width="${wide}"${dash ? ' stroke-dasharray="5 5"' : ''}${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}/>`,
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
