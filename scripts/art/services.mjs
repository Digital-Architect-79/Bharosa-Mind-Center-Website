/** One scene per service page, named after the service slug (src/components/services/catalogue.ts). */
import {
  C, FLOOR, E, L, O, P, R, archPath, armchair, beam, bed, bird, board, bob, bubble, calm, can, center, chair, child,
  clipboard, clock, cloud, country, crescent, cup, desk, dotted, draw, drip, fly, frame, glow, grass, heart, house,
  jug, lamp, leaf, lines, lotus, monitor, move, nightRoom, nightSky, notes, plant, poplar, recline, recliner, room,
  rug, shadow, shelf, sideTable, sit, sofa, sparkle, stand, stars, svg, tangle, tick, tree, win,
} from './kit.mjs';

const B = FLOOR + 16; // where things stand in a room
const H = 356; // where people stand outdoors
const rain = (list) => list.map(([x, y]) => L(`M${x} ${y}l-5 13`, C.slate, 3, { opacity: 0.55 })).join('');

export const services = {
  'psychiatry-consultation': () => room(
    win(400, 214, 120, 150) + beam(340, 224, 120, 50, 112) + rug(400, 358, 196) + plant(148, 352, 1.25, { kind: 'tall', pot: C.yellow }) + frame(596, 120, 62, 78, heart(627, 160, 1.1)) +
    armchair(264, B) + armchair(536, B, { flip: true, fill: C.slate, side: C.ink }) + sideTable(400, B) + cup(392, 295, 0.8) +
    sit({ x: 262, seat: 304, drop: 48, hair: 'braid', top: C.white, wear: 'kurta', scarf: C.yellow }) +
    sit({ x: 538, seat: 304, drop: 48, f: -1, wear: 'coat', top: C.yellow, held: notes(-1), front: [[20, -36], [34, -26]] }) + fly(490, 84, 0.6)),

  'second-opinion': () => room(
    plant(150, 352, 1.2, { kind: 'round' }) +
    board(318, 84, 164, 150, R(336, 102, 56, 74, 4, C.deep) + lines(344, 112, [40, 32, 40, 26], 13, C.stone, 5) + R(408, 102, 56, 74, 4, C.soft) + lines(416, 112, [40, 36, 28, 40], 13, C.honey, 5) + draw('M338 214C366 190 392 218 420 200S452 196 462 190', C.ink, 3.5)) +
    stand({ x: 268, wear: 'coat', top: C.slate, hair: 'bun', front: [[26, -128], [50, -144]] }) + stand({ x: 532, f: -1, wear: 'coat', top: C.yellow, skin: C.skin2, front: [[18, -102], [32, -98]], held: move(-34, -104, clipboard(0, 0, 0.5, 8)) }) +
    stand({ x: 612, f: -1, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate }) + fly(300, 66, 0.5)),

  depression: () => room(
    win(438, 238, 190, 190, 'clearing') + beam(350, 248, 176, 30, 90) + sideTable(462, B, 62) + plant(462, 286, 0.85, { pot: C.yellow }) + plant(650, 352, 1.15, { kind: 'tall' }) + armchair(200, B, { fill: C.slate, side: C.ink }) +
    stand({ x: 350, hair: 'braid', wear: 'kurta', top: C.white, bottom: C.slate, scarf: C.yellow, front: [[24, -106], [50, -104]], held: can(62, -98) }) + fly(318, 88, 0.6), { arch: 420 }),

  anxiety: () => country(
    poplar(150, 330, 56) + poplar(176, 334, 42) + cloud(330, 66, 0.7) +
    draw('M96 176C128 120 196 128 190 172S118 208 126 160 220 102 244 150 190 216 190 176 262 130 290 168 268 206 262 182 320 152 360 160 430 172 480 160 560 150 596 146', C.ink, 3.5) +
    rug(400, 360, 66, 9, C.white, 0.7) + lotus({ x: 400, base: 358, hair: 'bun', top: C.ink, bottom: C.slate }) + grass(298, 354) + grass(520, 350) + fly(500, 100, 0.7), { sun: [640, 140, 40] }),

  ocd: () => country(
    tree(176, 338, 0.9) + E(300, 356, 112, 22, 'none', { stroke: C.white, 'stroke-width': 13 }) + L('M400 346C450 336 500 328 560 308S628 288 640 278', C.white, 13) + L('M640 278C650 270 662 264 684 260', C.white, 7) +
    stand({ x: 474, base: 340, s: 0.94, stride: 10, hair: 'short', top: C.ink, bottom: C.slate, wear: 'kurta' }) + grass(250, 390) + fly(566, 206, 0.75) + cloud(300, 88, 0.8), { sun: [600, 130, 42] }),

  bipolar: () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + glow(O(236, 118, 130, 'url(#glow)')) + O(236, 118, 38, C.yellow) + cloud(120, 190, 0.7) +
    P('M400 0C440 90 360 190 400 400H800V0Z', 'url(#night)') + crescent(568, 110, 32) + stars([[480, 60, 2], [520, 190, 1.6], [650, 70, 2], [704, 160, 1.6], [740, 90, 1.5], [640, 210, 1.5]]) +
    P('M0 300C130 250 270 270 390 306L398 400H0Z', C.wheat) + P('M0 352C150 318 280 322 398 336V400H0Z', C.butter) + P('M392 306C540 260 680 280 800 250V400H398Z', C.raised) + P('M398 336C540 322 680 346 800 326V400H398Z', C.ink) + poplar(150, 334, 56) + tree(660, 342, 0.8, { crown: C.slate, crown2: C.raised, trunk: C.haze }) +
    stand({ x: 398, base: 350, hair: 'tail', wear: 'kurta', top: C.white, bottom: C.haze, back: [[-28, -128], [-50, -124]], front: [[30, -128], [52, -124]] }) + fly(398, 120, 0.8, { rot: 0 })),

  schizophrenia: () => country(
    tree(650, 340, 1) + R(60, 214, 210, 16, 8, C.white, { opacity: 0.8, class: 'a-drift' }) + R(120, 250, 190, 16, 8, C.white, { opacity: 0.7, class: 'a-drift' }) + R(40, 286, 220, 16, 8, C.white, { opacity: 0.75, class: 'a-drift' }) +
    stand({ x: 350, base: H, stride: 8, hair: 'short', top: C.slate, bottom: C.ink, wear: 'kurta', skin: C.skin2 }) + glow(O(452, 262, 74, 'url(#glow)')) +
    stand({ x: 412, base: H, stride: 8, hair: 'braid', wear: 'kurta', top: C.white, scarf: C.yellow, bottom: C.slate, back: [[-20, -104], [-38, -96]], front: [[22, -106], [42, -108]], held: L('M42 -108V-94', C.ink, 2.5) + R(34, -94, 16, 22, 4, C.ink) + R(37, -90, 10, 14, 3, C.yellow) }) + cloud(230, 96, 0.8) + fly(500, 130, 0.65), { sun: [590, 180, 40] }),

  trauma: () => room(
    win(560, 206, 100, 130) + beam(510, 216, 100, -60, 116) + shelf(180, 150, 120) + desk(440, B, 230, 74) + chair(266, B) +
    sit({ x: 272, seat: 300, lean: 6, hair: 'bun', wear: 'kurta', top: C.yellow, bottom: C.ink, front: [[28, -46], [64, -50]], held: L('M62 -50L92 -56', C.ink, 3) + L('M90 -56L99 -57.5', C.honey, 5) }) +
    move(436, 270, shadow(0, 0, 44, 4) + P('M-62 -56H62C60 -20 34 0 18 0H-18C-34 0 -60 -20 -62 -56Z', C.ink) + E(0, -56, 62, 9, C.slate) + L('M-34 -50L-24 -34 -32 -20 -18 -4M26 -49L14 -30 26 -18 16 -3', C.yellow, 4)) + cup(526, 270, 0.8, C.white, false) + fly(436, 160, 0.6), { arch: 420 }),

  'personality-disorders': () => room(
    `<clipPath id="glass"><path d="${archPath(452, 318, 200, 262)}"/></clipPath>` + P(archPath(452, 324, 216, 276), C.ink) +
    `<g clip-path="url(#glass)">${R(340, 40, 230, 290, 0, C.soft)}${P('M340 40H440L420 140 340 120Z', C.slate)}${P('M440 40H570V110L420 140Z', C.butter)}${P('M340 120L420 140 400 220 340 210Z', C.yellow)}${P('M420 140L570 110V200L480 214 400 220Z', C.white)}${P('M340 210L400 220 430 330H340Z', C.mist)}${P('M400 220L480 214 500 330H430Z', C.honey)}${P('M480 214L570 200V330H500Z', C.slate)}${L('M440 40L420 140 400 220 430 330M340 120L420 140 570 110M340 210L400 220 480 214 570 200M480 214L500 330', C.ink, 5)}${O(484, 172, 22, C.yellow)}</g>` +
    R(236, 322, 78, 30, 5, C.slate) + stand({ x: 278, base: 322, hair: 'long', top: C.white, bottom: C.ink, front: [[28, -134], [54, -142]], held: P('M50 -158L74 -152 62 -130Z', C.yellow) }) + plant(160, 352, 1.15) + sparkle(598, 92, 9) + sparkle(312, 70, 6), { aw: 0 }),

  sleep: () => nightRoom(
    win(470, 220, 130, 158, 'night', C.slate) + bed(380, 354, { w: 270, blanket: C.yellow, head: C.slate }) + R(566, 292, 56, 60, 5, C.slate) + R(574, 302, 40, 3, 1, C.ink, { opacity: 0.5 }) + clock(594, 272, 18, { hour: 180, min: -90, face: C.soft }) + plant(182, 354, 1.05, { kind: 'tall', pot: C.white, a: C.slate, b: '#2C4259' }) + sparkle(306, 120, 7) + sparkle(250, 190, 5)),

  'memory-clinic': () => room(
    L('M190 78Q400 118 610 78', C.ink, 2.5) + [[268, 92, -4, O(0, 22, 9, C.yellow) + P('M-20 44L-4 26 6 36 12 30 20 44Z', C.slate)], [400, 98, 2, P('M-14 44V28L0 16 14 28V44Z', C.ink) + R(-4, 32, 8, 12, 1, C.yellow)], [532, 92, 5, O(-8, 24, 7, C.honey) + O(8, 24, 7, C.slate) + R(-16, 32, 15, 12, 5, C.honey) + R(1, 32, 15, 12, 5, C.slate)]].map(([x, y, r, b]) => move(x, y, R(-28, 4, 56, 60, 4, C.white) + R(-22, 10, 44, 36, 2, C.deep) + b + R(-3, -4, 6, 14, 2, C.yellow), { rot: r })).join('') +
    rug(400, 360, 190) + sofa(400, B, 250, { fill: C.slate, side: '#2C4259' }) + sit({ x: 344, seat: 302, drop: 50, hair: 'bun', hairColor: C.grey, wear: 'saree', top: C.yellow, scarf: C.white, front: [[22, -34], [44, -28]] }) +
    sit({ x: 462, seat: 302, drop: 50, f: -1, hair: 'braid', wear: 'kurta', top: C.white, bottom: C.ink, front: [[22, -36], [44, -28]], held: P('M-70 -34L-50 -28 -30 -34V-14L-50 -8 -70 -14Z', C.honey) + L('M-50 -28V-8', C.white, 2) }) + plant(184, 352, 1.15, { kind: 'round', pot: C.yellow }), { ah: 270 }),

  'stress-and-burnout': () => room(
    win(296, 232, 150, 176) + beam(222, 242, 150, 20, 94) + desk(548, B, 180, 76) + P('M508 262H590L596 269H502Z', C.ink) + R(606, 243, 22, 26, 4, C.yellow) + L('M612 243V229M618 243V225M624 243V231', C.slate, 3) + clock(540, 130, 28, { hour: 0, min: 90 }) +
    stand({ x: 396, f: -1, hair: 'short', top: C.yellow, bottom: C.ink, skin: C.skin2, front: [[20, -100], [32, -112]], held: cup(-38, -106, 0.75, C.ink) }) + plant(174, 352, 1.1, { kind: 'tall', pot: C.white }) + fly(440, 92, 0.6)),

  'counselling-and-therapy': () => room(
    rug(400, 358, 190) + lamp(130, B, 196) + armchair(262, B, { fill: C.slate, side: C.ink }) + armchair(538, B, { flip: true }) + plant(400, B, 1.05, { pot: C.yellow, kind: 'round' }) +
    bubble(284, 92, 104, 62, C.white, 'l', tangle(304, 130)) + bubble(420, 112, 100, 54, C.ink, 'r', calm(440, 142, C.yellow)) +
    sit({ x: 260, seat: 304, drop: 48, hair: 'short', top: C.white, bottom: C.ink, front: [[20, -38], [38, -44]] }) + sit({ x: 540, seat: 304, drop: 48, f: -1, hair: 'bun', wear: 'kurta', top: C.ink, scarf: C.white, bottom: C.slate })),

  'child-and-adolescent': () => country(
    cloud(200, 84, 0.85) + bird(330, 70) + bird(362, 88, 0.8) + tree(170, 340, 1.05) + draw('M404 270C430 220 470 200 520 142', C.ink, 2) +
    bob(P('M536 60L570 104 528 146 498 100Z', C.yellow) + P('M536 60L528 146 498 100Z', C.honey) + L('M536 60L528 146M498 100L570 104', C.ink, 2) + L('M528 146q-8 14 2 24t-4 24', C.ink, 2) + P('M520 162l14 6 -14 6zM538 180l-14 4 12 8z', C.ink)) +
    child({ x: 382, base: H, hair: 'tail', top: C.white, bottom: C.slate, wear: 'dress', front: [[22, -120], [34, -138]] }) + stand({ x: 314, base: H, hair: 'short', top: C.ink, bottom: C.slate, wear: 'kurta', front: [[22, -104], [38, -92]] }) + grass(450, 352) + grass(250, 350), { sun: [632, 186, 44] }),

  autism: () => room(
    shelf(470, 140, 118) + frame(252, 92, 66, 60, sparkle(285, 122, 12)) + rug(410, 362, 210, 16, C.yellow, 0.55) + plant(160, 352, 1.15, { kind: 'round' }) +
    [C.ink, C.yellow, C.white, C.slate, C.honey, C.ink].map((c, i) => R(362 + i * 26, 338, 22, 22, 4, c)).join('') + P('M362 338l11 -16 11 16z', C.yellow) + O(451, 328, 10, C.white) +
    lotus({ x: 296, base: 358, s: 0.68, headScale: 1.28, hair: 'short', top: C.yellow, bottom: C.ink, front: [[28, -42], [60, -34]] }) + lotus({ x: 574, base: 360, f: -1, hair: 'braid', top: C.white, scarf: C.ink, bottom: C.slate, front: [[24, -38], [40, -24]] })),

  adhd: () => room(
    [[222, 92, 8, C.yellow], [250, 130, 6, C.ink], [282, 84, 5, C.honey], [214, 150, 5, C.slate], [300, 122, 7, C.white], [264, 60, 5, C.ink], [320, 92, 5, C.yellow]].map(([x, y, r, c]) => O(x, y, r, c)).join('') + draw('M338 108C356 102 366 106 386 111', C.ink, 2.5) + L('M380 103L390 111 379 117', C.ink, 2.5) +
    board(404, 62, 190, 118, [0, 1, 2].map((i) => R(416 + i * 58, 74, 50, 9, 3, [C.yellow, C.honey, C.slate][i]) + [0, 1, 2].map((j) => (i + j < 4 ? R(416 + i * 58, 89 + j * 27, 50, 22, 4, j % 2 ? C.soft : C.deep) + tick(427 + i * 58, 100 + j * 27, 0.7, C.honey, 3) + R(439 + i * 58, 98 + j * 27, 21, 4, 2, C.stone) : '')).join('')).join('')) +
    desk(462, B, 220, 74) + chair(300, B) + sit({ x: 306, seat: 300, lean: 4, hair: 'short', top: C.yellow, bottom: C.ink, front: [[28, -42], [66, -40]] }) + P('M374 268L416 262 458 268V261L416 254 374 261Z', C.white) + L('M416 256V264', C.stone, 2) + plant(548, 270, 0.6, { pot: C.ink }) + cup(502, 270, 0.7, C.honey, false) + plant(160, 352, 1.1, { kind: 'tall' })),

  'conduct-disorder': () => country(
    cloud(220, 92, 0.8) + house(654, 336, 74) + R(412, 240, 6, 116, 3, C.ink) + L('M400 356C402 316 396 290 402 250', C.slate, 5) + [[402, 300, -150, 32], [400, 286, -28, 30], [402, 262, -130, 34], [402, 254, -50, 32], [402, 250, -92, 30]].map(([x, y, d, l]) => leaf(x, y, d, l, 10, C.slate)).join('') + L('M399 290Q408 284 416 290', C.yellow, 4) + E(402, 358, 34, 7, C.honey) +
    stand({ x: 312, base: H, hair: 'short', hairColor: C.grey, top: C.white, bottom: C.slate, wear: 'kurta', front: [[24, -100], [46, -98]], held: can(58, -92) }) +
    stand({ x: 486, base: H, s: 0.88, f: -1, hair: 'short', top: C.ink, bottom: C.slate, front: [[28, -94], [62, -84]] }) + fly(470, 148, 0.7), { sun: [560, 130, 40] }),

  'sexual-and-marital': () => room(
    frame(216, 96, 64, 52, heart(248, 124, 0.9, C.honey)) + lamp(630, B, 200, true) + rug(400, 360, 200) + sofa(400, B, 250, { fill: C.ink, side: C.raised }) +
    glow(heart(400, 168, 2.1, C.butter) + L('M384 214q-8 -10 0 -18M416 214q8 -10 0 -18', C.honey, 3)) +
    sit({ x: 336, seat: 302, drop: 50, hair: 'braid', wear: 'kurta', top: C.yellow, bottom: C.slate, front: [[22, -44], [40, -52]], held: cup(44, -46, 0.75, C.white, false) }) + sit({ x: 464, seat: 302, drop: 50, f: -1, hair: 'short', top: C.white, bottom: C.slate, skin: C.skin2, front: [[22, -44], [40, -52]], held: cup(-46, -46, 0.75, C.honey, false) }) + plant(170, 352, 1.15, { kind: 'round', pot: C.yellow })),

  'alcohol-and-drugs': () => country(
    P('M250 400C330 330 440 300 520 262S660 226 800 232V400Z', C.honey, { opacity: 0.55 }) + [[318, 366, 30, 7], [372, 340, 26, 6.5], [424, 316, 23, 6], [474, 293, 19, 5], [518, 274, 16, 4]].map(([x, y, a, b]) => E(x, y, a, b, C.white)).join('') + cloud(210, 96, 0.85) + bird(300, 130) +
    stand({ x: 374, base: 342, stride: 10, hair: 'short', top: C.ink, bottom: C.slate, wear: 'kurta', front: [[22, -104], [36, -90]] }) + tree(152, 342, 1.1) + grass(470, 340) + fly(456, 160, 0.85), { sun: [584, 176, 58] }),

  'alcohol-addiction': () => room(
    win(400, 196, 130, 138) + beam(336, 206, 128, 30, 64) + chair(246, B) + chair(554, B, { flip: true }) + desk(400, B, 220, 78) + jug(392, 267) + move(446, 267, P('M-12 -4C-14 -24 -10 -34 -8 -38H8C10 -34 14 -24 12 -4Z', C.white, { opacity: 0.9 }) + L('M0 -38V-54M-10 -54H10', C.haze, 3)) + move(340, 267, P('M-9 -24H9L7 0H-7Z', C.white) + P('M-8 -14H8L7 0H-7Z', C.butter)) +
    sit({ x: 252, seat: 300, hair: 'bun', wear: 'saree', top: C.slate, scarf: C.yellow, front: [[24, -44], [52, -40]] }) + sit({ x: 548, seat: 300, f: -1, hair: 'short', top: C.yellow, bottom: C.ink, front: [[24, -44], [50, -40]] }) + plant(150, 352, 1.1, { kind: 'tall' }) + fly(506, 100, 0.6)),

  'cannabis-addiction': () => country(
    [[40, 150, 190], [90, 186, 230], [20, 222, 250], [110, 258, 170], [60, 294, 210]].map(([x, y, w], i) => R(x, y, w, 22, 11, C.white, { opacity: 0.85 - i * 0.06, class: 'a-drift' })).join('') + tree(650, 338, 1.1) + poplar(580, 330, 54) +
    stand({ x: 396, base: H, hair: 'short', top: C.ink, bottom: C.slate, wear: 'kurta', stride: 8 }) + grass(460, 352) + bird(500, 90) + bird(536, 108, 0.8) + fly(476, 168, 0.75), { sun: [590, 150, 46] }),

  'nicotine-addiction': () => country(
    tree(160, 342, 1.2) + tree(660, 340, 0.95) + cloud(250, 82, 0.8) + draw('M196 190H330C356 190 356 160 336 160 324 160 320 170 324 178', C.white, 4) + draw('M470 212H590C616 212 618 242 598 242', C.white, 4) + draw('M500 186H560', C.white, 4) +
    stand({ x: 400, base: H, hair: 'braid', wear: 'kurta', top: C.white, bottom: C.ink, scarf: C.yellow, back: [[-30, -132], [-56, -146]], front: [[32, -132], [58, -146]] }) + grass(330, 354) + grass(486, 350) + bird(470, 80) + fly(440, 124, 0.8), { sun: [560, 120, 46] }),

  'heroin-and-opioid-addiction': () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + glow(O(560, 150, 150, 'url(#glow)')) + O(680, 120, 34, C.yellow) + cloud(170, 86, 1, C.mist) + cloud(270, 116, 0.7, C.white) + P('M470 290C520 250 640 244 800 262V320H470Z', C.wheat) +
    P('M572 164L420 128V196Z', C.yellow, { opacity: 0.3, class: 'a-glow' }) + move(572, 262, P('M-13 0L-9 -92H9L13 0Z', C.white) + P('M-11.7 -34L-10.200 -64H10.200L11.700 -34Z', C.yellow) + R(-14, -98, 28, 7, 3, C.ink) + R(-8, -114, 16, 16, 2, C.butter) + P('M-11 -114L0 -126 11 -114Z', C.ink)) + house(642, 264, 42) +
    P('M0 292C40 272 70 312 110 292S180 272 220 292 290 306 330 292 420 290 800 292V400H0Z', C.slate) +
    sit({ x: 344, seat: 312, drop: 30, hair: 'short', top: C.yellow, bottom: C.ink, front: [[24, -42], [48, -34]] }) + P('M272 304H448L424 342H298Z', C.white) + P('M272 304H448L443 313H278Z', C.honey) + L('M392 276L432 352', C.wheat, 5) +
    P('M0 326C60 308 100 342 160 332S260 326 330 336 560 326 800 330V400H0Z', C.ink) + L('M490 358h70M620 374h60M120 366h50M240 382h60', C.slate, 3.5) + fly(450, 220, 0.7)),

  'cocaine-and-mdma': () => svg(
    R(0, 0, 800, 400, 0, 'url(#night)') + glow(O(600, 296, 230, 'url(#glow)')) + stars([[80, 60, 2], [160, 110, 1.6], [250, 50, 2], [330, 90, 1.5], [430, 40, 1.8], [700, 60, 1.5]]) + O(600, 270, 40, C.yellow) +
    [[0, 150, 70], [64, 200, 56], [126, 120, 62], [196, 176, 60], [262, 220, 50], [480, 256, 60], [548, 280, 54], [640, 248, 70], [716, 190, 84]].map(([x, y, w], i) => R(x, y, w, 220, 3, i < 5 ? C.raised : '#2B4561') + [0, 1].map((r) => R(x + (r ? 12 : w - 24), y + 18 + r * 28, 9, 12, 1, C.butter, { opacity: 0.7 })).join('')).join('') +
    R(0, 334, 800, 66, 0, C.ink) + R(0, 334, 800, 4, 0, C.slate) + L('M312 352V316M488 352V316', C.haze, 5) + R(300, 268, 200, 9, 4, C.honey) + R(296, 304, 208, 9, 4, C.yellow) +
    sit({ x: 354, seat: 306, drop: 50, hair: 'long', top: C.white, bottom: C.slate, shoes: C.haze, front: [[20, -40], [36, -46]], held: cup(40, -40, 0.7, C.yellow) }) + sit({ x: 440, seat: 306, drop: 50, hair: 'short', skin: C.skin2, top: C.yellow, bottom: C.slate, shoes: C.haze })),

  'inhalant-addiction': () => room(
    R(304, 70, 192, 210, 6, C.white) + R(314, 80, 172, 190, 3, 'url(#pane)') + O(446, 136, 22, C.yellow) + P('M314 236Q360 196 410 226T486 220V270H314Z', C.wheat) + cloud(364, 124, 0.5) + bird(420, 170, 0.8) + L('M400 80V270', C.white, 6) + R(290, 274, 220, 10, 3, C.white) + beam(314, 286, 172, 10, 50) +
    P('M322 66C298 120 254 190 206 252 244 262 272 244 296 262 304 190 330 130 346 66Z', C.yellow, { class: 'a-sway' }) + P('M478 66C508 120 550 184 590 246 556 260 528 244 506 262 500 190 474 130 454 66Z', C.honey, { class: 'a-sway' }) + R(256, 60, 288, 7, 3.5, C.ink) +
    stand({ x: 352, hair: 'short', top: C.ink, bottom: C.slate }) + stand({ x: 452, f: -1, hair: 'bun', wear: 'kurta', top: C.white, scarf: C.slate, bottom: C.ink, front: [[22, -108], [42, -112]] }) + plant(150, 352, 1.15, { kind: 'round', pot: C.white }), { aw: 0 }),

  'snake-venom-addiction': () => room(
    win(566, 208, 96, 132) + clock(250, 120, 26, { hour: -90, min: 0 }) + desk(404, B, 150, 60) + move(404, 284, shadow(0, 0, 44, 4) + P('M-46 -34H46C46 -8 28 0 20 0H-20C-28 0 -46 -8 -46 -34Z', C.honey) + L('M-40 -22Q0 -10 40 -22M-32 -10Q0 0 32 -10M-20 -32L-12 -2M0 -32V0M20 -32L12 -2', C.wheat, 3) + P('M-50 -34C-46 -54 46 -54 50 -34Z', C.yellow) + O(0, -52, 5, C.ink) + L('M-40 -40Q0 -54 40 -40', C.honey, 3)) +
    stand({ x: 288, hair: 'short', top: C.ink, bottom: C.slate, skin: C.skin2 }) + stand({ x: 522, f: -1, wear: 'coat', top: C.yellow, hair: 'bun', front: [[20, -102], [34, -98]], held: move(-36, -104, clipboard(0, 0, 0.5, 8)) }) + plant(170, 352, 1.15, { kind: 'tall', pot: C.yellow })),

  detox: () => room(
    win(320, 190, 112, 124) + drip(212, B, 178) + bed(370, B, { w: 260, blanket: C.yellow }) + monitor(546, B, 150) + stand({ x: 610, f: -1, wear: 'coat', top: C.yellow, hair: 'bun', front: [[20, -104], [36, -98]], held: move(-38, -102, clipboard(0, 0, 0.5, 6)) }) +
    sideTable(150, B, 58) + move(150, 289, P('M-10 -28H10L8 0H-8Z', C.white) + P('M-9 -16H9L8 0H-8Z', C.mist)) + fly(450, 92, 0.6), { arch: 390 }),

  'mobile-phone-addiction': () => room(
    win(300, 206, 120, 148) + beam(240, 216, 120, 70, 120) + lamp(624, B, 206, true) + rug(420, 360, 180) + armchair(450, B, { s: 1.08, flip: true }) + sideTable(282, B, 56) +
    move(282, 291, `<g transform="rotate(-18)">${R(-9, -38, 20, 34, 4, C.slate)}${R(-6.5, -34, 15, 26, 2, C.haze)}</g>` + P('M-28 -16H28C27 -6 23 0 18 0H-18C-23 0 -27 -6 -28 -16Z', C.yellow)) +
    sit({ x: 450, seat: 300, drop: 52, f: -1, hair: 'long', top: C.white, bottom: C.ink, front: [[18, -40], [34, -42]], held: P('M-60 -58L-40 -50 -20 -58V-36L-40 -28 -60 -36Z', C.honey) + L('M-40 -50V-28', C.white, 2) }) + plant(166, 352, 1.2, { kind: 'round' }) + fly(394, 84, 0.6)),

  'gaming-and-betting': () => country(
    cloud(230, 80, 0.85) + tree(150, 342, 1.15) + poplar(700, 332, 62) + poplar(668, 336, 46) + L('M252 356V302M262 356V302M272 356V302', C.ink, 4) + L('M250 300H274', C.honey, 4) +
    stand({ x: 322, base: H, hair: 'short', top: C.ink, bottom: C.slate, stride: 8, lean: 3, back: [[16, -98], [30, -88]], front: [[22, -100], [34, -84]], held: L('M34 -84L50 -60', C.ink, 5) + L('M50 -60L72 -28', C.white, 10) }) +
    O(438, 206, 7, C.ink) + dotted('M544 212Q494 188 452 203', C.ink, 3, 10) + stand({ x: 556, base: 354, f: -1, s: 0.96, hair: 'tail', top: C.white, bottom: C.slate, stride: 10, back: [[-14, -104], [-26, -92]], front: [[14, -146], [26, -166]] }) + grass(420, 352) + fly(480, 110, 0.7), { sun: [610, 120, 42] }),

  'betting-app-addiction': () => room(
    clock(250, 116, 26, { hour: 60, min: -90 }) + shelf(470, 130, 116) + chair(236, B) + chair(566, B, { flip: true }) + desk(400, B, 240, 78) +
    move(404, 267, R(-24, -62, 48, 62, 10, C.white) + R(-24, -38, 48, 38, 10, C.yellow) + [[-12, -14], [6, -16], [-4, -28], [12, -30]].map(([x, y]) => E(x, y, 8, 5, C.honey)).join('') + R(-20, -70, 40, 11, 4, C.ink)) + P('M322 266L350 258 378 266V261L350 253 322 261Z', C.white) + R(452, 262, 34, 6, 3, C.ink) +
    sit({ x: 244, seat: 300, hair: 'short', top: C.ink, bottom: C.slate, front: [[26, -44], [58, -42]], held: L('M58 -42L72 -32', C.honey, 4) }) + sit({ x: 558, seat: 300, f: -1, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.ink, front: [[26, -44], [52, -40]] }) + plant(150, 352, 1.1, { kind: 'tall', pot: C.white }) + fly(404, 140, 0.6)),

  'emergency-psychiatry': () => nightSky(
    glow(O(380, 300, 170, 'url(#glow)', { opacity: 0.45 })) + poplar(210, 342, 78, C.slate) + center(380, 348, 1.12, { pane: C.yellow }) + poplar(690, 336, 64, C.slate) + P('M618 330L760 312V350L618 340Z', C.yellow, { opacity: 0.25 }) +
    move(560, 360, shadow(0, 0, 62, 5, 0.4) + P('M-56 -58H22C34 -58 42 -48 50 -34L58 -28V-8H-56Z', C.white) + P('M14 -50H24C32 -50 37 -42 41 -33H14Z', C.slate) + R(-56, -26, 114, 7, 0, C.yellow) + R(-30, -66, 18, 8, 3, C.yellow, { class: 'a-glow' }) + O(-32, -6, 11, C.haze) + O(34, -6, 11, C.haze) + O(-32, -6, 5, C.ink) + O(34, -6, 5, C.ink)) +
    stand({ x: 444, base: 362, s: 0.52, wear: 'coat', top: C.yellow, bottom: C.slate, shoes: C.slate, front: [[24, -110], [44, -104]] }), { moon: [620, 92, 30] }),

  'acute-care': () => country(
    cloud(210, 74, 1.2, C.mist, 1) + cloud(440, 54, 1.35, C.haze, 0.9) + cloud(330, 70, 1, C.mist, 1) + rain([[180, 130], [220, 160], [160, 190], [240, 214], [204, 250], [270, 132], [584, 130], [556, 168], [604, 196], [570, 236], [530, 120]]) +
    stand({ x: 424, base: H, f: -1, hair: 'bun', wear: 'coat', top: C.yellow, front: [[20, -110], [26, -128]], back: [[-8, -100], [-6, -78]], held: L('M-28 -206V-104', C.ink, 4) }) + stand({ x: 360, base: H, hair: 'short', top: C.slate, bottom: C.ink }) +
    bob(P('M280 190C284 124 334 94 396 94S508 124 512 190C498 178 486 178 474 190 462 178 446 178 434 190 422 178 408 178 396 190 384 178 370 178 358 190 346 178 330 178 318 190 306 178 294 178 280 190Z', C.yellow) + P('M396 94C372 124 358 154 358 190 370 178 384 178 396 190 408 178 422 178 434 190 434 154 420 124 396 94Z', C.honey) + O(396, 92, 4, C.ink)) + E(260, 376, 34, 5, C.mist) + E(560, 370, 28, 4, C.mist) + grass(490, 352), { sun: [640, 150, 34] }),

  'de-escalation': () => room(
    win(400, 180, 150, 130) + beam(326, 190, 150, 10, 144) + rug(400, 360, 200, 14, C.white, 0.8) + plant(152, 352, 1.2, { kind: 'round', pot: C.yellow }) + plant(650, 352, 1.15, { kind: 'tall' }) +
    R(250, 304, 52, 10, 5, C.ink) + L('M260 312L254 352M292 312L298 352', C.ink, 4) + R(498, 304, 52, 10, 5, C.ink) + L('M508 312L502 352M540 312L546 352', C.ink, 4) +
    sit({ x: 276, seat: 303, drop: 50, hair: 'bun', wear: 'kurta', top: C.yellow, bottom: C.slate, scarf: C.white, back: [[22, -32], [42, -42]], front: [[24, -32], [46, -36]] }) + sit({ x: 524, seat: 303, drop: 50, f: -1, hair: 'short', top: C.ink, bottom: C.slate, skin: C.skin2 }) + bubble(312, 200, 92, 44, C.ink, 'l', calm(330, 224, C.yellow))),

  'rapid-tranquilisation': () => nightRoom(
    win(330, 206, 112, 142, 'night', C.slate) + lamp(196, 354, 196) + bed(388, 354, { w: 250, blanket: C.white, head: C.slate }) + clock(480, 118, 26, { hour: 30, min: -90, face: C.soft }) + chair(594, 354, { fill: C.haze, flip: true }) +
    sit({ x: 588, seat: 302, f: -1, wear: 'coat', top: C.yellow, bottom: C.slate, shoes: C.haze, hair: 'bun', held: notes(-1, -28), front: [[18, -36], [32, -24]] })),

  rtms: () => room(
    frame(220, 96, 60, 70, O(250, 130, 13, C.yellow)) + L('M296 352V150Q296 130 316 130H346', C.ink, 6) + L('M282 352H312', C.ink, 6) + recliner(424, 300) + recline({ x: 424, seat: 300, hair: 'long', top: C.white, bottom: C.ink }) +
    L('M346 130Q362 132 362 152V196', C.ink, 6) + move(370, 204, O(-13, 0, 14, 'none', { stroke: C.slate, 'stroke-width': 7 }) + O(13, 0, 14, 'none', { stroke: C.slate, 'stroke-width': 7 }), { rot: -22 }) + glow(L('M410 206Q424 222 416 244M424 200Q442 222 432 250', C.honey, 3)) +
    stand({ x: 588, f: -1, wear: 'coat', top: C.slate, hair: 'short', front: [[20, -104], [36, -100]], held: R(-54, -116, 26, 34, 4, C.ink) + R(-51, -112, 20, 25, 2, C.butter) }) + plant(160, 352, 1.15, { kind: 'tall', pot: C.yellow }) + fly(490, 92, 0.6)),

  ect: () => room(
    win(290, 196, 100, 126) + clock(412, 106, 28, { hour: -30, min: 90 }) + bed(344, B, { w: 260, blanket: C.slate }) + monitor(520, B, 156) + stand({ x: 584, f: -1, wear: 'coat', top: C.yellow, hair: 'bun' }) + stand({ x: 648, f: -1, wear: 'coat', top: C.slate, hair: 'short', skin: C.skin2, front: [[20, -104], [34, -98]], held: move(-36, -102, clipboard(0, 0, 0.5, 6)) }) + plant(152, 352, 1.1, { kind: 'round', pot: C.yellow }), { arch: 390 }),

  'ketamine-therapy': () => room(
    win(420, 190, 150, 140) + beam(346, 200, 150, 0, 130) + drip(280, B, 176) + L('M294 218Q310 290 396 284', C.haze, 2.5) + recliner(402, 300, { fill: C.slate, side: C.ink }) + recline({ x: 402, seat: 300, hair: 'short', top: C.yellow, bottom: C.slate, over: P('M-6 -22Q30 -34 62 -26L86 -10 84 8 40 2 -4 4Z', C.white) }) +
    chair(586, B, { flip: true }) + sit({ x: 580, seat: 300, f: -1, hair: 'bun', wear: 'coat', top: C.yellow, held: notes(-1, -28), front: [[18, -36], [32, -24]] }) + plant(168, 352, 1.15, { kind: 'tall', pot: C.white }) + fly(540, 92, 0.6)),

  'day-care': () => country(
    dotted('M206 262C250 96 552 96 594 224', C.ink, 3.5, 13) + house(206, 350, 92) + center(598, 350, 0.82) + tree(124, 346, 0.8) + R(262, 356, 240, 8, 4, C.white) +
    stand({ x: 396, base: 360, stride: 11, hair: 'braid', wear: 'kurta', top: C.white, bottom: C.ink, scarf: C.slate, back: [[-12, -102], [-4, -84]], over: R(-24, -92, 18, 25, 4, C.ink) + L('M-14 -92Q-8 -122 4 -126', C.ink, 2.5) }) + fly(314, 178, 0.7), { sun: [400, 132, 40], rise: false }),
};
