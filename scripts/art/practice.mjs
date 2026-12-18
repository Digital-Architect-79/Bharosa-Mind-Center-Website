/**
 * Therapies and assessments (the psychologist's profile, the home page cards) and the treatment cards on the service
 * pages. Each scene is a picture of what happens in the room, or a plain metaphor; never a test page or a symptom.
 */
import {
  C, FLOOR, E, G, L, O, P, R, archPath, beam, bed, bird, board, bob, bubble, calm, can, chair, child, clipboard,
  clock, cloud, country, cup, desk, dotted, draw, fly, frame, glow, grass, heart, house, leaf, lines, lotus, monitor,
  move, nightRoom, nightSky, notes, plant, poplar, room, rug, shadow, shelf, sideTable, signpost, sit, sparkle, stand,
  stars, svg, tick, tree, win,
} from './kit.mjs';

const B = FLOOR + 16;
const H = 356;
const arrow = (d, tip, rot, c = C.honey) => draw(d, c, 4) + move(tip[0], tip[1], L('M-8 -7L2 0 -8 7', c, 4), { rot });
const step = (x, y, w, h, fill) => R(x, y, w, h, 5, fill);

export const practice = {
  /* ---------- therapies ---------- */
  'therapy-cbt': () => room(
    stand({ x: 246, hair: 'bun', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, front: [[26, -118], [54, -132]] }) + stand({ x: 190, hair: 'short', top: C.ink, bottom: C.slate }) +
    arrow('M478 96C520 104 548 136 552 172', [552, 174], 84) + arrow('M510 250C478 272 436 272 406 252', [404, 250], 214) + arrow('M352 176C354 136 382 104 418 94', [420, 94], -12) +
    O(448, 96, 38, C.white) + cloud(448, 100, 0.48, C.slate, 1) + O(552, 224, 38, C.ink) + G(E(543, 230, 6, 11, C.yellow) + E(562, 216, 6, 11, C.yellow)) + O(360, 224, 38, C.yellow) + heart(360, 227, 1.5, C.white) + plant(650, 352, 1.1, { kind: 'tall' })),

  'therapy-dbt': () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + glow(O(590, 120, 140, 'url(#glow)')) + O(590, 120, 42, C.yellow) + cloud(200, 80, 0.85) + bird(470, 80) + bird(500, 98, 0.8) +
    P('M0 220C60 130 190 110 250 170 280 204 250 236 220 222 246 262 330 284 430 282S680 270 800 280V400H0Z', C.slate) + P('M0 262C60 190 150 170 206 214 226 238 280 300 420 304S680 296 800 304V400H0Z', C.ink) + L('M40 250q26 -34 70 -44M520 340h70M640 362h60M330 350h60', C.haze, 3.5) +
    move(424, 292, P('M-92 0Q-70 -13 0 -12T96 -8Q60 8 0 8T-92 0Z', C.yellow) + L('M-60 -3H66', C.white, 3), { rot: -4 }) + stand({ x: 426, base: 288, hair: 'braid', top: C.white, bottom: C.honey, shoes: null, stride: 15, back: [[-28, -118], [-54, -124]], front: [[30, -118], [56, -110]] }) + fly(330, 130, 0.7)),

  'therapy-erp': () => room(
    P('M150 60L640 40V336H150Z', C.soft) + P('M214 140L610 60V336H300Z', C.white, { opacity: 0.65 }) + G([[-92, 170, 34], [-58, 150, 34], [-126, 150, 34], [-28, 110, 28], [-156, 108, 28]].map(([d, l, w]) => leaf(500, 270, d, l, w, C.wheat)).join('') + P('M462 262H538L526 336H474Z', C.wheat), { opacity: 0.75 }) +
    L('M196 352V196', C.ink, 5) + R(178, 348, 36, 5, 2.5, C.ink) + P('M166 198L178 152H214L226 198Z', C.yellow) + glow(O(200, 196, 60, 'url(#glow)')) + sideTable(392, B, 56) + plant(392, 291, 0.7, { pot: C.yellow }) +
    stand({ x: 310, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, front: [[26, -96], [58, -90]] }) + fly(620, 92, 0.6), { aw: 0 }),

  'therapy-adhd': () => room(
    clock(240, 118, 34, { hour: -90, min: 0 }) + P('M240 118L240 92A26 26 0 0 1 262 132Z', C.yellow, { opacity: 0.85 }) +
    board(350, 66, 240, 190, [0, 1, 2].map((i) => R(364 + i * 74, 80, 62, 10, 4, [C.ink, C.honey, C.yellow][i])).join('') + L('M431 80V244M505 80V244', C.deep, 3) + [[364, 102, C.butter], [364, 152, C.mist], [438, 102, C.yellow], [512, 102, C.soft], [512, 152, C.soft]].map(([x, y, c], i) => R(x + 4, y, 54, 40, 5, c) + (i > 2 ? tick(x + 31, y + 21, 1.2, C.honey, 4) : lines(x + 12, y + 12, [36, 24], 12, C.ink, 4))).join('')) +
    stand({ x: 300, hair: 'tail', top: C.yellow, bottom: C.ink, front: [[34, -118], [78, -124]], held: R(70, -146, 44, 34, 5, C.honey) }) + plant(160, 352, 1.15, { kind: 'round' }) + fly(618, 60, 0.5)),

  'therapy-trauma': () => nightSky(
    poplar(170, 340, 84, C.slate) + poplar(204, 344, 64, C.slate) + poplar(650, 338, 80, C.slate) + P('M520 350L590 226 660 350Z', C.honey) + P('M590 226L574 350H606Z', C.ink) + P('M590 226L574 350 560 350Z', C.yellow) + glow(O(400, 320, 130, 'url(#glow)')) +
    move(400, 356, L('M-26 0L26 -10M-26 -10L26 0', C.wheat, 8) + P('M0 -62C24 -38 24 -8 0 -6S-24 -34 0 -62Z', C.honey) + P('M2 -42C14 -26 12 -8 0 -8S-12 -24 2 -42Z', C.butter)) +
    lotus({ x: 300, base: 362, hair: 'long', top: C.white, bottom: C.haze, front: [[26, -42], [40, -36]], held: cup(44, -32, 0.7, C.yellow) }) + lotus({ x: 496, base: 364, f: -1, hair: 'bun', top: C.yellow, bottom: C.haze }) + fly(440, 180, 0.65), { moon: [250, 96, 28] }),

  'therapy-met': () => country(
    P('M470 400C460 360 520 340 560 300S620 250 640 226', 'none', { stroke: C.white, 'stroke-width': 14, 'stroke-linecap': 'round' }) + L('M640 226V170', C.ink, 4) + P('M642 170L680 183 642 197Z', C.yellow) + signpost(446, 356, 1.1) + stand({ x: 320, base: H, stride: 5, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate, skin: C.skin2, front: [[26, -118], [52, -128]] }) + stand({ x: 256, base: H, hair: 'bun', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate }) + tree(140, 342, 1) + cloud(230, 80, 0.8) + fly(546, 190, 0.75), { sun: [560, 100, 38] }),

  'therapy-ipsrt': () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + P('M560 0H800V400H500C520 250 530 120 560 0Z', 'url(#night)') + draw('M130 250C200 60 600 60 676 240', C.honey, 4) + O(232, 138, 32, C.yellow) + glow(O(232, 138, 80, 'url(#glow)')) + P('M620 108A26 26 0 1 0 646 146A22 22 0 0 1 620 108Z', C.yellow) + stars([[700, 80, 2], [740, 150, 1.6], [680, 200, 1.5], [590, 220, 1.4]]) +
    R(0, 336, 800, 64, 0, C.sand) + P('M506 336H800V400H501Z', C.ink) + clock(400, 120, 40, { hour: -60, min: 60 }) + stand({ x: 262, base: 356, hair: 'tail', top: C.ink, bottom: C.slate, back: [[-26, -142], [-16, -176]], front: [[28, -142], [20, -176]] }) +
    sideTable(400, 356, 60) + cup(390, 291, 0.85) + E(412, 290, 11, 3, C.white) + bed(618, 358, { w: 200, blanket: C.yellow, head: C.slate }) + plant(140, 354, 1.1, { kind: 'round' })),

  'therapy-cbtp': () => room(
    [104, 132, 160].map((y, i) => draw(`M120 ${y}${'l9 -14 9 26 10 -20 9 14'.repeat(1)} l9 -10 10 18 9 -14 10 8C230 ${y + 4} 250 ${y} 272 ${y}`, i === 1 ? C.ink : C.haze, 3.5)).join('') + board(372, 78, 200, 158, R(384, 90, 176, 134, 6, C.slate) + O(438, 158, 46, C.white) + O(438, 158, 32, C.yellow) + L('M438 158L458 134', C.ink, 6) + [0, 1, 2, 3, 4].map((i) => O(438 + 58 * Math.cos((200 + i * 35) * Math.PI / 180), 158 + 58 * Math.sin((200 + i * 35) * Math.PI / 180), 3, C.butter)).join('') + calm(504, 134, C.yellow, 3.5) + lines(506, 158, [42, 30], 14, C.haze)) +
    stand({ x: 322, hair: 'short', wear: 'kurta', top: C.yellow, bottom: C.ink, front: [[36, -126], [78, -152]] }) + plant(176, 352, 1.15, { kind: 'tall', pot: C.white }) + fly(620, 76, 0.6), { aw: 480 }),

  'therapy-person-centred': () => country(
    move(400, 360, shadow(0, 2, 160, 8) + P('M-150 -14C-110 -44 -50 -44 0 -18 50 -44 110 -44 150 -14V4C110 -26 50 -26 0 0 -50 -26 -110 -26 -150 4Z', C.white) + P('M-158 -6C-110 -30 -50 -26 0 2 50 -26 110 -30 158 -6V4C110 -18 50 -16 0 12 -50 -16 -110 -18 -158 4Z', C.ink) + L('M-120 -20Q-70 -38 -24 -20M24 -20Q70 -38 120 -20', C.stone, 2.5)) +
    lotus({ x: 372, base: 342, hair: 'braid', top: C.yellow, bottom: C.ink, front: [[26, -40], [44, -34]], held: L('M42 -36L66 -82', C.honey, 4) + P('M66 -82Q82 -104 74 -120 54 -106 66 -82Z', C.ink) }) + dotted('M470 250C510 200 470 160 530 130', C.ink, 3, 11) + fly(546, 116, 0.9) + [[470, 214], [500, 178]].map(([x, y]) => leaf(x, y, -40, 18, 7, C.honey)).join('') + tree(160, 340, 1.05) + cloud(260, 80, 0.8), { sun: [650, 130, 38] }),

  'therapy-supportive': () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + glow(O(600, 110, 130, 'url(#glow)')) + O(600, 110, 38, C.yellow) + cloud(210, 80, 0.85) + P('M0 262C120 230 260 250 400 272S680 280 800 250V400H0Z', C.wheat) + R(0, 306, 800, 94, 0, C.honey) + R(0, 306, 800, 8, 0, C.yellow) + L('M400 306C398 330 380 344 350 356M400 306C404 336 400 356 404 384M400 306C410 330 430 346 462 352M376 342L356 378M430 342L448 374', C.ink, 6) + tree(400, 310, 1.45) +
    stand({ x: 262, base: 312, hair: 'bun', wear: 'kurta', top: C.white, scarf: C.ink, bottom: C.slate, front: [[26, -104], [50, -102]], held: can(62, -96) }) + stand({ x: 524, base: 312, f: -1, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, skin: C.skin2, front: [[26, -102], [56, -98]] }) + fly(476, 120, 0.75)),

  /* ---------- assessments ---------- */
  'assess-personality': () => room(
    R(370, 70, 10, 282, 3, C.ink) + R(580, 70, 10, 282, 3, C.ink) + R(358, 74, 244, 12, 5, C.ink) + R(358, 250, 244, 12, 5, C.ink) + [...Array(18)].map((_, i) => R(389 + i * 11, 86, 2, 70, 0, C.stone)).join('') + R(384, 150, 192, 100, 3, C.white) + [0, 1, 2, 3].map((r) => P(`M384 ${168 + r * 22}${'l16 -12 16 12 '.repeat(6)}v9${'l-16 -12 -16 12 '.repeat(6)}Z`, [C.yellow, C.ink, C.honey, C.slate][r])).join('') +
    R(252, 300, 58, 10, 5, C.ink) + L('M262 310L256 352M300 310L306 352', C.ink, 4) + sit({ x: 280, seat: 300, lean: 5, hair: 'bun', wear: 'kurta', top: C.yellow, bottom: C.slate, scarf: C.white, front: [[34, -54], [92, -62]], back: [[34, -44], [92, -44]] }) + plant(164, 352, 1.15, { kind: 'tall' }) + fly(290, 110, 0.65)),

  'assess-adult-adhd': () => room(
    board(300, 70, 200, 104, [0, 1, 2, 3].map((i) => O(330 + i * 47, 122, 15, [C.yellow, C.soft, C.honey, C.ink][i])).join('') + L('M346 122H361M393 122H408M440 122H455', C.stone, 4) + lines(324, 148, [30], 1, C.mist)) + chair(240, B) + chair(560, B, { flip: true }) + desk(400, B, 230, 76) +
    sit({ x: 246, seat: 300, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, skin: C.skin2, front: [[28, -44], [62, -42]] }) + sit({ x: 554, seat: 300, f: -1, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.ink, held: notes(-1, -46), front: [[18, -44], [34, -44]] }) + [[330, C.yellow], [362, C.slate], [394, C.white], [426, C.honey]].map(([x, c], i) => R(x, 260 - (i % 2) * 3, 26, 9, 2, c)).join('') + plant(150, 352, 1.15, { kind: 'round' }) + plant(656, 352, 1.1, { kind: 'tall', pot: C.yellow })),

  'assess-child': () => room(
    frame(250, 92, 70, 58, P('M262 138L278 116 290 128 298 120 310 138Z', C.yellow)) + shelf(480, 132, 110) + rug(360, 364, 180, 17, C.yellow, 0.55) + E(372, 360, 120, 12, 'none', { stroke: C.stone, 'stroke-width': 4 }) + move(356, 356, [[0, C.ink], [44, C.yellow], [86, C.slate]].map(([x, c], i) => R(x - 18, -28, 36, 20, 4, c) + O(x - 9, -5, 6, C.ink) + O(x + 9, -5, 6, C.ink) + (i ? '' : R(x - 16, -42, 14, 15, 3, c) + R(x + 4, -38, 8, 11, 2, C.honey))).join('')) +
    lotus({ x: 268, base: 362, s: 0.72, headScale: 1.26, hair: 'tail', top: C.white, bottom: C.ink, front: [[28, -40], [70, -30]] }) + chair(560, B, { flip: true }) + sit({ x: 554, seat: 300, f: -1, hair: 'bun', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate, held: notes(-1), front: [[18, -36], [34, -28]] }) + plant(160, 352, 1.1, { kind: 'tall' })),

  'assess-iq': () => room(
    board(404, 66, 180, 148, [0, 1, 2].map((r) => [0, 1, 2].map((c) => { const x = 420 + c * 51, y = 80 + r * 41, k = (r + c) % 3; return R(x, y, 44, 34, 5, r === 2 && c === 2 ? C.white : C.deep, r === 2 && c === 2 ? { stroke: C.honey, 'stroke-width': 2.5, 'stroke-dasharray': '5 5' } : {}) + (r === 2 && c === 2 ? '' : k === 0 ? O(x + 22, y + 17, 9, C.yellow) : k === 1 ? R(x + 13, y + 8, 18, 18, 3, C.ink) : P(`M${x + 22} ${y + 7}l11 20h-22z`, C.honey)); }).join('')).join('')) +
    desk(430, B, 250, 76) + chair(270, B) + sit({ x: 278, seat: 300, lean: 4, hair: 'short', top: C.yellow, bottom: C.ink, skin: C.skin2, front: [[30, -46], [70, -52]], held: O(80, -56, 11, C.ink) }) + R(392, 244, 24, 24, 4, C.ink) + P('M440 268l14 -26 14 26z', C.honey) + O(496, 256, 12, C.yellow) + R(524, 250, 18, 18, 3, C.slate) + plant(158, 352, 1.15, { kind: 'tall', pot: C.white }) + fly(330, 106, 0.6)),

  'assess-projective': () => country(
    move(250, 110, P('M-60 22H50A20 20 0 0 0 52 -18 26 26 0 0 0 20 -30Q26 -62 14 -66T4 -32Q0 -60 -12 -62T-12 -28 -34 -20 -60 22Z', C.white)) + move(560, 96, P('M-80 10C-70 -24 -10 -34 30 -18 50 -10 62 -8 74 -26 90 -30 96 -16 84 -8 92 2 84 12 70 4 52 24 10 30 -30 28 -60 28 -84 24 -80 10Z', C.white) + O(-56, 4, 3, C.slate) + L('M-30 -28q-2 -14 -10 -18M-30 -28q4 -14 12 -16', C.white, 4)) + tree(140, 340, 1) +
    move(392, 352, shadow(0, 2, 96, 6) + L('M30 -10L74 -38 102 -4M26 -8L62 -30 84 -2', C.slate, 14) + L('M-44 -11H26', C.yellow, 30) + L('M-34 -16Q-52 -44 -70 -22M-28 -14Q-30 -50 -54 -66', C.yellow, 11) + O(-70, -20, 5.5, C.skin) + O(-56, -68, 5.5, C.skin) + O(-70, -14, 14, C.skin) + P('M-82 -22C-92 -4 -78 4 -66 2 -76 -4 -76 -16 -66 -26 -72 -28 -78 -28 -82 -22Z', C.hair)) + grass(280, 352) + grass(540, 350) + grass(620, 344) + fly(430, 200, 0.8), { sun: [400, 92, 34] }),

  'assess-ocd': () => country(
    [[230, 168, C.ink], [294, 206, C.slate], [358, 242, C.honey], [422, 276, C.yellow], [486, 308, C.white]].map(([x, y, c]) => step(x, y, 60, 360 - y, c)).join('') + dotted('M250 108C330 130 420 190 530 264', C.ink, 3.5, 12) + stand({ x: 390, base: 242, s: 0.94, stride: 12, hair: 'braid', wear: 'kurta', top: C.white, scarf: C.yellow, bottom: C.slate }) + plant(590, 352, 1, { pot: C.ink, kind: 'round', a: C.slate }) + tree(150, 344, 0.95) + fly(500, 170, 0.75), { sun: [610, 120, 40] }),

  'assess-scales': () => room(
    board(388, 58, 190, 250, [0, 1, 2, 3, 4].map((r) => lines(404, 86 + r * 42, [56], 1, C.mist, 6) + [0, 1, 2, 3].map((c) => O(486 + c * 24, 89 + r * 42, 8, c === [1, 0, 2, 1, 0][r] ? C.yellow : C.deep, { stroke: c === [1, 0, 2, 1, 0][r] ? C.honey : C.stone, 'stroke-width': 2 })).join('')).join('')) +
    stand({ x: 322, hair: 'short', wear: 'kurta', top: C.ink, bottom: C.slate, front: [[34, -112], [70, -128]], held: L('M40 -110L112 -146', C.yellow, 11) + L('M112 -146L124 -152', C.ink, 7) }) + stand({ x: 232, hair: 'bun', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, held: move(34, -104, clipboard(0, 0, 0.5, -8)), front: [[20, -102], [32, -98]] }) + plant(150, 352, 1.15, { kind: 'tall' })),

  'assess-neurocognitive': () => room(
    [0, 1, 2, 3].map((c) => [0, 1, 2].map((r) => { const x = 360 + c * 58, y = 70 + r * 66, k = [0, 1, 2, 0, 3, 2, 1, 3, 4, 4, 5, 5][(c * 3 + r)], open = (c + r) % 2 === 0; return R(x, y, 50, 58, 7, open ? C.white : C.ink) + (open ? (k === 0 ? O(x + 25, y + 29, 12, C.yellow) : k === 1 ? leaf(x + 14, y + 42, -50, 34, 12, C.slate) : k === 2 ? heart(x + 25, y + 32, 1, C.honey) : k === 3 ? house(x + 25, y + 44, 28) : k === 4 ? sparkle(x + 25, y + 29, 14) : cup(x + 24, y + 40, 1, C.yellow, false)) : R(x + 10, y + 12, 30, 34, 4, C.slate)); }).join('')).join('') +
    stand({ x: 300, hair: 'bun', hairColor: C.grey, wear: 'saree', top: C.yellow, scarf: C.ink, front: [[30, -118], [64, -130]] }) + stand({ x: 218, hair: 'short', wear: 'coat', top: C.slate, skin: C.skin2, held: move(34, -104, clipboard(0, 0, 0.5, -8)), front: [[20, -102], [32, -98]] }) + plant(144, 352, 1.1, { kind: 'round' }), { aw: 480 }),

  /* ---------- treatment cards ---------- */
  'care-medicine': () => room(
    win(250, 196, 110, 130) + beam(196, 206, 110, 60, 70) + desk(410, B, 360, 80) + board(470, 76, 120, 104, R(475, 81, 110, 20, 4, C.yellow) + [0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (r * 5 + c < 8 ? tick(489 + c * 21, 118 + r * 20, 0.65, C.honey, 2.8) : O(489 + c * 21, 118 + r * 20, 2.5, C.stone))).join('')).join('')) +
    move(370, 264, R(-84, -30, 168, 30, 6, C.slate) + [0, 1, 2, 3, 4, 5, 6].map((i) => R(-79 + i * 23, -26, 20, 22, 4, i < 3 ? C.mist : C.white) + (i < 3 ? '' : O(-69 + i * 23, -15, 4.5, C.yellow))).join('')) + move(490, 264, P('M-15 -46H15L12 0H-12Z', C.white) + P('M-13.500 -28H13.500L12 0H-12Z', C.mist)) + move(544, 264, R(-18, -46, 36, 46, 6, C.honey) + R(-18, -34, 36, 20, 0, C.white) + R(-15, -56, 30, 12, 4, C.ink)) + plant(660, 352, 1.15, { kind: 'tall' }) + fly(404, 150, 0.6)),

  'care-safe-medicine': () => room(
    desk(400, B, 240, 78) + chair(244, B) + chair(558, B, { flip: true }) + move(380, 266, R(-20, -54, 40, 54, 7, C.yellow) + R(-20, -40, 40, 24, 0, C.white) + lines(-13, -34, [26, 18], 9, C.mist, 4) + R(-16, -66, 32, 14, 4, C.ink)) + bob(P('M442 96C460 107 476 110 490 110 490 146 472 168 442 182 412 168 394 146 394 110 408 110 424 107 442 96Z', C.ink) + tick(442, 140, 2.4, C.yellow, 6)) +
    sit({ x: 250, seat: 300, hair: 'bun', wear: 'saree', top: C.slate, scarf: C.yellow, front: [[26, -44], [50, -40]] }) + sit({ x: 552, seat: 300, f: -1, wear: 'coat', top: C.yellow, hair: 'short', skin: C.skin2, front: [[30, -48], [78, -50]] }) + plant(150, 352, 1.15, { kind: 'round' }) + frame(230, 96, 60, 56, heart(260, 125, 0.95)), {}),

  'care-checks': () => room(
    win(300, 190, 110, 124) + monitor(404, B, 160) + chair(270, B) + desk(340, B, 60, 66, C.white) + sit({ x: 268, seat: 300, hair: 'short', top: C.yellow, bottom: C.ink, front: [[34, -46], [70, -54]], held: '' }) + R(306, 240, 24, 15, 4, C.ink) + stand({ x: 506, f: -1, wear: 'coat', top: C.slate, hair: 'bun', front: [[20, -104], [36, -100]], held: move(-38, -104, clipboard(0, 0, 0.5, 6)) }) + plant(158, 352, 1.15, { kind: 'tall', pot: C.yellow }) + frame(560, 96, 60, 74, heart(590, 134, 1.1, C.honey)) + plant(640, 352, 1.05, { kind: 'round' })),

  'care-assessment': () => room(
    win(400, 180, 120, 124) + beam(340, 190, 120, 10, 74) + chair(242, B) + chair(560, B, { flip: true }) + desk(400, B, 230, 78) + sit({ x: 248, seat: 300, hair: 'braid', wear: 'kurta', top: C.ink, scarf: C.yellow, bottom: C.slate, front: [[26, -42], [52, -40]] }) + sit({ x: 554, seat: 300, f: -1, wear: 'coat', top: C.yellow, hair: 'short', skin: C.skin2, front: [[28, -44], [62, -42]], held: L('M-60 -42L-74 -56', C.ink, 4) }) +
    move(440, 264, R(-38, -5, 76, 6, 2, C.white) + lines(-30, -9, [40], 1, C.stone, 3)) + cup(352, 267, 0.8, C.white) + plant(148, 352, 1.15, { kind: 'round', pot: C.yellow }) + frame(578, 104, 56, 66, sparkle(606, 137, 13)) + fly(478, 86, 0.55)),

  'care-family': () => room(
    frame(240, 96, 62, 54, heart(271, 124, 0.95)) + shelf(500, 130, 110) + rug(400, 362, 210) + R(244, 304, 46, 9, 4, C.ink) + R(510, 304, 46, 9, 4, C.ink) + L('M252 312L247 352M282 312L287 352M518 312L513 352M548 312L553 352', C.ink, 4) + stand({ x: 400, hair: 'bun', wear: 'coat', top: C.yellow, back: [[-22, -112], [-40, -118]], front: [[24, -112], [42, -118]] }) +
    shadow(400, 356, 70, 6) + L('M400 290V354M378 354H422', C.ink, 5) + E(400, 288, 92, 14, C.honey) + E(400, 285, 92, 13, C.yellow) + cup(366, 286, 0.7, C.white) + cup(440, 286, 0.7, C.ink, false) + sit({ x: 268, seat: 303, drop: 50, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.white, bottom: C.ink }) + sit({ x: 534, seat: 303, drop: 50, f: -1, hair: 'braid', wear: 'kurta', top: C.slate, scarf: C.yellow, bottom: C.ink }) + plant(150, 352, 1.15, { kind: 'tall', pot: C.yellow })),

  'care-school': () => country(
    move(430, 340, shadow(0, 2, 130, 7) + R(-120, -84, 240, 84, 4, C.white) + P('M-130 -82L-90 -116H90L130 -82Z', C.ink) + R(-34, -124, 68, 124, 4, C.white) + P('M-42 -122L0 -158 42 -122Z', C.ink) + O(0, -100, 13, C.yellow) + L('M0 -100V-108M0 -100H6', C.ink, 2.5) + P(archPath(0, 0, 34, 56), C.yellow) + [-104, -68, 50, 86].map((x) => R(x, -60, 22, 28, 3, C.butter)).join('') + L('M0 -158V-186', C.ink, 3) + P('M1 -186L28 -178 1 -168Z', C.honey)) + tree(660, 342, 1) +
    stand({ x: 226, base: 362, hair: 'bun', wear: 'saree', top: C.yellow, scarf: C.ink, front: [[20, -100], [34, -84]] }) + child({ x: 282, base: 362, hair: 'tail', top: C.white, bottom: C.ink, wear: 'dress', back: [[-18, -108], [-34, -124]], over: R(-24, -124, 14, 40, 5, C.honey) }) + stand({ x: 354, base: 364, s: 0.92, f: -1, hair: 'short', wear: 'kurta', top: C.slate, bottom: C.ink, front: [[22, -116], [34, -138]] }) + cloud(230, 76, 0.8) + fly(560, 160, 0.7), { sun: [620, 100, 36] }),

  'care-play': () => room(
    R(240, 108, 120, 94, 5, C.white) + L('M262 202L246 352M338 202L354 352M300 202V330', C.ink, 4.5) + R(234, 200, 132, 8, 3, C.ink) + O(272, 138, 12, C.yellow) + P('M252 190L286 154 306 174 322 160 348 190Z', C.slate) + rug(430, 364, 190, 16, C.yellow, 0.55) + child({ x: 384, base: 358, f: -1, s: 0.66, hair: 'tail', wear: 'dress', top: C.ink, bottom: C.slate, front: [[26, -124], [50, -142]], held: L('M-50 -142L-70 -152', C.honey, 5) }) +
    lotus({ x: 520, base: 362, f: -1, hair: 'braid', top: C.white, scarf: C.ink, bottom: C.slate }) + O(446, 344, 17, C.yellow) + L('M431 338Q446 350 461 338', C.white, 4) + R(578, 330, 26, 26, 4, C.ink) + R(606, 330, 26, 26, 4, C.honey) + P('M580 328l12 -20 12 20z', C.yellow) + shelf(480, 132, 110) + plant(160, 352, 1.1, { kind: 'round' })),

  'care-work': () => country(
    move(450, 344, shadow(0, 2, 120, 7) + R(-104, -126, 208, 126, 5, C.white) + R(-110, -140, 220, 18, 5, C.ink) + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => P(`M${-110 + i * 27.500} -122h27.500v20a13.750 13.750 0 0 1 -27.500 0z`, i % 2 ? C.white : C.yellow)).join('') + R(-88, -76, 92, 52, 4, C.butter) + R(-94, -24, 104, 8, 3, C.ink) + [[-76, C.ink], [-56, C.honey], [-36, C.slate], [-16, C.yellow]].map(([x, c]) => O(x, -32, 8, c)).join('') + R(32, -80, 46, 80, 4, C.yellow) + O(40, -40, 3, C.ink)) +
    stand({ x: 296, base: 362, stride: 9, hair: 'short', top: C.ink, bottom: C.slate, skin: C.skin2, back: [[-12, -100], [-10, -78]], over: R(-28, -72, 34, 28, 5, C.honey) + L('M-18 -72v-6h14v6', C.ink, 3) }) + stand({ x: 232, base: 360, hair: 'bun', wear: 'saree', top: C.white, scarf: C.yellow, front: [[22, -122], [34, -144]] }) + tree(140, 342, 1) + cloud(260, 80, 0.8) + fly(340, 150, 0.7), { sun: [610, 110, 38] }),

  'care-relapse': () => room(
    board(330, 66, 250, 168, draw('M352 208C380 160 404 214 436 172S500 128 556 92', C.ink, 4) + [[384, 188], [436, 172], [496, 136]].map(([x, y]) => O(x, y, 8, C.yellow, { stroke: C.ink, 'stroke-width': 3 })).join('') + L('M556 92V74', C.ink, 3) + P('M557 72L578 79 557 87Z', C.honey) + P('M470 96C474 82 482 74 494 74S514 82 518 96Z', C.yellow) + L('M494 96V112q0 6 -6 5', C.ink, 2.5) + lines(350, 88, [60, 44], 13, C.mist)) +
    stand({ x: 284, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.slate, front: [[34, -120], [74, -130]], held: L('M72 -130L86 -138', C.ink, 4) }) + stand({ x: 610, f: -1, hair: 'short', wear: 'coat', top: C.slate, front: [[18, -102], [30, -98]] }) + plant(170, 352, 1.2, { kind: 'round' }), { aw: 480 }),

  'care-sleep': () => nightRoom(
    win(296, 204, 116, 146, 'night', C.slate) + bed(430, 354, { w: 250, blanket: C.yellow, head: C.slate, sleeper: false }) + R(230, 296, 54, 58, 5, C.slate) + move(257, 296, L('M0 0V-26', C.haze, 4) + P('M-18 -24L-10 -50H10L18 -24Z', C.yellow)) + glow(O(257, 266, 70, 'url(#glow)')) + R(580, 292, 44, 62, 5, C.slate) + move(602, 292, P('M-18 -10H18Q16 0 12 0H-12Q-16 0 -18 -10Z', C.white) + R(-7, -24, 14, 22, 3, C.haze)) +
    stand({ x: 340, base: 358, f: -1, hair: 'long', top: C.white, bottom: C.haze, shoes: C.mist, front: [[26, -100], [62, -84]], back: [[-10, -100], [-16, -80]], over: R(6, -90, 20, 26, 3, C.honey) }) + sparkle(500, 120, 8) + sparkle(560, 170, 5)),

  'care-breathing': () => country(
    G(O(400, 250, 150, C.white, { opacity: 0.32 }) + O(400, 250, 112, C.white, { opacity: 0.42 }) + O(400, 250, 76, C.white, { opacity: 0.55 }), { class: 'a-glow' }) + rug(400, 360, 76, 10, C.honey, 0.5) + lotus({ x: 400, base: 358, s: 1.12, hair: 'braid', top: C.ink, bottom: C.slate }) + draw('M90 210q22 -26 44 0t44 0 44 0', C.ink, 3.5) + draw('M578 210q22 -26 44 0t44 0 44 0', C.ink, 3.5) + poplar(150, 334, 50) + poplar(650, 332, 56) + fly(400, 128, 0.85, { rot: 0 }), { sun: [400, 110, 0.1] }),

  'care-grounding': () => svg(
    R(0, 0, 800, 400, 0, 'url(#sky)') + glow(O(230, 110, 130, 'url(#glow)')) + O(230, 110, 36, C.yellow) + P('M0 250C140 220 260 236 400 258S680 268 800 236V400H0Z', C.wheat) + R(0, 300, 800, 100, 0, C.honey) + R(0, 300, 800, 8, 0, C.yellow) + P('M430 302C436 250 436 210 430 170H476C470 210 472 252 486 302Z', C.ink) + L('M452 300C440 330 410 340 380 350M456 300C460 336 452 360 456 388M462 300C480 330 510 336 540 344M418 336L396 376M498 332L520 374', C.ink, 8) + `<g class="a-sway">${O(400, 150, 54, C.ink)}${O(506, 146, 56, C.slate)}${O(454, 96, 66, C.ink)}${O(452, 160, 46, C.slate)}</g>` +
    stand({ x: 340, base: 306, hair: 'short', wear: 'kurta', top: C.white, bottom: C.slate, shoes: null, front: [[36, -118], [84, -126]] }) + cloud(620, 84, 0.85) + fly(590, 190, 0.8) + grass(250, 304, C.ink) + grass(600, 304, C.ink)),

  'care-progress': () => room(
    board(340, 66, 230, 170, [0, 1, 2, 3].map((i) => R(360, 92 + i * 34, 190, 2, 1, C.deep)).join('') + [0, 1, 2, 3, 4].map((i) => R(366 + i * 42, 206, 20, 8, 3, i === 4 ? C.yellow : C.mist)).join('') + draw('M376 150C392 120 404 176 418 160S446 124 460 138 488 170 502 150 530 132 544 142', C.ink, 4) + [[376, 150], [418, 160], [460, 138], [502, 150], [544, 142]].map(([x, y]) => O(x, y, 7, C.yellow, { stroke: C.ink, 'stroke-width': 3 })).join('')) +
    stand({ x: 290, wear: 'coat', top: C.yellow, hair: 'bun', front: [[32, -120], [66, -134]] }) + stand({ x: 218, hair: 'short', hairColor: C.grey, wear: 'kurta', top: C.slate, bottom: C.ink, skin: C.skin2 }) + plant(636, 352, 1.2, { kind: 'tall', pot: C.yellow }) + plant(140, 352, 1.05, { kind: 'round' }) + fly(596, 60, 0.55), { aw: 480 }),

  'care-limits': () => room(
    move(400, 204, R(-62, -132, 124, 252, 18, C.ink) + R(-52, -116, 104, 220, 8, C.soft) + R(-22, -126, 44, 5, 2.5, C.slate) + O(0, -52, 34, C.yellow) + R(-15, -56, 30, 24, 5, C.ink) + L('M-9 -56v-7a9 9 0 0 1 18 0v7', C.ink, 4) + [0, 1, 2].map((i) => R(-38, 8 + i * 28, 34, 6, 3, C.stone) + R(6, 2 + i * 28, 32, 17, 8.500, i === 1 ? C.stone : C.honey) + O(i === 1 ? 15 : 29, 10.500 + i * 28, 6, C.white)).join('')) +
    stand({ x: 262, hair: 'short', top: C.yellow, bottom: C.ink, front: [[34, -108], [70, -104]] }) + stand({ x: 540, f: -1, hair: 'bun', wear: 'saree', top: C.slate, scarf: C.yellow }) + plant(158, 352, 1.15, { kind: 'tall' }) + plant(640, 352, 1.1, { kind: 'round', pot: C.yellow })),

  'care-review': () => room(
    board(392, 70, 180, 156, R(397, 75, 170, 24, 4, C.ink) + [0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => R(410 + c * 30, 110 + r * 27, 21, 19, 4, [C.deep, C.butter, C.yellow, C.deep, C.soft][(r * 2 + c) % 5])).join('')).join('')) + bob(O(520, 178, 42, C.white, { opacity: 0.55 }) + O(520, 178, 42, 'none', { stroke: C.ink, 'stroke-width': 8 }) + L('M550 210L582 244', C.honey, 13)) +
    desk(360, B, 220, 76) + chair(230, B) + sit({ x: 238, seat: 300, hair: 'braid', wear: 'kurta', top: C.yellow, scarf: C.white, bottom: C.ink, front: [[28, -44], [62, -42]], held: L('M60 -42L74 -56', C.ink, 4) }) + P('M290 268L330 261 370 268V262L330 253 290 262Z', C.white) + cup(424, 269, 0.75, C.ink) + plant(650, 352, 1.15, { kind: 'tall' }) + fly(310, 110, 0.6)),

  'care-group': () => room(
    win(400, 170, 130, 114) + rug(400, 362, 220, 18) + [[236, 1, 'short', C.white, C.slate, null, 'tee'], [318, 1, 'bun', C.yellow, C.ink, C.white, 'kurta'], [486, -1, 'short', C.ink, C.slate, null, 'tee'], [568, -1, 'braid', C.white, C.ink, C.yellow, 'kurta']].map(([x, f, h, t, b, sc, w]) => R(x - 24, 304, 48, 9, 4, C.slate) + L(`M${x - 15} 312L${x - 20} 354M${x + 15} 312L${x + 20} 354`, C.slate, 4) + sit({ x, seat: 303, drop: 52, s: 0.95, f, hair: h, top: t, bottom: b, scarf: sc, wear: w })).join('') +
    sideTable(402, 356, 44) + plant(402, 307, 0.62, { pot: C.yellow, kind: 'round' }) + bubble(250, 128, 76, 46, C.white, 'l', heart(288, 151, 0.95)) + bubble(474, 128, 76, 46, C.ink, 'r', calm(488, 152, C.yellow, 3)) + plant(140, 352, 1.15, { kind: 'tall', pot: C.white })),
};
