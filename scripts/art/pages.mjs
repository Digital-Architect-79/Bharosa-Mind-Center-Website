/** Scenes for pages and sections that are not one service: steps, home care, about, contact, news, policies, articles. */
import {
  C, FLOOR, E, L, O, P, R, archPath, armchair, beam, bed, bench, bird, board, bob, bubble, center, chair, child,
  clipboard, clock, cloud, country, cup, desk, dotted, draw, fly, frame, glow, grass, heart, house, lamp, lines, move,
  lotus, nightRoom, plant, poplar, question, room, rug, shadow, shelf, sideTable, signpost, sit, sofa, sparkle, stand, svg,
  tick, tree, win,
} from './kit.mjs';

const B = FLOOR + 16;
const H = 356;
/** The 90-day program page (W-17): the road from the Mind Center to home, with a flag for each phase. */
const road = 'M140 362C250 388 330 334 430 346S600 374 700 348';
const flag = (x, y, k, c) => L(`M${x} ${y}V${y - 44 - k * 9}`, C.ink, 3) + P(`M${x + 1} ${y - 44 - k * 9}L${x + 32} ${y - 35 - k * 9} ${x + 1} ${y - 26 - k * 9}Z`, c) + O(x, y, 4, C.ink);
/** Reception counter with the butterfly on the front. */
const counter = (x, w = 190, h = 92) => shadow(x, B + 4, w / 2 + 6, 6) + R(x - w / 2, B + 4 - h, w, h, 8, C.ink) + R(x - w / 2 - 8, B - h - 4, w + 16, 11, 5, C.white) + fly(x, B - h / 2 + 8, 0.8, { rot: 0 });
const sheet = (x, y, w, h, rot, body = '') => move(x, y, R(-w / 2, -h / 2, w, h, 6, C.white) + body, { rot });
/** The doorway people walk through: an open arched door with light behind it. */
const doorway = (x, base, s = 1) => move(x, base, P(archPath(0, 0, 132, 214), C.ink) + P(archPath(0, 0, 112, 202), 'url(#pane)') + O(18, -74, 24, C.yellow) + P('M-56 -44Q-20 -72 10 -46T56 -50V0H-56Z', C.wheat) + P('M-56 0V-146A56 56 0 0 1 -50 -172L-92 -158V14Z', C.yellow) + O(-82, -70, 3.5, C.ink), { s });

export const pages = {
  /* ---------- services, first visit ---------- */
  'services-hub': () => country(
    tree(176, 340, 1.15) + poplar(640, 334, 70) + poplar(672, 338, 54) + P('M360 344H440L520 400H280Z', C.white, { opacity: 0.75 }) + center(400, 346, 1.35) +
    stand({ x: 288, base: 372, s: 0.66, stride: 8, hair: 'bun', wear: 'saree', top: C.ink, scarf: C.yellow }) + stand({ x: 322, base: 374, s: 0.66, stride: 8, hair: 'short', top: C.white, bottom: C.slate, wear: 'kurta' }) + stand({ x: 490, base: 372, s: 0.66, f: -1, wear: 'coat', top: C.yellow, front: [[24, -104], [44, -108]] }) +
    cloud(190, 86, 0.85) + fly(298, 120, 0.8), { sun: [610, 116, 42] }),

  'step-call': () => room(
    lamp(150, B, 204) + rug(400, 360, 190) + armchair(312, B) + sideTable(424, B) + cup(424, 295, 0.8, C.white) + plant(650, 352, 1.15, { kind: 'round' }) +
    board(440, 84, 150, 132, R(445, 89, 140, 26, 4, C.yellow) + [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => R(457 + c * 25, 126 + r * 27, 15, 15, 4, r === 1 && c === 3 ? C.yellow : C.deep)).join('')).join('') + tick(539.5, 161, 0.85)) +
    sit({ x: 310, seat: 304, drop: 48, hair: 'long', wear: 'kurta', top: C.ink, bottom: C.slate, front: [[24, -54], [17, -80]], held: R(12, -94, 8, 20, 3, C.white) }) + bubble(340, 130, 66, 40, C.white, 'l', [356, 373, 390].map((x) => O(x, 150, 4, C.ink)).join(''))),

  'step-card': () => room(
    frame(420, 96, 66, 60, heart(453, 127, 1, C.yellow)) + shelf(520, 160, 100) + stand({ x: 470, f: -1, hair: 'bun', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, front: [[20, -108], [40, -104]] }) + counter(470, 210) +
    R(384, 244, 34, 10, 3, C.slate) + glow(L('M372 232q-7 -10 0 -20M360 238q-13 -16 0 -32', C.honey, 3)) + stand({ x: 300, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate, skin: C.skin2, front: [[26, -108], [54, -112]], held: move(64, -114, R(-15, -10, 30, 20, 4, C.yellow) + R(-10, 2, 12, 3, 1.5, C.ink), { rot: -10 }) }) + plant(170, 352, 1.2, { kind: 'tall' })),

  'step-plan': () => room(
    win(400, 192, 120, 132) + beam(340, 202, 120, 20, 134) + stand({ x: 268, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, front: [[26, -104], [52, -106]] }) + stand({ x: 532, f: -1, wear: 'coat', top: C.slate, hair: 'short', front: [[26, -104], [56, -108]] }) +
    sheet(400, 248, 96, 118, 0, R(-34, -46, 68, 11, 4, C.yellow) + [0, 1, 2].map((i) => tick(-28, -18 + i * 22, 0.85, C.honey, 3.5) + R(-14, -20 + i * 22, 44 - i * 8, 5, 2.5, C.mist)).join('') + L('M6 46q8 -10 14 0t14 -2', C.ink, 2.5)) + plant(158, 352, 1.2, { kind: 'round' }) + plant(648, 352, 1.15, { kind: 'tall', pot: C.yellow }) + fly(470, 148, 0.65)),

  admission: () => room(
    win(512, 196, 108, 130) + bed(540, B, { w: 230, blanket: C.yellow, sleeper: false }) + plant(690, 352, 1, { kind: 'round' }) + stand({ x: 366, f: -1, wear: 'coat', top: C.yellow, hair: 'bun', front: [[24, -104], [44, -98]] }) +
    stand({ x: 246, stride: 5, hair: 'short', wear: 'kurta', top: C.slate, bottom: C.ink, skin: C.skin2, back: [[-12, -100], [-14, -78]], over: R(-34, -70, 40, 34, 6, C.honey) + L('M-24 -70v-7h20v7', C.ink, 3) + R(-34, -56, 40, 4, 0, C.ink, { opacity: 0.2 }) }) + stand({ x: 186, stride: 5, hair: 'braid', wear: 'kurta', top: C.white, scarf: C.yellow, bottom: C.slate }) + fly(324, 108, 0.65), { arch: 430 }),

  'first-visit-bag': () => room(
    win(260, 196, 112, 130) + beam(206, 206, 112, 60, 80) + desk(400, B, 400, 80) + move(310, 264, P('M-50 -84H-14L-4 -72H50V0H-50Z', C.honey) + R(-40, -94, 76, 60, 4, C.white) + lines(-28, -82, [52, 40, 48], 12) + P('M-56 -58H58L48 0H-48Z', C.yellow)) +
    move(424, 264, R(-18, -62, 36, 62, 8, C.slate) + R(-14, -72, 28, 12, 4, C.ink) + R(-18, -44, 36, 24, 0, C.white) + R(-10, -36, 20, 4, 2, C.yellow)) + move(492, 246, R(-34, -20, 68, 40, 6, C.ink) + [0, 1, 2, 3].map((i) => [0, 1].map((j) => O(-22 + i * 15, -8 + j * 16, 5, j ? C.butter : C.white)).join('')).join(''), { rot: -8 }) + R(546, 244, 34, 20, 4, C.slate) + R(550, 238, 26, 8, 3, C.white) + plant(650, 352, 1.2, { kind: 'tall' }) + fly(398, 130, 0.75)),

  arriving: () => room(
    doorway(236, B, 1) + beam(190, 352, 90, 20, 40) + stand({ x: 322, stride: 8, hair: 'braid', wear: 'kurta', top: C.white, scarf: C.yellow, bottom: C.slate }) + frame(530, 92, 60, 60, sparkle(560, 122, 12)) +
    stand({ x: 510, f: -1, hair: 'bun', wear: 'kurta', top: C.yellow, scarf: C.ink, bottom: C.slate, front: [[22, -124], [34, -146]] }) + counter(512, 190) + R(556, 236, 34, 22, 3, C.slate) + plant(660, 352, 1.15, { kind: 'round', pot: C.yellow }) + fly(398, 130, 0.65), { arch: 470, aw: 380 }),

  /* ---------- home page ---------- */
  'home-care': () => room(
    win(230, 196, 100, 126) + board(440, 76, 158, 118, R(447, 83, 144, 104, 4, C.butter) + move(519, 187, P('M-38 0V-16Q-38 -38 -14 -40H14Q38 -38 38 -16V0Z', C.white) + P('M-7 -40L0 -20 7 -40Z', C.yellow) + R(-5, -50, 10, 14, 4, C.skin2) + O(0, -62, 17, C.skin) + P('M-17 -60C-19 -82 19 -82 17 -60 8 -70 -8 -70 -17 -60Z', C.hair)) + O(576, 98, 4, C.ink)) +
    rug(390, 360, 200) + sofa(350, B, 220, { fill: C.slate, side: '#2C4259' }) + sit({ x: 312, seat: 302, drop: 50, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.white, bottom: C.ink }) + sit({ x: 388, seat: 302, drop: 50, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.ink }) +
    sideTable(532, B, 58) + move(532, 289, R(-22, -32, 44, 32, 4, C.honey) + R(-5, -32, 10, 32, 0, C.yellow) + heart(0, -15, 0.65, C.white)) + plant(156, 352, 1.15, { kind: 'tall', pot: C.yellow })),

  families: () => room(
    win(400, 180, 130, 122) + beam(336, 190, 128, 10, 90) + rug(400, 362, 210) + sofa(400, B, 270, { fill: C.ink, side: C.raised }) + stand({ x: 566, base: 354, f: -1, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate, skin: C.skin2, front: [[20, -104], [34, -92]] }) +
    sit({ x: 320, seat: 302, drop: 50, hair: 'bun', hairColor: C.grey, wear: 'saree', top: C.yellow, scarf: C.white }) + sit({ x: 440, seat: 302, drop: 50, f: -1, hair: 'braid', wear: 'kurta', top: C.slate, scarf: C.yellow, bottom: C.ink, front: [[22, -40], [42, -34]] }) +
    child({ x: 398, base: 360, hair: 'tail', wear: 'dress', top: C.white, bottom: C.slate, back: [[-20, -106], [-36, -112]] }) + plant(172, 352, 1.15, { kind: 'round', pot: C.yellow }) + glow(heart(248, 140, 1.5, C.yellow))),

  faqs: () => room(
    rug(400, 358, 190) + plant(144, 352, 1.15, { kind: 'tall', pot: C.yellow }) + armchair(260, B, { fill: C.slate, side: C.ink }) + armchair(540, B, { flip: true }) + sideTable(400, B) + cup(392, 295, 0.8, C.white) +
    bubble(278, 84, 92, 74, C.white, 'l', question(324, 120, 1.5)) + bubble(418, 104, 104, 64, C.ink, 'r', tick(470, 137, 2.2, C.yellow, 5)) +
    sit({ x: 258, seat: 304, drop: 48, hair: 'short', wear: 'kurta', top: C.yellow, bottom: C.ink, front: [[20, -38], [38, -44]] }) + sit({ x: 542, seat: 304, drop: 48, f: -1, hair: 'bun', wear: 'coat', top: C.slate, front: [[20, -38], [38, -42]] })),

  news: () => country(
    tree(170, 340, 1.1) + poplar(660, 334, 66) + bench(400, 356, 230) + sit({ x: 350, seat: 308, drop: 48, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.white, bottom: C.ink, front: [[20, -44], [40, -50]], back: [[18, -42], [40, -44]], held: P('M16 -74L44 -64 72 -74V-30L44 -20 16 -30Z', C.deep) + L('M44 -64V-20', C.stone, 2) + R(50, -62, 16, 12, 2, C.yellow) + L('M22 -62l16 5M22 -53l16 5M22 -44l16 5M50 -42l16 -5M50 -34l16 -5', C.slate, 2) }) +
    sit({ x: 470, seat: 308, drop: 48, f: -1, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.ink, front: [[20, -40], [36, -36]] }) + cloud(250, 80, 0.85) + bird(420, 96) + fly(448, 170, 0.7), { sun: [590, 120, 44] }),

  internship: () => room(
    board(310, 48, 180, 112, draw('M330 136C352 82 374 150 400 108S450 82 470 88', C.yellow, 4.5) + lines(330, 64, [56, 40], 13, C.mist) + O(400, 108, 6, C.ink) + O(470, 88, 6, C.ink)) + stand({ x: 270, wear: 'coat', top: C.yellow, hair: 'bun', front: [[26, -124], [54, -142]] }) +
    stand({ x: 420, f: -1, hair: 'tail', top: C.ink, bottom: C.slate, front: [[18, -104], [26, -110]], held: R(-44, -122, 24, 30, 3, C.honey) }) + stand({ x: 490, f: -1, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate, skin: C.skin2, front: [[18, -104], [26, -110]], held: R(-44, -122, 24, 30, 3, C.ink) }) + stand({ x: 560, f: -1, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.ink, bottom: C.ink }) +
    move(166, 352, shadow(0, 0, 44, 5) + R(-40, -18, 80, 18, 4, C.ink) + R(-34, -36, 70, 18, 4, C.yellow) + R(-38, -54, 74, 18, 4, C.slate) + P('M0 -92L46 -74 0 -56 -46 -74Z', C.ink) + P('M-22 -66V-54Q0 -42 22 -54V-66L0 -57Z', C.raised) + L('M46 -74V-50', C.honey, 3) + O(46, -48, 4, C.yellow)) + sparkle(620, 96, 9), { aw: 460 }),

  success: () => room(
    plant(164, 352, 1.2, { kind: 'tall', pot: C.yellow }) + stand({ x: 318, hair: 'braid', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate, front: [[26, -112], [40, -126]], held: R(34, -146, 15, 28, 3, C.white) }) + bubble(400, 96, 168, 108, C.yellow, 'l', O(446, 150, 24, C.white) + tick(446, 151, 1.6, C.ink, 4.5) + lines(482, 134, [64, 50, 58], 14, C.ink, 5)) + fly(600, 84, 0.75) + sparkle(380, 84, 8) + sparkle(598, 236, 7)),

  /* ---------- people and places ---------- */
  'doctors-team': () => room(
    plant(130, 352, 1.15, { kind: 'round' }) + plant(672, 352, 1.15, { kind: 'tall', pot: C.yellow }) + stand({ x: 250, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, front: [[18, -102], [26, -112]], held: R(16, -126, 24, 32, 3, C.ink) }) +
    stand({ x: 350, wear: 'coat', top: C.yellow, hair: 'short', skin: C.skin2 }) + stand({ x: 450, f: -1, wear: 'coat', top: C.slate, hair: 'bun', front: [[20, -102], [32, -98]], held: move(-34, -104, clipboard(0, 0, 0.5, 8)) }) + stand({ x: 550, f: -1, hair: 'short', wear: 'kurta', top: C.white, bottom: C.ink }) + fly(400, 104, 1.1, { rot: 0 }), { aw: 480 }),

  training: () => country(
    move(400, 356, [[-150, C.ink, 0], [-70, C.slate, 1], [10, C.yellow, 2], [90, C.ink, 3]].map(([x, c, i]) => [...Array(i + 1)].map((_, k) => R(x, -24 * (k + 1), 78, 22, 4, [c, C.white, C.honey, C.slate][k % 4]) + R(x + 66, -24 * (k + 1) + 4, 8, 14, 2, C.deep)).join('')).join('') + shadow(0, 2, 170, 6)) +
    stand({ x: 372, base: 306, stride: 9, hair: 'short', top: C.white, bottom: C.ink, wear: 'kurta', front: [[22, -104], [38, -94]] }) + L('M528 260V194', C.ink, 4) + P('M530 194L566 206 530 220Z', C.yellow) + move(606, 340, P('M0 -44L40 -28 0 -12 -40 -28Z', C.ink) + P('M-19 -21V-10Q0 0 19 -10V-21L0 -13Z', C.raised) + L('M40 -28V-8', C.honey, 3)) + tree(160, 342, 1) + cloud(250, 84, 0.8) + fly(452, 140, 0.8), { sun: [610, 130, 42] }),

  evidence: () => room(
    R(440, 66, 160, 190, 6, C.ink) + [0, 1, 2].map((r) => R(448, 120 + r * 60, 144, 5, 0, C.slate) + [0, 1, 2, 3, 4, 5, 6].map((i) => ((i + r) % 5 ? R(454 + i * 19, 120 + r * 60 - 34 - ((i * 7 + r * 3) % 9), 13, 34 + ((i * 7 + r * 3) % 9), 2, [C.yellow, C.white, C.honey, C.haze, C.butter][(i + r * 2) % 5]) : '')).join('')).join('') +
    desk(370, B, 230, 76) + chair(250, B) + sit({ x: 258, seat: 300, wear: 'coat', top: C.yellow, hair: 'bun', front: [[28, -42], [60, -40]] }) + P('M312 268L358 260 404 268V262L358 251 312 262Z', C.white) + L('M358 253V261', C.stone, 2) + move(446, 268, L('M0 0V-34L-18 -52', C.ink, 4) + P('M-34 -46L-12 -64 -4 -50 -22 -36Z', C.yellow) + R(-14, -4, 28, 4, 2, C.ink)) + glow(O(410, 238, 52, 'url(#glow)')) + plant(160, 352, 1.2, { kind: 'tall' }) + fly(330, 112, 0.65), { arch: 360 }),

  'close-to-home': () => country(
    L('M120 372Q260 340 400 356T690 366', C.white, 12) + dotted('M120 372Q260 340 400 356T690 366', C.stone, 3, 12) + house(170, 334, 70) + house(262, 326, 56, { roof: C.slate }) + house(556, 330, 62, { roof: C.slate }) + house(648, 338, 74) + center(410, 336, 0.92) + poplar(310, 328, 50) + poplar(508, 330, 50) + cloud(210, 92, 0.85) + fly(330, 150, 0.8) +
    stand({ x: 340, base: 370, s: 0.5, stride: 10, hair: 'braid', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate }), { sun: [580, 112, 42] }),

  'about-tree': () => country(
    shadow(400, 348, 120, 10) + P('M382 350C388 310 388 270 384 226H416C412 270 414 310 424 350Z', C.ink) + L('M396 262L330 206M404 252L474 200M398 236L396 170', C.ink, 10) +
    `<g class="a-sway">${O(318, 164, 62, C.slate)}${O(482, 160, 64, C.slate)}${O(400, 112, 76, C.ink)}${O(398, 178, 50, C.slate)}</g>` + house(318, 186, 44, { roof: C.honey }) + house(482, 184, 44, { roof: C.honey }) + house(400, 112, 46, { roof: C.yellow }) + house(400, 200, 42, { roof: C.honey }) +
    stand({ x: 288, base: 362, s: 0.62, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.ink }) + stand({ x: 522, base: 362, s: 0.62, f: -1, wear: 'coat', top: C.yellow }) + fly(560, 100, 0.8) + bird(230, 90) + grass(240, 356) + grass(580, 352), { sun: [650, 130, 38] }),

  'contact-hero': () => country(
    center(292, 346, 1.05) + tree(140, 342, 1) + L('M180 376Q400 350 640 372', C.white, 12) + stand({ x: 500, base: 366, f: -1, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, front: [[22, -110], [28, -126]], held: R(-36, -146, 14, 26, 3, C.white) }) +
    bob(P('M292 178C268 146 256 130 256 108A36 36 0 0 1 328 108C328 130 316 146 292 178Z', C.ink) + O(292, 108, 15, C.yellow)) + bubble(402, 112, 92, 54, C.white, 'r', [428, 448, 468].map((x) => O(x, 139, 5, C.ink)).join('')) + cloud(180, 80, 0.7) + fly(400, 218, 0.7), { sun: [620, 130, 42] }),

  location: () => svg(
    R(0, 0, 800, 400, 0, C.deep) + P('M0 250Q200 210 400 262T800 230V400H0Z', C.sand, { opacity: 0.7 }) + P('M-10 110C160 90 250 150 400 140S660 70 820 96M120 -10C140 130 190 260 170 410M400 -10C392 130 420 270 470 410M640 -10C600 120 620 260 700 410M-10 320C200 300 340 340 520 318S720 300 820 320', 'none', { stroke: C.white, 'stroke-width': 18, 'stroke-linecap': 'round' }) +
    [[36, 30, 70, 46], [210, 24, 78, 50], [300, 40, 66, 42], [440, 30, 74, 54], [530, 24, 60, 42], [690, 20, 80, 40], [30, 160, 84, 56], [216, 190, 70, 74], [306, 186, 70, 54], [470, 178, 66, 70], [546, 150, 52, 60], [676, 140, 84, 60], [30, 350, 90, 40], [222, 344, 80, 44], [560, 346, 70, 40]].map(([x, y, w, h], i) => R(x, y, w, h, 8, i % 4 === 1 ? C.butter : i % 4 === 3 ? C.mist : C.sand)).join('') +
    [[60, 250], [90, 268], [110, 246], [720, 250], [748, 268], [736, 226]].map(([x, y]) => O(x, y, 13, C.slate, { opacity: 0.85 })).join('') + dotted('M180 372C176 330 250 322 330 326S440 300 420 226', C.ink, 4, 12) + glow(O(412, 150, 110, 'url(#glow)')) +
    E(412, 214, 26, 7, C.ink, { opacity: 0.18 }) + bob(P('M412 212C374 162 356 138 356 106A56 56 0 0 1 468 106C468 138 450 162 412 212Z', C.ink) + O(412, 106, 34, C.white) + fly(412, 107, 0.9, { rot: 0 }))),

  'long-stay': () => country(
    move(480, 346, shadow(0, 0, 110, 7) + R(-96, -176, 192, 176, 6, C.white) + R(-104, -184, 208, 12, 4, C.ink) + [0, 1, 2].map((r) => [-72, -20, 32].map((x) => R(x, -156 + r * 54, 40, 30, 4, (r + x) % 3 ? C.butter : C.yellow) + R(x - 5, -124 + r * 54, 50, 5, 2, C.ink)).join('')).join('') + [-52, 0, 52].map((x) => O(x, -129, 6, C.slate)).join('')) + tree(640, 344, 1.05) + R(222, 344, 130, 16, 8, C.honey) + [240, 268, 296, 324].map((x, i) => leaf3(x, 346, i % 2 ? C.slate : C.ink)).join('') +
    stand({ x: 210, base: 364, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.yellow, bottom: C.ink, front: [[24, -100], [44, -94]], held: move(56, -90, R(-14, -8, 26, 22, 5, C.ink) + L('M12 8L28 -6', C.ink, 4) + dotted('M31 -4q9 8 11 22', C.haze, 3, 7)) }) + cloud(250, 84, 0.85) + fly(330, 190, 0.75), { sun: [630, 106, 38] }),

  routine: () => room(
    draw('M232 250A168 168 0 0 1 568 250', C.honey, 3.5) + O(250, 176, 20, C.yellow) + glow(O(250, 176, 46, 'url(#glow)')) + P('M549 157A20 20 0 1 0 566 187A17 17 0 0 1 549 157Z', C.ink) + clock(400, 138, 58, { hour: -60, min: 90 }) + rug(300, 358, 80, 10) +
    stand({ x: 290, base: 356, hair: 'tail', top: C.ink, bottom: C.slate, back: [[-26, -142], [-16, -176]], front: [[28, -142], [20, -176]] }) + desk(524, B, 130, 74) + chair(612, B, { flip: true }) + sit({ x: 604, seat: 300, f: -1, hair: 'short', wear: 'kurta', top: C.yellow, bottom: C.ink, skin: C.skin2, front: [[22, -44], [44, -44]] }) + E(524, 268, 26, 5, C.white) + P('M508 266Q524 246 540 266Z', C.honey) + cup(484, 270, 0.7, C.ink) + plant(160, 352, 1.15, { kind: 'round' }), { aw: 0 }),

  'quiet-days': () => country(
    P('M0 342C160 316 320 322 460 336S700 342 800 326V400H0Z', C.butter) + E(580, 354, 170, 17, C.mist) + L('M500 350h44M590 358h60M540 362h26', C.white, 3) + tree(236, 346, 1.75) + bench(370, 354, 170) +
    sit({ x: 330, seat: 306, drop: 48, hair: 'bun', hairColor: C.grey, wear: 'saree', top: C.white, scarf: C.slate, front: [[20, -38], [36, -32]] }) + sit({ x: 394, seat: 306, drop: 48, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, front: [[18, -34], [38, -24]] }) + bird(480, 100) + bird(512, 118, 0.8) + cloud(470, 66, 0.75) + fly(476, 196, 0.75) + grass(140, 354) + grass(690, 340), { sun: [620, 160, 48] }),

  /* ---------- policies, errors ---------- */
  privacy: () => room(
    R(436, 112, 150, 240, 8, C.ink) + [0, 1, 2].map((i) => R(444, 120 + i * 77, 134, 70, 5, i === 1 ? C.yellow : C.slate) + R(494, 148 + i * 77, 34, 7, 3.5, i === 1 ? C.ink : C.white)).join('') + shadow(511, 354, 84, 6) +
    stand({ x: 300, hair: 'bun', wear: 'kurta', top: C.white, scarf: C.yellow, bottom: C.slate, front: [[28, -108], [60, -104]], held: P('M40 -140H64L70 -132H100V-92H40Z', C.honey) + P('M36 -124H102L98 -92H40Z', C.yellow) }) +
    bob(P('M400 72C420 84 438 88 454 88 454 128 434 152 400 168 366 152 346 128 346 88 362 88 380 84 400 72Z', C.ink) + R(384, 112, 32, 26, 5, C.yellow) + L('M390 112v-8a10 10 0 0 1 20 0v8', C.yellow, 4) + O(400, 124, 3.5, C.ink)) + plant(166, 352, 1.2, { kind: 'tall' })),

  terms: () => room(
    win(250, 196, 110, 130) + desk(420, B, 270, 76) + chair(270, B) + sit({ x: 278, seat: 300, hair: 'short', wear: 'kurta', top: C.yellow, bottom: C.ink, skin: C.skin2, front: [[30, -44], [66, -42]], held: L('M64 -42L80 -58', C.ink, 4) }) +
    R(320, 262, 70, 6, 2, C.white) + bob(sheet(470, 152, 122, 150, 4, R(-44, -58, 88, 12, 4, C.ink) + lines(-44, -34, [88, 76, 84, 60], 14, C.mist) + L('M-40 44q10 -16 18 0t20 -4', C.ink, 3) + O(36, 42, 14, C.yellow) + tick(36, 43, 0.9))) + cup(500, 269, 0.8, C.ink) + plant(650, 352, 1.15, { kind: 'round', pot: C.yellow })),

  refund: () => room(
    stand({ x: 506, f: -1, hair: 'bun', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, front: [[20, -108], [42, -104]] }) + counter(506, 200) + stand({ x: 300, hair: 'short', top: C.ink, bottom: C.slate, front: [[26, -106], [54, -104]] }) +
    move(398, 138, P('M-40 -64H40V54L30 46 20 54 10 46 0 54 -10 46 -20 54 -30 46 -40 54Z', C.white) + R(-26, -48, 52, 9, 4, C.ink) + lines(-26, -28, [52, 40, 46], 13, C.mist), { rot: -4 }) + bob(O(446, 168, 30, C.yellow) + L('M434 162a13 13 0 1 1 2 14M432 152v11h11', C.ink, 4)) + plant(166, 352, 1.2, { kind: 'tall', pot: C.white })),

  'not-found': () => country(
    signpost(474, 356) + stand({ x: 340, base: H, hair: 'tail', top: C.ink, bottom: C.slate, front: [[22, -106], [40, -106]], back: [[14, -100], [40, -98]], held: P('M20 -128L40 -120 60 -128 80 -120V-84L60 -92 40 -84 20 -92Z', C.white) + L('M40 -120V-84M60 -128V-92', C.stone, 1.5) + dotted('M27 -100Q42 -116 54 -104T74 -104', C.honey, 3, 7) }) +
    dotted('M150 200C210 120 270 240 330 130S470 70 566 106', C.ink, 3, 12) + fly(584, 102, 1) + tree(170, 342, 1.05) + poplar(660, 334, 56) + grass(410, 354) + cloud(240, 74, 0.8), { sun: [640, 190, 38] }),

  /* ---------- articles ---------- */
  'exam-stress': () => nightRoom(
    win(260, 190, 108, 132, 'night', C.slate) + shelf(480, 130, 116) + glow(O(438, 236, 100, 'url(#glow)')) + desk(420, 354, 250, 76, C.white) + chair(290, 354, { fill: C.haze }) + sit({ x: 298, seat: 302, hair: 'tail', top: C.yellow, bottom: C.slate, shoes: C.haze, front: [[30, -42], [62, -42]], held: L('M60 -42L72 -56', C.honey, 4) }) +
    P('M346 270L386 263 426 270V264L386 255 346 264Z', C.white) + R(470, 252, 64, 18, 3, C.slate) + R(474, 236, 56, 16, 3, C.yellow) + R(468, 222, 60, 14, 3, C.white) + move(448, 271, L('M0 0V-40L-18 -58', C.haze, 4) + P('M-36 -50L-12 -70 -2 -54 -22 -38Z', C.yellow)) +
    stand({ x: 612, base: 356, f: -1, hair: 'bun', wear: 'saree', top: C.white, scarf: C.honey, shoes: C.haze, front: [[24, -104], [42, -106]], held: cup(-46, -108, 0.8, C.yellow) })),

  'rain-and-sun': () => country(
    cloud(250, 96, 1.5, C.haze, 1) + cloud(318, 112, 1.1, C.mist, 1) + [[200, 136], [232, 160], [262, 136], [296, 164], [214, 190], [250, 206], [330, 146], [306, 202], [280, 236]].map(([x, y]) => L(`M${x} ${y}l-5 14`, C.slate, 3, { opacity: 0.55 })).join('') + bench(410, 356, 190) +
    sit({ x: 396, seat: 308, drop: 48, hair: 'braid', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate, front: [[20, -36], [40, -26]] }) + L('M336 352L312 254', C.ink, 4) + P('M312 254L296 336 326 330Z', C.yellow) + grass(540, 350) + tree(680, 340, 0.95) + fly(486, 176, 0.75), { sun: [570, 130, 52] }),

  'night-waking': () => nightRoom(
    win(290, 200, 120, 148, 'night', C.slate) + clock(494, 126, 34, { hour: 0, min: -90, face: C.soft }) + bed(404, 354, { w: 270, blanket: C.yellow, head: C.slate, sleeper: false }) + sit({ x: 344, seat: 296, drop: 20, hair: 'long', top: C.white, bottom: C.yellow, shoes: null, front: [[18, -36], [30, -46]], held: cup(32, -40, 0.7, C.honey) }) +
    P('M330 310V286Q346 272 384 276L484 282Q522 282 532 298V326H346Q330 326 330 310Z', C.yellow) + lamp(610, 354, 190, true) + plant(180, 354, 1.05, { kind: 'tall', a: C.slate, b: '#2C4259' })),

  'three-ways': () => country(
    P('M380 400C392 366 396 350 398 340L330 296 336 292 404 332 470 284 478 288 412 338C414 352 420 370 440 400Z', C.white, { opacity: 0.9 }) + L('M402 336V290', C.white, 7) + signpost(480, 350, 1.25) + stand({ x: 360, base: 366, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, skin: C.skin2, front: [[24, -110], [20, -132]] }) + bubble(258, 138, 78, 60, C.white, 'r', question(297, 167, 1.25)) + tree(160, 342, 1.05) + poplar(650, 332, 60) + fly(556, 150, 0.8), { sun: [620, 110, 40] }),

  'talk-with-love': () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + glow(O(400, 220, 220, 'url(#glow)')) + O(400, 212, 54, C.yellow) + [[0, 210, 70], [66, 176, 54], [116, 226, 66], [178, 190, 50], [226, 236, 60], [520, 226, 60], [576, 184, 56], [628, 216, 64], [688, 170, 54], [738, 208, 70]].map(([x, y, w], i) => R(x, y, w, 200, 3, i % 2 ? C.wheat : C.sand)).join('') + cloud(220, 90, 0.9) + cloud(590, 76, 0.75) +
    stand({ x: 340, base: 372, hair: 'braid', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate, front: [[22, -100], [40, -108]], held: cup(42, -110, 0.75, C.yellow) }) + stand({ x: 462, base: 372, f: -1, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate, front: [[22, -100], [40, -108]], held: cup(-44, -110, 0.75, C.ink) }) +
    L('M0 272H800', C.ink, 7) + [...Array(27)].map((_, i) => R(12 + i * 30, 272, 4, 84, 0, C.ink)).join('') + R(0, 350, 800, 50, 0, C.slate) + R(0, 350, 800, 5, 0, C.ink) + bubble(356, 92, 88, 70, C.white, 'l', heart(400, 129, 1.7)) + plant(170, 364, 1.2, { kind: 'round', pot: C.yellow }) + plant(640, 364, 1.2, { kind: 'tall', pot: C.white })),

  'personality-development': () => room(
    R(440, 336, 150, 18, 5, C.slate) + stand({ x: 506, base: 336, f: -1, hair: 'short', wear: 'kurta', top: C.yellow, bottom: C.ink, front: [[26, -114], [48, -126]], back: [[-22, -112], [-42, -118]] }) + bubble(368, 96, 96, 62, C.ink, 'r', sparkle(392, 127, 9) + sparkle(416, 127, 11) + sparkle(440, 127, 9)) +
    [[210, 'braid', C.white, C.yellow], [290, 'short', C.ink, null], [370, 'bun', C.slate, null]].map(([x, h, t, s]) => R(x - 22, 304, 44, 8, 4, C.ink) + L(`M${x - 14} 312L${x - 18} 352M${x + 14} 312L${x + 18} 352`, C.ink, 3.5) + sit({ x, seat: 303, drop: 50, s: 0.92, hair: h, top: t, bottom: C.slate, scarf: s, wear: s ? 'kurta' : 'tee' })).join('') + plant(652, 352, 1.15, { kind: 'tall' })),

  // The 90-day program page (Figma W-17, 22 Dec 2026).
  'ninety-days': () => country(
    L(road, C.white, 16) + dotted(road, C.stone, 3, 12) + center(150, 344, 0.74) + house(706, 338, 78, { lit: true }) + tree(770, 348, 0.8) + poplar(626, 336, 46) + poplar(250, 330, 40) +
    flag(262, 372, 1, C.slate) + flag(346, 354, 2, C.ink) + flag(514, 358, 3, C.honey) + flag(592, 364, 4, C.yellow) +
    stand({ x: 424, base: 349, s: 0.6, stride: 9, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.ink, front: [[22, -104], [34, -92]] }) + stand({ x: 452, base: 350, s: 0.6, stride: 9, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate }) +
    cloud(270, 90, 0.85) + bird(340, 118) + bird(366, 132, 0.8) + fly(560, 200, 0.8), { sun: [640, 128, 44] }),

  'private-room': () => room(
    win(232, 200, 104, 128) + beam(180, 208, 104, 56, 120) + R(300, 84, 116, 30, 9, C.white) + R(308, 104, 100, 3, 1.5, C.mist) + O(400, 94, 3, C.honey) +
    bed(352, B, { w: 230, blanket: C.yellow, sleeper: false }) + plant(122, 352, 1.15, { kind: 'tall', pot: C.white }) +
    armchair(612, B, { flip: true }) + sit({ x: 612, seat: 300, drop: 52, f: -1, hair: 'short', wear: 'kurta', top: C.slate, bottom: C.ink, front: [[16, -44], [30, -52]] }) +
    stand({ x: 506, hair: 'bun', wear: 'coat', top: C.yellow, front: [[22, -104], [36, -98]], held: move(-36, -102, clipboard(0, 0, 0.5, 6)) }) +
    sparkle(520, 120, 7) + fly(440, 150, 0.6), { arch: 400 }),

  'morning-yoga': () => country(
    [[250, C.slate], [400, C.honey], [550, C.ink]].map(([x, c]) => R(x - 60, 352, 120, 9, 4.5, c, { opacity: 0.9 })).join('') +
    lotus({ x: 250, base: 354, s: 0.9, hair: 'short', top: C.white, bottom: C.slate }) +
    lotus({ x: 400, base: 354, s: 0.9, hair: 'bun', top: C.yellow, bottom: C.ink, back: [[-24, -84], [-12, -114]], front: [[24, -84], [12, -114]] }) +
    lotus({ x: 550, base: 354, s: 0.9, hair: 'braid', top: C.ink, bottom: C.slate, skin: C.skin2 }) +
    poplar(110, 336, 52) + poplar(140, 340, 38) + tree(712, 346, 0.85) + bird(560, 96) + bird(588, 110, 0.8) + cloud(190, 86, 0.75) + fly(330, 170, 0.7), { sun: [400, 150, 48] }),

  'shared-meal': () => room(
    win(400, 196, 104, 120) + plant(132, 352, 1.15, { kind: 'round' }) + plant(676, 352, 1.2, { kind: 'tall', pot: C.yellow }) +
    stand({ x: 400, base: 346, hair: 'short', wear: 'tee', top: C.yellow, bottom: C.ink, front: [[24, -110], [44, -118]], held: move(46, -124, P('M-15 0H15Q13 11 0 11Q-13 11 -15 0Z', C.white)) }) +
    R(244, 304, 46, 9, 4, C.ink) + R(510, 304, 46, 9, 4, C.ink) + L('M252 312L247 352M282 312L287 352M518 312L513 352M548 312L553 352', C.ink, 4) +
    shadow(400, 356, 110, 6) + L('M318 292V354M482 292V354', C.ink, 5) + R(296, 286, 208, 9, 4.5, C.honey) + R(296, 281, 208, 8, 4, C.yellow) +
    P('M326 281a17 10 0 0 0 34 0Z', C.white) + P('M440 281a17 10 0 0 0 34 0Z', C.white) + R(384, 262, 32, 20, 6, C.slate) + R(380, 260, 40, 5, 2.5, C.ink) + L('M392 250q4 -6 0 -12M408 250q4 -6 0 -12', C.haze, 2.5) + cup(486, 280, 0.55, C.white, false) +
    sit({ x: 268, seat: 303, drop: 50, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.white, bottom: C.ink }) + sit({ x: 532, seat: 303, drop: 50, f: -1, hair: 'long', top: C.slate, bottom: C.ink }) + fly(560, 120, 0.6)),
};

function leaf3(x, y, c) { return L(`M${x} ${y}V${y - 16}`, c, 3) + P(`M${x} ${y - 14}q-14 -2 -14 -14 13 0 14 14ZM${x} ${y - 14}q14 -2 14 -14 -13 0 -14 14Z`, c); }
