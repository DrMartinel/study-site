// Blocks that look like the thing they stand for, drawn on the same tilted floor as the rest.
// A course adds its own the same way: shapes: { beaker: { w, d, draw: p => … } } (references/design.md).
import { shapes, TX, TY } from './geo.js';
// u runs up to the right, v down to the right, z straight up; [0, 0, 0] is the middle of the block's foot
export const iso = (u, v, z = 0) => [(u + v) * TX, (v - u) * TY - z];
// f: the colours of the block's three sides, its edge and its lettering, from the course's block style
export const pen = f => {
  const at = q => q.map(p => iso(...p).map(n => n.toFixed(1)).join(' ')).join('L'), line = (q, more = '') => `<path d="M${at(q)}" fill="none" stroke="${f.edge}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
  const poly = (q, fill = f.top, more = '') => `<path d="M${at(q)}z" fill="${fill}" stroke="${f.edge}" stroke-width="1.8" stroke-linejoin="round" ${more}/>`;
  // a solid with one corner at (u, v, z): a along u, b along v, h high
  const box = (u, v, z, a, b, h, c = f) => poly([[u, v, z], [u, v + b, z], [u, v + b, z + h], [u, v, z + h]], c.left) + poly([[u, v + b, z], [u + a, v + b, z], [u + a, v + b, z + h], [u, v + b, z + h]], c.right) + poly([[u, v, z + h], [u, v + b, z + h], [u + a, v + b, z + h], [u + a, v, z + h]], c.top);
  // lettering lying on the left side of a block, middle at (u, v, z)
  const text = (u, v, z, s, size = 13, fill = f.text) => { const [x, y] = iso(u, v, z); return `<text transform="matrix(.894 .447 0 1 ${x.toFixed(1)} ${y.toFixed(1)})" y="${size * .36}" font-size="${size}" font-weight="700" style="fill:${fill}">${s}</text>` };
  return { ...f, iso, line, poly, box, text };
};
const side = (p, u, v1, v2, z1, z2, fill) => p.poly([[u, v1, z1], [u, v2, z1], [u, v2, z2], [u, v1, z2]], fill);
Object.assign(shapes, {
  laptop: { w: 56, d: 40, draw: p => p.box(-26, -33, 0, 48, 66, 5) + [0, 1, 2].map(i => p.line([[-6 + i * 8, -25, 5], [-6 + i * 8, 25, 5]], 'stroke-dasharray="5 3"')).join('') + p.poly([[-20, -9, 5], [-20, 9, 5], [-11, 9, 5], [-11, -9, 5]], p.left) + p.box(20, -33, 5, 4, 66, 42) + side(p, 20, -28, 28, 10, 42, p.glass) },
  phone: { w: 26, d: 58, draw: p => p.box(-3, -17, 0, 6, 34, 60) + side(p, -3, -13, 13, 8, 54, p.glass) },
  rack: { w: 46, d: 80, draw: p => p.box(-24, -26, 0, 48, 52, 82) + [0, 1, 2, 3].map(i => side(p, -24, -21, 21, 8 + i * 18, 20 + i * 18, p.glass) + p.line([[-24, 8, 14 + i * 18], [-24, 16, 14 + i * 18]])).join('') },
  router: { w: 52, d: 24, draw: p => p.box(-26, -32, 0, 52, 64, 18) + [-18, 18].map(v => p.line([[14, v, 18], [14, v, 52]], 'stroke-width="4"')).join('') + [0, 1, 2, 3].map(i => side(p, -26, -24 + i * 12, -17 + i * 12, 5, 12, p.glass)).join('') },
  cloud: { w: 62, k: 22, d: 46, draw: p => `<ellipse cy="6" rx="52" ry="16" fill="#000" opacity=".16"/><path d="M-38 6a20 20 0 0 1-4-39 26 26 0 0 1 47-17 21 21 0 0 1 35 15 21 21 0 0 1 0 41z" fill="${p.top}" stroke="${p.edge}" stroke-width="2.4" stroke-linejoin="round"/>` },
  paper: { w: 44, d: 12, draw: p => p.box(-22, -28, 0, 44, 56, 9) + [12, 4, -4].map(u => p.line([[u, -20, 9], [u, 18, 9]])).join('') + p.line([[-12, -20, 9], [-12, 2, 9]]) },
  book: { w: 46, d: 18, draw: p => p.box(-24, -28, 0, 48, 56, 4) + p.box(-21, -28, 4, 42, 53, 10, { ...p, left: p.page, right: p.page, top: p.page }) + p.box(-24, -28, 14, 48, 56, 4) + p.line([[8, -14, 18], [8, 14, 18]]) + p.line([[0, -8, 18], [0, 8, 18]]) },
  house: { w: 46, d: 60, draw: p => p.box(-24, -26, 0, 48, 52, 32) + side(p, -24, -6, 6, 0, 19, p.right) + p.poly([[-28, -30, 32], [-28, 30, 32], [0, 30, 58], [0, -30, 58]], p.top) + p.poly([[-24, 26, 32], [24, 26, 32], [0, 26, 55]], p.right) + p.line([[-28, 30, 32], [0, 30, 58], [28, 30, 32]]) },
});
