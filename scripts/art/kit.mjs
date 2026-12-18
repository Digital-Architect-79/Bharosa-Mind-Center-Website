/**
 * Drawing kit for the website's illustrations (Figma page "22 Web · Illustrations").
 * `pnpm art` runs scripts/art/build.mjs, which writes src/assets/art/*.svg. Edit the scenes here, never the SVG files.
 *
 * The look
 *   - Every scene is 800 × 400 and fills its frame, with the subject inside the middle square (x 200–600), so one
 *     drawing works as a wide banner, a 3:2 card and a square thumbnail.
 *   - Two settings: a lit room (linen wall, arch, warm light from the window) and open country (layered hills, sun).
 *     Night scenes use Blue Berry.
 *   - Flat shapes with soft light. No outlines round everything: thin ink lines are for detail only.
 *   - People are simple and faceless, in everyday clothes. Scenes show care and daily life, never symptoms, distress,
 *     drug use, pills being taken or test pages.
 *   - The butterfly is the one from the logo, unchanged in shape.
 *
 * Motion classes do nothing in an <img>; `Art.astro` with `live` puts the drawing inline and global.css moves them:
 *   a-fly wing beat · a-bob small float · a-sway plants and lamps · a-glow light breathing · a-drift clouds ·
 *   a-draw a line that draws itself · a-rise something that rises into place
 */

export const C = {
  ink: '#172A3F',
  raised: '#1F3650',
  slate: '#3A5470',
  haze: '#8FA0B3',
  mist: '#C4CDD8',
  yellow: '#FFC933',
  honey: '#F2B01E',
  butter: '#FFDF85',
  soft: '#FFF3CF',
  linen: '#FFFAF0',
  deep: '#FAF0DC',
  sand: '#F0E2C4',
  wheat: '#E3CF9F',
  stone: '#C9C2B4',
  white: '#FFFFFF',
  // Artwork only: skin and hair for the faceless figures.
  skin: '#C68B59',
  skin2: '#A86F42',
  hair: '#172A3F',
  grey: '#B9BEC6',
};

const n = (v) => String(Math.round(v * 10) / 10);
const at = (o = {}) => Object.entries(o).filter(([, v]) => v != null && v !== false).map(([k, v]) => ` ${k}="${v}"`).join('');

/* ---------- shapes ---------- */
export const R = (x, y, w, h, rx, fill, ex) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${rx ? ` rx="${rx}"` : ''} fill="${fill}"${at(ex)}/>`;
export const O = (cx, cy, r, fill, ex) => `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${at(ex)}/>`;
export const E = (cx, cy, rx, ry, fill, ex) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}"${at(ex)}/>`;
export const P = (d, fill, ex) => `<path d="${d}" fill="${fill}"${at(ex)}/>`;
export const L = (d, stroke = C.ink, w = 2.5, ex) => `<path d="${d}" stroke="${stroke}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${at(ex)}/>`;
export const G = (body, ex) => `<g${at(ex)}>${body}</g>`;
export const move = (x, y, body, { s = 1, rot = 0, flip = false } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)})${rot ? ` rotate(${rot})` : ''}${s !== 1 || flip ? ` scale(${flip ? -s : s} ${s})` : ''}">${body}</g>`;
export const cls = (c, body) => `<g class="${c}">${body}</g>`;
/** A line that draws itself when the scene is live. */
export const draw = (d, stroke = C.ink, w = 2.5, ex = {}) => L(d, stroke, w, { class: 'a-draw', pathLength: 1, ...ex });
export const dotted = (d, stroke = C.ink, w = 3, gap = 10, ex) => L(d, stroke, w, { 'stroke-dasharray': `0 ${gap}`, ...ex });

/* ---------- frame ---------- */
const defs = {
  wall: `<linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFAF0"/><stop offset="1" stop-color="#F8E9C8"/></linearGradient>`,
  sky: `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3CF"/><stop offset="1" stop-color="#FFFAF0"/></linearGradient>`,
  night: `<linearGradient id="night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#12233A"/><stop offset="1" stop-color="#2A4663"/></linearGradient>`,
  glow: `<radialGradient id="glow"><stop offset="0" stop-color="#FFC933" stop-opacity=".75"/><stop offset=".45" stop-color="#FFD866" stop-opacity=".32"/><stop offset="1" stop-color="#FFE9AE" stop-opacity="0"/></radialGradient>`,
  beam: `<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A" stop-opacity=".6"/><stop offset="1" stop-color="#FFE9AE" stop-opacity="0"/></linearGradient>`,
  pane: `<linearGradient id="pane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE9AE"/><stop offset="1" stop-color="#FFF9E8"/></linearGradient>`,
};
/** The finished file. Only the gradients a scene uses are written into it. */
export const svg = (body, { w = 800, h = 400, scale = 2.5 } = {}) => {
  const used = Object.entries(defs).filter(([k]) => body.includes(`url(#${k})`)).map(([, v]) => v).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}" fill="none" aria-hidden="true">${used ? `<defs>${used}</defs>` : ''}${body}</svg>\n`;
};
export const FLOOR = 336;

/* ---------- settings ---------- */
export const archPath = (cx, base, w, h) => `M${n(cx - w / 2)} ${n(base)}V${n(base - h + w / 2)}A${n(w / 2)} ${n(w / 2)} 0 0 1 ${n(cx + w / 2)} ${n(base - h + w / 2)}V${n(base)}Z`;
/** A lit room: wall, big soft arch, floor. */
export const room = (body, { arch = 400, aw = 430, ah = 296, tone = C.soft, floor = C.sand } = {}) =>
  svg(R(0, 0, 800, 400, 0, 'url(#wall)') + (aw ? P(archPath(arch, FLOOR, aw, ah), tone) : '') + R(0, FLOOR, 800, 64, 0, floor) + R(0, FLOOR, 800, 3, 0, C.wheat, { opacity: 0.6 }) + body);
/** Open country: sky, sun glow and three hills. The front hill leaves about y 330 for standing on. */
export const country = (body, { sun = [560, 150, 44], back = true, ground = C.butter, rise = true } = {}) =>
  svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') +
      (sun ? O(sun[0], sun[1], sun[2] * 3.4, 'url(#glow)', { class: 'a-glow' }) + (rise ? cls('a-rise', O(sun[0], sun[1], sun[2], C.yellow)) : O(sun[0], sun[1], sun[2], C.yellow)) : '') +
      (back ? P('M0 262C90 214 190 206 300 244S520 286 640 236 760 210 800 222V400H0Z', C.sand) + P('M0 304C120 262 250 268 390 300S660 320 800 272V400H0Z', C.wheat, { opacity: 0.75 }) : '') +
      P('M0 346C160 318 320 324 460 338S700 344 800 326V400H0Z', ground) +
      body,
  );
/** Night in Blue Berry, with stars. */
export const nightSky = (body, { moon = [560, 110, 34], hills = true } = {}) =>
  svg(
    R(0, 0, 800, 400, 0, 'url(#night)') +
      stars([[90, 70, 2], [160, 130, 1.5], [236, 52, 2.2], [318, 104, 1.5], [430, 44, 2], [486, 130, 1.4], [660, 60, 2.2], [716, 150, 1.6], [764, 84, 1.4], [40, 170, 1.4], [612, 190, 1.4]]) +
      (moon ? O(moon[0], moon[1], moon[2] * 3, 'url(#glow)', { class: 'a-glow', opacity: 0.7 }) + crescent(...moon) : '') +
      (hills ? P('M0 286C110 244 230 244 350 276S600 306 800 250V400H0Z', C.raised) + P('M0 340C160 312 330 322 480 338S700 342 800 322V400H0Z', C.ink) : '') +
      body,
  );
export const stars = (list, fill = C.butter) => cls('a-glow', list.map(([x, y, r]) => O(x, y, r, fill)).join(''));
export const crescent = (x, y, r, fill = C.yellow) => P(`M${n(x - r * 0.2)} ${n(y - r)}A${r} ${r} 0 1 0 ${n(x + r)} ${n(y + r * 0.3)}A${n(r * 0.86)} ${n(r * 0.86)} 0 0 1 ${n(x - r * 0.2)} ${n(y - r)}Z`, fill);
export const shadow = (x, y, rx, ry = 6, o = 0.12) => E(x, y, rx, ry, C.ink, { opacity: o });

/* ---------- the butterfly (logo artwork, 56 × 56 box centred on 27.2, 27.8) ---------- */
const BFLY =
  'M19.6 50.2C22.2 49.7 24.4 47.6 25.2 44.8 25.4 44.3 25.4 43.6 25.4 39.9L25.5 35.7H20.5C16.4 35.7 15.4 35.7 14.7 35.8 13.7 36 12.4 36.4 11.6 36.8 9.5 37.9 7.6 39.9 6.7 42.1 6 43.6 5.6 45.8 5.8 47 6.1 48.5 7.2 49.8 8.6 50.2 9.2 50.4 18.6 50.4 19.6 50.2ZM46.3 50.1C47.5 49.5 48.4 48.3 48.6 47 48.8 45.9 48.5 44 48 42.6 46.7 39.3 44.1 37 40.6 36L39.6 35.7 34.3 35.7H29L29 40C29 44.2 29 44.3 29.3 45 29.5 45.7 29.9 46.6 30.3 47.2 31 48.2 32.4 49.3 33.6 49.8 34.8 50.3 35 50.4 40.6 50.3L45.7 50.3ZM25.4 28.4C25.4 25.4 25.4 24.6 25.2 23.9 24.2 18.5 20.3 14.5 14.8 13.3 14 13.1 13.6 13.1 9.2 13.1 6.1 13 4.3 13.1 3.9 13.1 2.5 13.4 1.2 14.4 .5 15.7 .1 16.6-.1 17.5 .1 19 .4 22.6 2 25.8 4.5 28.2 6.8 30.3 9.8 31.7 13 32 13.4 32 16.4 32.1 19.6 32L25.4 32ZM42.6 31.9C43.7 31.6 45.5 31 46.5 30.6 50.6 28.5 53.4 24.7 54.2 20.1 54.4 18.8 54.4 17.1 54.2 16.4 53.6 14.7 52.2 13.4 50.5 13.1 50.1 13.1 48.4 13 45.2 13.1 40.8 13.1 40.4 13.1 39.6 13.3 36.9 13.9 34.8 15 32.9 17 31.3 18.5 30.3 20.2 29.7 22.1 29.1 23.9 29 24.1 29 28.3L29 32.1 35.3 32.1C40.9 32 41.8 32 42.6 31.9ZM28.1 15.2C28.5 15 31.2 11.7 31.5 11 31.9 10.2 31.8 9.8 29.9 7.5 28.3 5.5 28 5.3 27.3 5.3 26.5 5.3 26.3 5.4 24.7 7.4 23.9 8.5 23.1 9.4 23 9.6 22.8 10.1 22.8 10.7 23 11.1 23.4 11.7 26.1 15.1 26.5 15.3 26.9 15.5 27.7 15.5 28.1 15.2Z';
export const fly = (x, y, s = 0.8, { rot = 14, fill = C.yellow } = {}) =>
  `<g transform="translate(${n(x)} ${n(y)}) rotate(${rot}) scale(${s})">${cls('a-bob', cls('a-fly', `<path transform="translate(-27.2 -27.8)" d="${BFLY}" fill="${fill}"/>`))}</g>`;

/* ---------- nature ---------- */
/** A leaf from its base, pointing at `deg` (-90 = up). */
export const leaf = (x, y, deg, len, wid, fill = C.honey) => {
  const a = (deg * Math.PI) / 180, [dx, dy] = [Math.cos(a), Math.sin(a)], [px, py] = [-dy * wid, dx * wid];
  const m = [x + dx * len * 0.45, y + dy * len * 0.45];
  return P(`M${n(x)} ${n(y)}Q${n(m[0] + px)} ${n(m[1] + py)} ${n(x + dx * len)} ${n(y + dy * len)}Q${n(m[0] - px)} ${n(m[1] - py)} ${n(x)} ${n(y)}Z`, fill);
};
/** A potted plant standing on (x, base). kind: fan | tall | round */
export const plant = (x, base, s = 1, { kind = 'fan', pot = C.white, a = C.slate, b = C.ink } = {}) => {
  const t = -34;
  const leaves = {
    fan: [[-150, 40, 13, b], [-30, 40, 13, b], [-122, 56, 14, a], [-58, 56, 14, a], [-92, 64, 14, b]],
    tall: [[-104, 92, 9, a], [-78, 100, 9, b], [-116, 66, 9, b], [-64, 70, 9, a], [-91, 112, 9, a]],
    round: [[-160, 34, 18, a], [-20, 34, 18, a], [-130, 46, 20, b], [-50, 46, 20, b], [-90, 52, 22, a]],
  }[kind];
  return (
    shadow(x, base, 24 * s, 4 * s) +
    move(x, base, cls('a-sway', leaves.map(([d, l, w, c]) => leaf(0, t, d, l, w, c)).join('')) + P('M-19 -36H19L14 0H-14Z', pot) + P('M-19 -36H19L18 -28H-18Z', C.ink, { opacity: 0.1 }), { s })
  );
};
export const tree = (x, base, s = 1, { crown = C.slate, crown2 = C.ink, trunk = C.ink } = {}) =>
  shadow(x, base, 34 * s, 5 * s) +
  move(x, base, P('M-4 0C-3 -30 -3 -50 -2 -78H3C3 -50 4 -30 6 0Z', trunk) + L('M0 -46L16 -64M0 -36L-14 -52', trunk, 3) + cls('a-sway', O(-20, -84, 25, crown2) + O(22, -80, 22, crown2) + O(2, -106, 32, crown)), { s });
/** A slim tree seen far away. */
export const poplar = (x, base, h = 50, fill = C.slate) => R(x - 1.2, base - h * 0.4, 2.4, h * 0.4, 1, C.ink) + E(x, base - h * 0.62, h * 0.17, h * 0.4, fill);
export const cloud = (x, y, s = 1, fill = C.white, o = 0.9) => move(x, y, cls('a-drift', P('M-46 12H42A15 15 0 0 0 44 -18 24 24 0 0 0 0 -28 19 19 0 0 0 -32 -18 15 15 0 0 0 -46 12Z', fill, { opacity: o })), { s });
export const bird = (x, y, s = 1, c = C.ink) => L(`M${n(x - 11 * s)} ${n(y - 4 * s)}Q${n(x - 5 * s)} ${n(y - 8 * s)} ${n(x)} ${n(y)}Q${n(x + 5 * s)} ${n(y - 8 * s)} ${n(x + 11 * s)} ${n(y - 4 * s)}`, c, 2);
export const grass = (x, y, c = C.honey) => L(`M${x} ${y}q-2 -8 -7 -11M${x} ${y}q0 -9 1 -14M${x} ${y}q3 -7 8 -9`, c, 2);
export const water = (y, fill = C.mist) => R(0, y, 800, 400 - y, 0, fill) + L(`M90 ${y + 22}h54M250 ${y + 36}h70M470 ${y + 20}h60M620 ${y + 40}h74M160 ${y + 52}h40`, C.white, 3, { opacity: 0.8 });

/* ---------- furniture and things ---------- */
export const windowArch = (x, base, w, h, { view = '', frame = C.white } = {}) =>
  P(archPath(x, base + 5, w + 12, h + 11), frame) + P(archPath(x, base, w, h), 'url(#pane)') + view + L(`M${x} ${base - h}V${base}M${n(x - w / 2)} ${n(base - h * 0.46)}H${n(x + w / 2)}`, frame, 5) + R(x - w / 2 - 14, base, w + 28, 9, 3, frame);
export const beam = (x, y, w, dx, h) => P(`M${x} ${y}H${x + w}L${x + w + dx} ${y + h}H${x + dx - 30}Z`, 'url(#beam)');
/** Lounge chair facing right (flip for left). Seat top at y −46. */
export const armchair = (x, base, { fill = C.yellow, side = C.honey, flip = false, s = 1 } = {}) =>
  shadow(x, base, 50 * s, 6 * s) +
  move(x, base, L('M-30 -14L-36 0M28 -14L34 0', C.ink, 4.5) + P('M-46 -104C-50 -118 -24 -122 -20 -106L-8 -44H-34Z', side) + R(-38, -50, 76, 36, 14, fill) + R(-30, -66, 60, 17, 8.5, side), { flip, s });
export const chair = (x, base, { fill = C.ink, flip = false, s = 1 } = {}) =>
  shadow(x, base, 30 * s, 4 * s) + move(x, base, L('M-20 -46L-24 0M20 -46L24 0', fill, 4) + L('M-21 -48L-27 -104', fill, 5) + R(-25, -52, 50, 8, 4, fill) + R(-33, -108, 12, 42, 6, fill), { flip, s });
export const sofa = (x, base, w = 190, { fill = C.slate, side = C.ink } = {}) =>
  shadow(x, base, w * 0.54, 6) + L(`M${x - w / 2 + 18} ${base - 14}V${base}M${x + w / 2 - 18} ${base - 14}V${base}`, C.ink, 5) + R(x - w / 2 + 8, base - 96, w - 16, 70, 18, fill) + R(x - w / 2 + 10, base - 52, w - 20, 38, 8, side) + R(x - w / 2 - 6, base - 70, 30, 58, 14, fill) + R(x + w / 2 - 24, base - 70, 30, 58, 14, fill);
export const sideTable = (x, base, h = 52, top = C.white) => shadow(x, base, 22, 4) + L(`M${x} ${base - h}V${base}M${x - 13} ${base}H${x + 13}`, C.ink, 4) + R(x - 25, base - h - 5, 50, 6, 3, top);
export const desk = (x, base, w = 190, h = 74, top = C.white) => shadow(x, base, w / 2, 5) + L(`M${x - w / 2 + 14} ${base - h}V${base}M${x + w / 2 - 14} ${base - h}V${base}`, C.ink, 4.5) + R(x - w / 2, base - h - 7, w, 9, 4, top) + R(x - w / 2, base - h + 2, w, 2, 0, C.ink, { opacity: 0.12 });
export const cup = (x, y, s = 1, fill = C.yellow, steam = true) =>
  move(x, y, (steam ? cls('a-drift', L('M-4 -22q-5 -7 0 -13t0 -12M5 -22q-5 -7 0 -13', C.haze, 2, { opacity: 0.8 })) : '') + L('M9 -13h4a5 5 0 0 1 0 9h-5', fill, 3) + P('M-11 -17H11V-8A10 8 0 0 1 1 0H-1A10 8 0 0 1 -11 -8Z', fill), { s });
export const lamp = (x, base, h = 190, flip = false) =>
  shadow(x, base, 18, 4) + move(x, base, L(`M0 0V${-h + 30}Q0 ${-h} 34 ${-h}Q58 ${-h} 58 ${-h + 16}`, C.ink, 4) + R(-15, -5, 30, 5, 2.5, C.ink) + O(58, -h + 46, 60, 'url(#glow)', { class: 'a-glow' }) + P(`M40 ${-h + 40}A18 22 0 0 1 76 ${-h + 40}Z`, C.yellow), { flip });
export const rug = (x, y, rx, ry = 12, fill = C.yellow, o = 0.5) => E(x, y, rx, ry, fill, { opacity: o });
export const frame = (x, y, w, h, body = '', fill = C.white) => R(x, y, w, h, 5, fill) + R(x + 6, y + 6, w - 12, h - 12, 3, C.deep) + body;
export const clock = (x, y, r = 26, { hour = -60, min = 60, face = C.white } = {}) => {
  const hand = (a, l) => `M${x} ${y}L${n(x + l * Math.cos((a * Math.PI) / 180))} ${n(y + l * Math.sin((a * Math.PI) / 180))}`;
  return O(x, y, r, C.ink) + O(x, y, r - 4, face) + L(hand(hour, r * 0.42) + hand(min, r * 0.62), C.ink, 3) + O(x, y, 2.4, C.yellow);
};
export const shelf = (x, y, w = 110) => R(x, y, w, 6, 3, C.ink) + R(x + 10, y - 30, 9, 30, 2, C.yellow) + R(x + 21, y - 36, 9, 36, 2, C.slate) + R(x + 32, y - 26, 9, 26, 2, C.white) + `<g transform="rotate(14 ${x + 50} ${y})">${R(x + 46, y - 32, 9, 32, 2, C.honey)}</g>`;
export const bubble = (x, y, w, h, fill, tail = 'l', body = '') => {
  const t = tail === 'l' ? `M${x + 18} ${y + h - 4}L${x + 10} ${y + h + 16}L${x + 36} ${y + h - 4}Z` : `M${x + w - 18} ${y + h - 4}L${x + w - 10} ${y + h + 16}L${x + w - 36} ${y + h - 4}Z`;
  return cls('a-bob', R(x, y, w, h, Math.min(18, h / 2), fill) + P(t, fill) + body);
};
export const lines = (x, y, widths, gap = 11, c = C.mist, h = 5) => widths.map((w, i) => R(x, y + i * gap, w, h, h / 2, c)).join('');
export const tick = (x, y, s = 1, c = C.ink, w = 3) => L(`M${n(x - 6 * s)} ${n(y)}l${n(4 * s)} ${n(4.5 * s)} ${n(8.5 * s)}-${n(9.5 * s)}`, c, w);
export const heart = (x, y, s = 1, c = C.yellow) => P(`M${n(x)} ${n(y + 10 * s)}C${n(x - 19 * s)} ${n(y - 2 * s)} ${n(x - 12 * s)} ${n(y - 16 * s)} ${n(x)} ${n(y - 6 * s)}C${n(x + 12 * s)} ${n(y - 16 * s)} ${n(x + 19 * s)} ${n(y - 2 * s)} ${n(x)} ${n(y + 10 * s)}Z`, c);
export const sparkle = (x, y, r = 8, c = C.yellow) => cls('a-glow', P(`M${x} ${y - r}Q${x + r * 0.15} ${y - r * 0.15} ${x + r} ${y}Q${x + r * 0.15} ${y + r * 0.15} ${x} ${y + r}Q${x - r * 0.15} ${y + r * 0.15} ${x - r} ${y}Q${x - r * 0.15} ${y - r * 0.15} ${x} ${y - r}Z`, c));
export const clipboard = (x, y, s = 1, rot = 0, body = '') => move(x, y, R(-34, -44, 68, 88, 7, C.ink) + R(-28, -36, 56, 74, 3, C.white) + R(-13, -50, 26, 12, 4, C.yellow) + (body || [0, 1, 2].map((i) => tick(-17, -20 + i * 20, 0.8, C.honey, 3) + R(-6, -22 + i * 20, 26 - i * 5, 5, 2.5, C.mist)).join('')), { s, rot });
export const house = (x, base, w, { wall = C.white, roof = C.ink, door = C.yellow, lit = false } = {}) => {
  const h = w * 0.62;
  return R(x - w / 2, base - h, w, h, 2, wall) + P(`M${n(x - w / 2 - w * 0.1)} ${n(base - h + 1)}L${n(x)} ${n(base - h - w * 0.46)}L${n(x + w / 2 + w * 0.1)} ${n(base - h + 1)}Z`, roof) + R(x - w * 0.1, base - w * 0.36, w * 0.2, w * 0.36, w * 0.1, door) + R(x - w * 0.38, base - h * 0.74, w * 0.17, w * 0.17, 2, lit ? C.yellow : C.butter) + R(x + w * 0.21, base - h * 0.74, w * 0.17, w * 0.17, 2, lit ? C.yellow : C.butter);
};
/** The Mind Center: a calm two-storey building with the butterfly over the door. */
export const center = (x, base, s = 1, { wall = C.white, trim = C.ink, pane = C.butter, door = C.yellow, wing = C.yellow } = {}) =>
  shadow(x, base, 96 * s, 6 * s) +
  move(x, base, R(-88, -116, 176, 116, 6, wall) + R(-94, -124, 188, 12, 4, trim) + [-70, -40, 22, 52].map((a) => R(a, -98, 20, 26, 10, pane)).join('') + [-70, -40, 22, 52].map((a) => R(a, -50, 20, 28, 3, pane)).join('') + P(archPath(0, 0, 34, 58), door) + L('M0 -56V0', wall, 2) + R(-26, -4, 52, 4, 2, trim), { s }) +
  fly(x, base - 84 * s, 0.44 * s, { rot: 0, fill: wing });

/* ---------- people ---------- */
const limb = (pts, c, w) => L('M' + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join('L'), c, w);
const shade = { [C.yellow]: C.honey, [C.white]: '#E9E4D8', [C.ink]: '#0F1E2F', [C.slate]: '#2C4259', [C.butter]: C.yellow, [C.honey]: '#D99A10', [C.soft]: C.butter, [C.mist]: C.haze, [C.sand]: C.wheat, [C.haze]: C.slate, [C.linen]: C.sand };
const dark = (c) => shade[c] ?? c;
const hairShape = (hair, c, f) => {
  const cap = P(`M${n(-13.5 * f)} 3C${n(-17 * f)} -14 ${n(-5 * f)} -19 ${n(3 * f)} -17C${n(13 * f)} -16 ${n(15 * f)} -8 ${n(12.5 * f)} -5C${n(6 * f)} -9 ${n(-2 * f)} -8 ${n(-5 * f)} -3C${n(-6 * f)} 2 ${n(-9 * f)} 6 ${n(-13.5 * f)} 3Z`, c);
  if (hair === 'bun') return cap + O(-14 * f, -12, 7, c);
  if (hair === 'braid') return cap + L(`M${n(-11 * f)} 2Q${n(-17 * f)} 18 ${n(-12 * f)} 40`, c, 7);
  if (hair === 'long') return P(`M${n(-5 * f)} -8C${n(-22 * f)} -6 ${n(-19 * f)} 20 ${n(-20 * f)} 26Q${n(-10 * f)} 31 ${n(-3 * f)} 24Z`, c) + cap;
  if (hair === 'tail') return cap + P(`M${n(-11 * f)} -9Q${n(-28 * f)} -8 ${n(-21 * f)} 13Q${n(-17 * f)} 4 ${n(-11 * f)} 1Z`, c);
  if (hair === 'bald') return P(`M${n(-13 * f)} 5C${n(-16 * f)} -5 ${n(-12 * f)} -9 ${n(-9 * f)} -10C${n(-8 * f)} -3 ${n(-8 * f)} 4 ${n(-13 * f)} 5Z`, c);
  return cap;
};
/**
 * One figure from joint positions, in its own units (a standing adult is about 168 tall, feet at y 0).
 * wear: tee | kurta | coat (doctor's white coat) | saree | dress
 */
const figure = ({ hip, neck, head, legs, arms, f = 1, hair = 'short', hairColor = C.hair, skin = C.skin, top = C.yellow, bottom = C.ink, wear = 'tee', scarf, headScale = 1, shoes = C.ink, hem, front = '', held = '' }) => {
  const coat = wear === 'coat';
  const cloth = coat ? C.white : top;
  const arm = (pts, c) => limb(pts, c, 11.5) + O(pts.at(-1)[0], pts.at(-1)[1], 5.4, skin);
  const leg = (pts, c) => limb(pts, c, 14) + (shoes ? P(`M${n(pts.at(-1)[0] - 6 * f)} ${n(pts.at(-1)[1] + 8)}q0 -9 ${n(6 * f)} -9q${n(12 * f)} 1 ${n(14 * f)} 9z`, shoes) : O(pts.at(-1)[0] + 3 * f, pts.at(-1)[1] + 2, 6, skin));
  const [hx, hy] = hip, [nx, ny] = neck;
  const torso = `M${n(nx - 13)} ${n(ny + 9)}Q${n(nx)} ${n(ny + 3)} ${n(nx + 13)} ${n(ny + 9)}L${n(hx + 11)} ${n(hy)}H${n(hx - 11)}Z`;
  const skirt = hem ?? ((wear === 'kurta' || coat || wear === 'dress') ? `M${n(hx - 16)} ${n(hy - 14)}H${n(hx + 16)}L${n(hx + 21)} ${n(hy + (wear === 'dress' ? 46 : 32))}H${n(hx - 21)}Z` : wear === 'saree' ? `M${n(hx - 16)} ${n(hy - 14)}H${n(hx + 16)}L${n(hx + 22)} -6H${n(hx - 22)}Z` : '');
  return (
    (wear === 'saree' ? P(`M${n(nx - 15 * f)} ${n(ny + 6)}L${n(nx - 3 * f)} ${n(ny + 8)}L${n(hx - 12 * f)} ${n(hy + 20)}L${n(hx - 25 * f)} ${n(hy + 22)}Z`, dark(scarf ?? C.ink)) : '') +
    arm(arms[0], dark(cloth)) +
    leg(legs[0], dark(bottom)) +
    leg(legs[1], bottom) +
    (skirt ? P(skirt, cloth, { stroke: cloth, 'stroke-width': 6, 'stroke-linejoin': 'round' }) : '') +
    P(torso, cloth, { stroke: cloth, 'stroke-width': 10, 'stroke-linejoin': 'round' }) +
    (coat ? P(`M${n(nx - 5)} ${n(ny + 5)}L${n(nx + 1.5 * f)} ${n(ny + 30)}L${n(nx + 8)} ${n(ny + 5)}Z`, top) + L(`M${n(nx + 1.5 * f)} ${n(ny + 30)}L${n(hx)} ${n(hy + 30)}`, C.stone, 2) : '') +
    (wear === 'saree' ? P(`M${n(nx - 15 * f)} ${n(ny + 6)}Q${n(nx - 5 * f)} ${n(ny + 1)} ${n(nx + 2 * f)} ${n(ny + 5)}L${n(hx + 16 * f)} ${n(hy - 14)}V${n(hy + 4)}Z`, scarf ?? C.ink) : scarf ? P(`M${n(nx - 11)} ${n(ny + 5)}Q${n(nx)} ${n(ny + 17)} ${n(nx + 11)} ${n(ny + 5)}L${n(nx + 8 * f)} ${n(ny + 48)}L${n(nx - 1 * f)} ${n(ny + 46)}L${n(nx + 1 * f)} ${n(ny + 17)}Z`, scarf) : '') +
    R(nx - 4.5, ny - 9, 9, 15, 4, dark(skin) === skin ? C.skin2 : dark(skin)) +
    move(head[0], head[1], O(0, 0, 13.5, skin) + hairShape(hair, hairColor, f), { s: headScale }) +
    front + held +
    limb(arms[1], dark(cloth), 14.5).replace('/>', ' opacity=".55"/>') + arm(arms[1], cloth) +
    (coat ? L(`M${n(nx - 7)} ${n(ny + 6)}Q${n(nx - 6)} ${n(ny + 26)} ${n(nx + 3)} ${n(ny + 26)}M${n(nx + 8)} ${n(ny + 6)}Q${n(nx + 11)} ${n(ny + 16)} ${n(nx + 8)} ${n(ny + 24)}`, C.ink, 2) : '')
  );
};
/** Standing at (x, base). `back` / `front` are arm points after the shoulder, in figure units (shoulder about y −126). */
export const stand = ({ x, base = FLOOR + 14, s = 1, f = 1, stride = 0, lean = 0, back, front, ...o }) => {
  const hip = [0, -76], neck = [(1 + lean) * f, -134], sh = [(1 + lean) * f, -124];
  const down = (k) => [[(10 * k + 3) * f, -98], [(11 * k + 5) * f, -74]];
  return (
    shadow(x, base, 26 * s, 4.5 * s) +
    move(x, base, figure({
      ...o, f, hip, neck, head: [(4 + lean * 1.3) * f, -150],
      legs: [[[-3, -70], [(-5 - stride * 0.7) * f, -38], [(-6 - stride * 1.6) * f, -9]], [[3, -70], [(6 + stride) * f, -39], [(6 + stride * 1.5) * f, -9]]],
      arms: [[sh.map((v, i) => v - (i ? 0 : 9 * f)), ...(back ?? down(-1)).map(([a, b]) => [a * (back ? f : 1), b])], [sh.map((v, i) => v + (i ? 0 : 7 * f)), ...(front ?? down(1)).map(([a, b]) => [a * (front ? f : 1), b])]],
      front: o.over ?? '', held: o.held ?? '',
    }), { s })
  );
};
/** Sitting: (x, seat) is where the hips rest, `drop` the distance from the seat to the floor. Shoulder about y −70. */
export const sit = ({ x, seat, drop = 52, s = 1, f = 1, lean = 0, back, front, ...o }) => {
  const hip = [0, -8], neck = [(3 + lean) * f, -70], sh = [(3 + lean) * f, -59];
  const w = o.wear;
  const hem = w === 'kurta' || w === 'dress' || w === 'saree' || w === 'coat' ? `M${-13 * f} -20H${12 * f}L${46 * f} -17V${w === 'saree' ? drop - 8 : 6}${w === 'saree' ? `H${30 * f}L${24 * f} 4` : ''}H${-14 * f}Z` : undefined;
  return move(x, seat, figure({
    ...o, f, hip, neck, head: [(7 + lean * 1.4) * f, -87], hem: hem ?? ' ',
    legs: [[[0, -7], [39 * f, -8], [37 * f, drop - 9]], [[2, -6], [46 * f, -6], [48 * f, drop - 9]]],
    arms: [[sh.map((v, i) => v - (i ? 0 : 6 * f)), ...(back ?? [[14, -34], [34, -24]]).map(([a, b]) => [a * f, b])], [sh.map((v, i) => v + (i ? 0 : 4 * f)), ...(front ?? [[16, -32], [38, -22]]).map(([a, b]) => [a * f, b])]],
    front: o.over ?? '', held: o.held ?? '',
  }), { s });
};
/** Sitting cross-legged on the ground at (x, base). */
export const lotus = ({ x, base = FLOOR + 14, s = 1, f = 1, back, front, ...o }) =>
  shadow(x, base + 1, 46 * s, 5 * s) +
  move(x, base, figure({
    ...o, f, hip: [0, -14], neck: [1 * f, -72], head: [3 * f, -88], shoes: null, hem: ' ',
    legs: [[[-4, -11], [-38, -8], [4, -5]], [[4, -11], [40, -8], [-6, -4]]],
    arms: [[[-10, -61], ...(back ?? [[-24, -38], [-32, -16]]).map(([a, b]) => [a * (back ? f : 1), b])], [[11, -61], ...(front ?? [[25, -38], [34, -16]]).map(([a, b]) => [a * (front ? f : 1), b])]],
    front: o.over ?? '', held: o.held ?? '',
  }), { s });
/** A child: same figure, smaller body and a larger head. */
export const child = (o) => stand({ s: 0.62, headScale: 1.32, ...o });

/** Leaning back in a treatment chair: (x, seat) is the hips, feet to the right for f 1. */
export const recline = ({ x, seat, f = 1, s = 1, ...o }) =>
  move(x, seat, figure({ top: C.white, bottom: C.slate, ...o, f, hem: ' ', hip: [0, -10], neck: [-40 * f, -50], head: [-50 * f, -66], legs: [[[0, -10], [38 * f, -16], [76 * f, -2]], [[2, -9], [42 * f, -14], [82 * f, 0]]], arms: [[[-38 * f, -42], [-18 * f, -22], [6 * f, -20]], [[-34 * f, -42], [-14 * f, -20], [12 * f, -18]]], front: o.over ?? '', held: o.held ?? '' }), { s });
/** Treatment chair for `recline` with the same (x, seat) and f. */
export const recliner = (x, seat, { f = 1, drop = 52, fill = C.yellow, side = C.honey } = {}) =>
  shadow(x, seat + drop, 78, 6) + move(x, seat, L(`M-6 4V${drop - 4}M-40 ${drop}H34`, C.ink, 6) + L('M-70 -62L-16 2H40L88 18', side, 22) + L('M-70 -66L-16 -4H40L88 11', fill, 13), { flip: f < 0 });
export const bed = (x, base, { w = 250, blanket = C.slate, hair = C.hair, skin = C.skin, sleeper = true, head = C.ink, sheet = C.white } = {}) => {
  const l = x - w / 2;
  return shadow(x, base, w * 0.52, 6) + R(l - 8, base - 104, 14, 104, 6, head) + R(x + w / 2 - 6, base - 62, 12, 62, 5, head) + R(l, base - 40, w, 18, 4, head) + R(l + 4, base - 62, w - 8, 26, 9, sheet) + R(l + 10, base - 82, 62, 25, 12, C.soft) +
    (sleeper ? G(O(l + 50, base - 88, 13.5, skin) + P(`M${l + 38} ${base - 83}C${l + 33} ${base - 99} ${l + 43} ${base - 105} ${l + 52} ${base - 104}C${l + 62} ${base - 103} ${l + 63} ${base - 94} ${l + 61} ${base - 93}C${l + 54} ${base - 97} ${l + 46} ${base - 94} ${l + 38} ${base - 83}Z`, hair)) : '') +
    P(`M${l + 70} ${base - 46}V${base - 72}Q${l + 78} ${base - 92} ${l + 108} ${base - 90}Q${l + 150} ${base - 84} ${l + 176} ${base - 80}Q${x + w / 2 - 16} ${base - 82} ${x + w / 2 - 7} ${base - 66}V${base - 30}H${l + 78}Q${l + 70} ${base - 32} ${l + 70} ${base - 46}Z`, blanket) + L(`M${l + 74} ${base - 66}Q${l + 84} ${base - 82} ${l + 108} ${base - 80}`, C.white, 3, { opacity: 0.35 });
};
export const monitor = (x, base, h = 150) => shadow(x, base, 18, 4) + L(`M${x} ${base - h + 20}V${base}M${x - 15} ${base}H${x + 15}`, C.ink, 4) + R(x - 32, base - h - 24, 64, 46, 7, C.ink) + R(x - 27, base - h - 19, 54, 36, 4, C.raised) + draw(`M${x - 22} ${base - h}h10l4 -8 6 17 5 -12 3 3h14`, C.yellow, 2.5);
export const drip = (x, base, h = 170) => shadow(x, base, 16, 4) + L(`M${x} ${base - h}V${base}M${x - 14} ${base}H${x + 14}M${x - 14} ${base - h}H${x + 14}`, C.ink, 3.5) + R(x + 5, base - h + 2, 18, 30, 6, C.white) + R(x + 5, base - h + 16, 18, 16, 6, C.butter);
export const board = (x, y, w, h, body = '') => R(x, y, w, h, 9, C.ink) + R(x + 5, y + 5, w - 10, h - 10, 5, C.white) + body;
/** A bedroom or quiet room at night. */
export const nightRoom = (body) => svg(R(0, 0, 800, 400, 0, 'url(#night)') + P(archPath(400, FLOOR, 430, 296), C.raised) + R(0, FLOOR, 800, 64, 0, '#0F1E2F') + body);
/** What a window shows. */
export const view = {
  sun: (x, b, w, h) => O(x + w * 0.2, b - h * 0.36, w * 0.15, C.yellow) + P(`M${n(x - w / 2)} ${n(b - h * 0.2)}Q${n(x - w * 0.15)} ${n(b - h * 0.4)} ${n(x + w * 0.12)} ${n(b - h * 0.2)}T${n(x + w / 2)} ${n(b - h * 0.26)}V${b}H${n(x - w / 2)}Z`, C.wheat),
  night: (x, b, w, h) => P(archPath(x, b, w, h), C.ink) + crescent(x + w * 0.16, b - h * 0.68, w * 0.15) + O(x - w * 0.26, b - h * 0.5, 1.8, C.butter) + O(x - w * 0.12, b - h * 0.78, 1.5, C.butter) + O(x + w * 0.34, b - h * 0.36, 1.6, C.butter) + P(`M${n(x - w / 2)} ${n(b - h * 0.16)}Q${n(x - w * 0.1)} ${n(b - h * 0.3)} ${n(x + w / 2)} ${n(b - h * 0.14)}V${b}H${n(x - w / 2)}Z`, C.raised),
  clearing: (x, b, w, h) => O(x + w * 0.16, b - h * 0.56, w * 0.17, C.yellow) + move(x - w * 0.12, b - h * 0.52, P('M-46 12H42A15 15 0 0 0 44 -18 24 24 0 0 0 0 -28 19 19 0 0 0 -32 -18 15 15 0 0 0 -46 12Z', C.mist), { s: w / 190 }) + P(`M${n(x - w / 2)} ${n(b - h * 0.18)}Q${n(x)} ${n(b - h * 0.34)} ${n(x + w / 2)} ${n(b - h * 0.16)}V${b}H${n(x - w / 2)}Z`, C.wheat),
};
/** An arched window with a view: sun | night | clearing. */
export const win = (x, base, w, h, v = 'sun', frameFill) => windowArch(x, base, w, h, { view: view[v] ? view[v](x, base, w, h) : '', ...(frameFill ? { frame: frameFill } : {}) });
export const bob = (body) => cls('a-bob', body);
export const glow = (body) => cls('a-glow', body);
/** A watering can in a standing figure's hand (figure units, f 1). */
export const can = (x = 60, y = -96) => move(x, y, L('M-14 -8a12 12 0 0 1 22 0', C.ink, 3.5) + R(-14, -8, 26, 22, 5, C.ink) + L('M12 8L30 -8', C.ink, 4) + dotted('M33 -4q9 8 11 22', C.haze, 3, 7));
export const jug = (x, y) => L(`M${x + 14} ${y - 36}h8a8 8 0 0 1 0 22h-7`, C.haze, 3.5) + P(`M${x - 14} ${y - 46}H${x + 15}L${x + 12} ${y - 34}Q${x + 22} ${y} ${x + 10} ${y}H${x - 10}Q${x - 22} ${y} ${x - 12} ${y - 34}Z`, C.white) + P(`M${x - 15} ${y - 22}H${x + 16}Q${x + 18} ${y} ${x + 10} ${y}H${x - 10}Q${x - 18} ${y} ${x - 15} ${y - 22}Z`, C.butter) + O(x, y - 12, 5, C.yellow);
/** A notes pad or tablet held by a seated figure facing `f`. */
export const notes = (f = 1, y = -30) => move(34 * f, y, clipboard(0, 0, 0.42, 8 * f));
export const tangle = (x, y, c = C.ink, w = 3) => draw(`M${x} ${y}c-6 -22 22 -26 20 -6s-18 16 -8 -2 26 -14 22 4 -18 10 -6 -4 24 -8 36 2`, c, w);
export const calm = (x, y, c = C.ink, w = 3.5) => draw(`M${x} ${y}q10 -13 21 0t21 0 14 -1`, c, w);
export const bench = (x, base, w = 190, fill = C.ink) => shadow(x, base, w * 0.52, 5) + L(`M${x - w / 2 + 18} ${base}V${base - 46}M${x + w / 2 - 18} ${base}V${base - 46}`, fill, 5) + R(x - w / 2 + 4, base - 88, w - 8, 9, 4, fill) + R(x - w / 2 + 4, base - 72, w - 8, 7, 3, fill) + L(`M${x - w / 2 + 18} ${base - 46}V${base - 88}M${x + w / 2 - 18} ${base - 46}V${base - 88}`, fill, 4) + R(x - w / 2, base - 50, w, 9, 4, fill);
/** A question mark, drawn (no text in drawings). */
export const question = (x, y, s = 1, c = C.ink) => move(x, y, L('M-9 -8C-9 -20 9 -20 9 -8 9 0 0 0 0 9', c, 4.5) + O(0, 18, 3, c), { s });
export const signpost = (x, base, s = 1) => shadow(x, base, 22 * s, 4 * s) + move(x, base, R(-4, -150, 8, 150, 3, C.ink) + P('M-6 -142H50L64 -129 50 -116H-6Z', C.yellow) + P('M6 -108H-48L-62 -95 -48 -82H6Z', C.white) + P('M-6 -74H42L56 -61 42 -48H-6Z', C.slate), { s });
