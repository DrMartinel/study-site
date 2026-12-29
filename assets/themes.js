// Colour schemes: every value is [light, dark]. A course names one (theme: 'harbor') or adjusts one
// (theme: { base: 'studio', accent: ['#…', '#…'] }). scripts/build.mjs checks whichever it gets.
// accent: buttons, progress, where you are. main and alt: traffic. good bad warn keep their meaning.
const signs = { good: ['#0b7443', '#5fd37a'], bad: ['#bb241d', '#ff7d73'], warn: ['#7d5a00', '#efc75e'] };
const kin = { bad: ['#b8123f', '#ff7585'], warn: ['#6b6200', '#ecdf5a'] };
export const THEMES = {
  // the default: near-black workshop, green accent, pastel blocks
  studio: { ...signs, ...kin, bg: ['#f1f3f5', '#0a0b0f'], panel: ['#ffffff', '#121318'], soft: ['#e6e9ed', '#1c1e26'], rule: ['#cfd4db', '#2b2e38'], edge: ['#767d89', '#6f7482'], ink: ['#15181e', '#f2f3f6'], dim: ['#505763', '#a3a8b4'], accent: ['#0b7443', '#5fd37a'], main: ['#a8480a', '#f9a866'], alt: ['#6a42c2', '#bda6f2'] },
  // warm charcoal and paper, one orange accent: algorithms, craft, anything with one thing to follow
  ember: { ...signs, bad: ['#a80f3f', '#ff8296'], warn: ['#6b6200', '#ecdf5a'], bg: ['#f6f3ec', '#0c0c0d'], panel: ['#fffefb', '#151516'], soft: ['#ebe6da', '#222224'], rule: ['#d8d1c1', '#303033'], edge: ['#857d6c', '#77777d'], ink: ['#1b1a18', '#f4f2ee'], dim: ['#5e594f', '#aaa7a0'], accent: ['#b23a14', '#f58a62'], main: ['#5b564c', '#c9c4ba'], alt: ['#4a58b8', '#a5b1fa'] },
  // blue: systems, engineering, science
  harbor: { ...signs, bg: ['#edf2f9', '#0a101c'], panel: ['#ffffff', '#111a2b'], soft: ['#e1e9f4', '#1b273d'], rule: ['#c6d2e3', '#2b3a57'], edge: ['#71839f', '#6d82a8'], ink: ['#10203a', '#edf3fc'], dim: ['#4a5b76', '#a9b8d0'], accent: ['#1f56d8', '#82aaff'], main: ['#1f56d8', '#82aaff'], alt: ['#7436c6', '#c99cff'] },
  // green-grey: biology, health, environment, food
  grove: { ...signs, bg: ['#edf3f0', '#0b1412'], panel: ['#ffffff', '#121f1b'], soft: ['#dfeae5', '#1d2f2a'], rule: ['#c0d2ca', '#2d443b'], edge: ['#6b867b', '#6f9284'], ink: ['#12302a', '#ecf6f1'], dim: ['#48615a', '#a7bfb5'], accent: ['#006d77', '#4fcfd4'], main: ['#2458bd', '#86adff'], alt: ['#7439bd', '#c69dff'] },
  // violet: languages, psychology, design, music
  plum: { ...signs, bg: ['#f5f0f8', '#130c1b'], panel: ['#ffffff', '#1e152a'], soft: ['#ebe2f1', '#2f213e'], rule: ['#d6c8e0', '#453357'], edge: ['#8b769b', '#927ba8'], ink: ['#2a1738', '#f7f0fb'], dim: ['#655371', '#c0adcd'], accent: ['#7a35b8', '#cd9dff'], main: ['#2b5bc4', '#8fb2ff'], alt: ['#00707f', '#4fcbd8'] },
  // paper and blue ink: history, law, economics, literature
  folio: { ...signs, bg: ['#f3efe4', '#131418'], panel: ['#fffdf8', '#1d1f24'], soft: ['#e9e2d2', '#2b2d34'], rule: ['#d4cab4', '#41444d'], edge: ['#8a7e66', '#858a99'], ink: ['#1d2538', '#f4f1e9'], dim: ['#5b5a5c', '#b9b6ae'], accent: ['#1f509f', '#86b0fa'], main: ['#1f509f', '#86b0fa'], alt: ['#6f3aad', '#c69ff5'] },
};
// How a course looks beyond its colours. Every choice has a default; a course says why it chose (references/design.md).
export const DESIGN = {
  type: ['mono', 'sans', 'serif', 'condensed'], blocks: ['pastel', 'hatch', 'line'], corners: ['round', 'square'], ground: ['tiles', 'dots', 'plain'],
  frame: ['three', 'reader', 'stage'], board: ['side', 'dock'], code: ['stage', 'panel'],
};
const TYPES = {
  mono: { text: 'JetBrains Mono', head: 'JetBrains Mono', load: ['JetBrains+Mono:wght@400;600;700;800'] },
  sans: { text: 'Inter', head: 'Inter', load: ['Inter:wght@400;600;700;800', 'JetBrains+Mono:wght@400;700'] },
  serif: { text: 'Source Sans 3', head: 'Source Serif 4', load: ['Source+Sans+3:wght@400;600;700', 'Source+Serif+4:wght@400;700', 'JetBrains+Mono:wght@400;700'] },
  condensed: { text: 'IBM Plex Sans Condensed', head: 'IBM Plex Sans Condensed', load: ['IBM+Plex+Sans+Condensed:wght@400;600;700', 'JetBrains+Mono:wght@400;700'] },
};
export const designOf = d => { const o = { ...Object.fromEntries(Object.entries(DESIGN).map(([k, v]) => [k, v[0]])), ...d }; return { ...o, font: typeof o.type === 'object' ? { ...TYPES.sans, ...o.type } : TYPES[o.type] } };
export const fontsOf = d => `https://fonts.googleapis.com/css2?${d.font.load.map(f => 'family=' + f).join('&')}&display=swap`;
const stack = f => `"${f}",${/mono/i.test(f) ? 'ui-monospace,Menlo,Consolas,monospace' : /serif/i.test(f) ? 'Georgia,serif' : 'system-ui,sans-serif'}`;
export const designCss = d => `:root{--text:${stack(d.font.text)};--head:${stack(d.font.head)};--code:${stack('JetBrains Mono')};--bone:#efebe1;--bone2:#cfcabd}${d.css || ''}`;
// blocks and folders look the same in every scheme, light or dark; dark ink sits on all of them
const SOLID = { sky: '#a9cdf4', peach: '#f7b681', lilac: '#c4b1ea', mint: '#a5dcae', sand: '#efd08c', rose: '#f4a5a3', steel: '#b9bec9', on: '#14161c' };
export const HUES = Object.keys(SOLID).filter(k => k !== 'on');
export const themeOf = t => typeof t === 'object' && t ? { ...(THEMES[t.base || 'studio'] || {}), ...t } : THEMES[t || 'studio'];
const NAMES = { good: 'green', bad: 'red', warn: 'amber', alt: 'violet', accent: 'line' };
export const css = t => ':root{' + Object.entries(t).filter(([k]) => k !== 'base').map(([k, [a, b]]) => `--${NAMES[k] || k}:light-dark(${a},${b})`).join(';') + ';' + Object.entries(SOLID).map(([k, v]) => `--${k}:${v}`).join(';') + '}';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
const lum = h => { const [r, g, b] = rgb(h); return .2126 * r + .7152 * g + .0722 * b };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05) };
const lab = h => { const [r, g, b] = rgb(h), l = Math.cbrt(.4122 * r + .5363 * g + .0515 * b), m = Math.cbrt(.2119 * r + .6807 * g + .1074 * b), s = Math.cbrt(.0883 * r + .2817 * g + .63 * b); return [.2105 * l + .7936 * m - .0041 * s, 1.978 * l - 2.4286 * m + .4506 * s, .0259 * l + .7828 * m - .8087 * s] };
const apart = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
export function flaws(t) {
  const out = [], need = ['bg', 'panel', 'soft', 'rule', 'edge', 'ink', 'dim', 'accent', 'main', 'alt', 'good', 'bad', 'warn'];
  for (const k of need) if (!Array.isArray(t[k]) || t[k].length !== 2 || t[k].some(v => !/^#[0-9a-f]{6}$/i.test(v))) out.push(`${k} must be two colours like ['#112233', '#ddeeff']`);
  if (out.length) return out;
  ['light', 'dark'].forEach((mode, i) => {
    const c = k => t[k][i], say = (a, b, min) => { const r = contrast(c(a), c(b)); if (r < min) out.push(`${mode}: ${a} on ${b} is ${r.toFixed(1)}:1, needs ${min}`) };
    for (const b of ['bg', 'panel', 'soft']) for (const a of ['ink', 'dim', 'accent', 'main', 'alt', 'good', 'bad', 'warn']) say(a, b, 4.5);
    for (const b of ['bg', 'panel']) say('edge', b, 3);
    for (const a of ['main', 'alt']) for (const b of ['good', 'bad', 'warn', 'alt']) if (a !== b && apart(c(a), c(b)) < .09) out.push(`${mode}: ${a} is too close to ${b}`);
  });
  return out;
}
