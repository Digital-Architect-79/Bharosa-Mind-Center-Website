/**
 * Artworks made for one place each, not on the 800 × 400 card grid:
 *   recovery    home, rehabilitation band (dark): the walk up at dawn
 *   first-step  home, closing panel (yellow, no background of its own)
 *   panorama    home, under "What brings you here today?": many paths, one door (1440 × 300)
 *   skyline     above the footer on every page: Hyderabad in Blue Berry, standing on the footer (1440 × 190)
 *   doctors-day, doctors-dusk, doctors-night   /doctors/: what stands behind and between the two buildings. The
 *               buildings themselves are the page (components/doctors/house.css), so the middle stays plain
 */
import {
  C, E, G, L, O, P, R, archPath, bird, center, child, cloud, dotted, fly, glow, grass, house, move, plant, poplar,
  shadow, stand, stars, svg, tree,
} from './kit.mjs';

const tower = (x, base, w, h, fill, lit = C.yellow, o = 0.75, seed = 1) => R(x, base - h, w, h, 2, fill) + [...Array(Math.floor(h / 22))].map((_, r) => [...Array(Math.floor(w / 13))].map((_, c) => ((r * 5 + c * 3 + seed) % 4 === 0 ? R(x + 5 + c * 13, base - h + 10 + r * 22, 5, 8, 1, lit, { opacity: o }) : '')).join('')).join('');

const charminar = (x, base, s, fill, lit) => {
  const minaret = (mx) => R(mx - 5, -118, 10, 118, 1, fill) + [0, 1, 2].map((i) => R(mx - 8, -60 - i * 24, 16, 4, 1.5, fill)).join('') + R(mx - 4, -134, 8, 18, 1, fill) + P(`M${mx - 7} -134C${mx - 8} -146 ${mx - 2} -148 ${mx} -158 ${mx + 2} -148 ${mx + 8} -146 ${mx + 7} -134Z`, fill);
  return move(x, base, R(-42, -84, 84, 84, 1, fill) + R(-46, -62, 92, 5, 1, fill) + R(-46, -86, 92, 6, 1, fill) + P(archPath(0, 0, 38, 50), lit) + [-28, -14, 0, 14, 28].map((a) => P(archPath(a, -66, 8, 13), lit)).join('') + minaret(-42) + minaret(42), { s });
};
const cableBridge = (x, base, w, fill) => {
  const pylon = (px) => {
    const cables = [...Array(7)].map((_, i) => `M${px} ${base - 112 + i * 6}L${px - 24 - i * 17} ${base - 22}M${px} ${base - 112 + i * 6}L${px + 24 + i * 17} ${base - 22}`).join('');
    return P(`M${px - 4} ${base}L${px - 2} ${base - 122}H${px + 2}L${px + 4} ${base}Z`, fill) + L(cables, fill, 1.4, { opacity: 0.8 });
  };
  return R(x, base - 24, w, 7, 2, fill) + pylon(x + w * 0.3) + pylon(x + w * 0.72) + [...Array(Math.floor(w / 40))].map((_, i) => R(x + 14 + i * 40, base - 20, 4, 20, 0, fill)).join('');
};
const golconda = (x, base, s, fill) => move(x, base, P('M-150 0C-120 -30 -96 -42 -70 -58H-60V-70H-52V-62H-44V-70H-36V-62H-24V-84H-16V-76H-8V-84H0V-76H8V-84H16V-76H24V-62H36V-70H44V-62H56C90 -44 116 -24 150 0Z', fill), { s });

export const wide = {
  recovery: () => svg(
    R(0, 0, 800, 400, 0, 'url(#night)') + glow(O(560, 250, 250, 'url(#glow)')) + stars([[70, 50, 2], [150, 110, 1.6], [240, 60, 2.2], [330, 120, 1.5], [420, 50, 1.8], [720, 70, 1.6]]) + `<g class="a-rise">${O(560, 236, 60, C.yellow)}</g>` +
    P('M0 320C140 250 280 270 420 250S680 200 800 232V400H0Z', C.slate) + P('M0 372C160 340 300 350 420 312S620 244 800 268V400H0Z', C.raised) + P('M200 400C330 376 420 350 520 306S700 256 800 250V400Z', C.ink) +
    [[300, 386, 30, 7], [362, 370, 27, 6.5], [420, 350, 24, 6], [474, 327, 21, 5.5], [524, 303, 18, 5], [570, 284, 15, 4]].map(([x, y, a, b]) => E(x, y, a, b, C.butter)).join('') + poplar(130, 352, 84, C.ink) + poplar(172, 348, 60, C.ink) + poplar(716, 262, 60, C.ink) +
    stand({ x: 424, base: 354, stride: 9, hair: 'short', wear: 'kurta', top: C.white, bottom: C.haze, shoes: C.slate, back: [[-14, -102], [-26, -90]], front: [[22, -104], [38, -92]] }) + stand({ x: 372, base: 372, stride: 9, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.slate, front: [[22, -104], [34, -92]] }) + fly(486, 150, 0.95)),

  'first-step': () => svg(
    P('M0 400C90 362 260 346 420 350S700 360 800 344V400Z', C.honey, { opacity: 0.55 }) + O(560, 230, 150, C.butter, { opacity: 0.6, class: 'a-glow' }) + move(560, 360, P(archPath(0, 0, 150, 252), C.ink) + P(archPath(0, 0, 128, 240), C.linen) + O(20, -92, 30, C.yellow) + P('M-64 -50Q-24 -84 10 -54T64 -58V0H-64Z', C.butter) + P('M-64 0V-176A64 64 0 0 1 -58 -202L-108 -186V16Z', C.white) + O(-96, -82, 4, C.ink)) +
    P('M496 362H624L700 400H420Z', C.linen, { opacity: 0.75 }) + stand({ x: 362, base: 366, stride: 10, hair: 'braid', wear: 'kurta', top: C.white, scarf: C.ink, bottom: C.slate, front: [[22, -104], [38, -92]] }) + plant(690, 368, 1.35, { kind: 'tall', pot: C.white }) + dotted('M250 190C300 110 380 200 430 110', C.ink, 3.5, 12) + fly(444, 92, 1.15, { fill: C.white }) + grass(290, 366, C.ink) + grass(180, 372, C.ink)),

  panorama: () => svg(
    glow(O(1010, 110, 170, 'url(#glow)')) + O(1010, 110, 46, C.yellow) + cloud(220, 70, 0.95) + cloud(420, 44, 0.65) + cloud(1230, 64, 0.9) + bird(560, 60) + bird(596, 78, 0.8) +
    P('M0 190C160 130 340 140 520 178S860 200 1040 160 1300 130 1440 160V300H0Z', C.sand) + P('M0 232C200 186 420 200 620 222S1000 226 1180 204 1360 196 1440 206V300H0Z', C.wheat) + P('M0 262C240 232 480 244 720 248S1200 250 1440 240V300H0Z', C.butter) +
    L('M0 286C220 268 480 270 660 262M1440 284C1220 268 980 270 780 262', C.white, 9, { opacity: 0.95 }) + P('M690 258H750L790 300H650Z', C.white, { opacity: 0.95 }) + house(180, 236, 60) + house(252, 232, 48, { roof: C.slate }) + house(1190, 232, 54, { roof: C.slate }) + house(1262, 236, 64) + poplar(310, 230, 56) + poplar(1130, 226, 52) + tree(96, 252, 0.82) + tree(1350, 250, 0.9) + tree(570, 252, 0.8) + tree(880, 250, 0.74) + center(720, 258, 1.02) +
    stand({ x: 250, base: 284, s: 0.5, stride: 10, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate }) + stand({ x: 392, base: 282, s: 0.5, stride: 9, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.ink }) + child({ x: 418, base: 282, s: 0.32, stride: 9, hair: 'tail', top: C.white, bottom: C.ink, wear: 'dress' }) + stand({ x: 534, base: 278, s: 0.5, stride: 9, hair: 'tail', top: C.white, bottom: C.ink }) +
    stand({ x: 924, base: 278, s: 0.5, f: -1, stride: 9, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.white, bottom: C.slate }) + stand({ x: 954, base: 279, s: 0.5, f: -1, stride: 9, hair: 'braid', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate }) + stand({ x: 1084, base: 282, s: 0.5, f: -1, stride: 10, hair: 'short', top: C.yellow, bottom: C.ink, skin: C.skin2 }) + stand({ x: 808, base: 272, s: 0.5, f: -1, wear: 'coat', top: C.yellow, hair: 'bun', front: [[24, -120], [38, -144]] }) + fly(640, 96, 0.8), { w: 1440, h: 300, scale: 1 }),

  skyline: () => svg(
    glow(O(1030, 130, 190, 'url(#glow)')) + O(1030, 126, 34, C.yellow) + cloud(300, 50, 0.7, C.white, 0.9) + cloud(1230, 44, 0.8, C.white, 0.9) + bird(600, 46) + bird(632, 60, 0.8) +
    G([[20, 60, 70], [92, 44, 96], [150, 56, 58], [380, 50, 92], [436, 40, 120], [484, 60, 74], [640, 48, 88], [900, 44, 80], [1180, 52, 90], [1240, 44, 118], [1300, 64, 72], [1376, 50, 96]].map(([x, w, h]) => R(x, 190 - h, w, h, 2, C.wheat)).join(''), { opacity: 0.7 }) + golconda(250, 190, 0.95, C.wheat) +
    tower(0, 190, 46, 62, C.ink, C.yellow, 0.8, 2) + tower(52, 190, 34, 92, C.ink, C.yellow, 0.8, 1) + P('M92 190V96Q116 84 140 96V190Z', C.ink) + [0, 1, 2, 3].map((i) => R(98, 106 + i * 18, 36, 4, 1, C.slate)).join('') + tower(310, 190, 44, 74, C.ink, C.yellow, 0.8, 3) + tower(360, 190, 30, 104, C.ink, C.yellow, 0.8, 0) + tower(396, 190, 52, 56, C.ink, C.yellow, 0.8, 1) +
    charminar(540, 190, 0.94, C.ink, C.butter) + [174, 196, 218, 462, 620, 642, 872, 1100, 1122, 1420].map((x, i) => O(x, 176 - (i % 3) * 4, 13 + (i % 2) * 4, C.ink)).join('') + center(752, 190, 0.8, { wall: C.ink, trim: C.ink, pane: C.butter, door: C.yellow }) + cableBridge(880, 190, 330, C.ink) + tower(1218, 190, 38, 98, C.ink, C.yellow, 0.8, 2) + tower(1262, 190, 50, 70, C.ink, C.yellow, 0.8, 0) + tower(1318, 190, 32, 116, C.ink, C.yellow, 0.8, 3) + tower(1356, 190, 48, 64, C.ink, C.yellow, 0.8, 1) + fly(690, 60, 0.75) + R(0, 187, 1440, 3, 0, C.ink), { w: 1440, h: 190, scale: 1 }),

  'doctors-day': () => svg(
    P('M0 128C120 74 260 70 400 108S760 168 980 118 1290 46 1440 92V340H0Z', C.sand) + P('M0 214C150 166 330 178 520 206S930 226 1120 188 1330 150 1440 176V340H0Z', C.wheat, { opacity: 0.8 }) +
    house(214, 262, 74, { roof: C.slate }) + house(1212, 256, 78) + poplar(150, 276, 92) + poplar(272, 270, 66) + poplar(1146, 268, 70) + poplar(1290, 268, 96) + P('M0 290C180 258 420 270 720 282S1250 276 1440 260V340H0Z', C.butter) +
    tree(58, 318, 1.5) + poplar(112, 306, 74) + poplar(1334, 302, 70) + tree(1392, 316, 1.42) + [[24, 330], [96, 334], [176, 326], [1352, 330], [1424, 328], [1262, 324]].map(([x, y]) => grass(x, y)).join(''), { w: 1440, h: 340, scale: 1 }),

  'doctors-dusk': () => svg(
    P('M0 96C170 40 380 34 610 78S1130 118 1440 26V200H0Z', C.butter) + [[930, 100, 40], [956, 102, 30], [330, 60, 34]].map(([x, y, h]) => poplar(x, y, h, C.honey)).join('') + P('M0 132C220 82 470 90 760 118S1220 112 1440 74V200H0Z', C.haze) +
    [[176, 104, 58], [206, 102, 42], [1180, 108, 62], [1214, 106, 44], [1240, 106, 54]].map(([x, y, h]) => poplar(x, y, h, C.slate)).join('') + P('M0 158C260 118 540 130 820 146S1260 146 1440 112V200H0Z', C.slate) +
    [[62, 152, 66], [98, 148, 46], [640, 142, 56], [668, 143, 40], [1372, 130, 70], [1404, 126, 48]].map(([x, y, h]) => poplar(x, y, h, C.ink)).join('') + P('M0 184C300 156 620 164 900 172S1290 172 1440 152V200H0Z', C.ink), { w: 1440, h: 200, scale: 1 }),

  'doctors-night': () => svg(
    P('M0 130C140 74 300 78 470 112S800 160 1010 118 1300 44 1440 82V320H0Z', C.slate, { opacity: 0.45 }) + P('M0 206C160 160 360 172 560 196S980 212 1180 180 1360 148 1440 164V320H0Z', C.slate, { opacity: 0.6 }) +
    poplar(72, 252, 104, C.raised) + poplar(114, 250, 72, C.raised) + poplar(196, 246, 86, C.raised) + poplar(1222, 240, 92, C.raised) + poplar(1268, 238, 66, C.raised) + P('M0 268C200 240 460 250 740 258S1260 254 1440 238V320H0Z', C.ink) +
    move(1378, 300, shadow(0, 0, 56, 5, 0.4) + P('M-56 -58H22C34 -58 42 -48 50 -34L58 -28V-8H-56Z', C.white) + P('M14 -50H24C32 -50 37 -42 41 -33H14Z', C.slate) + R(-56, -26, 114, 7, 0, C.yellow) + R(-30, -66, 18, 8, 3, C.yellow) + O(-32, -6, 11, C.haze) + O(34, -6, 11, C.haze) + O(-32, -6, 5, C.ink) + O(34, -6, 5, C.ink), { s: 0.92 }), { w: 1440, h: 320, scale: 1 }),
};
