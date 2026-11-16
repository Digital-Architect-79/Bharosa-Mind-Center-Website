#!/usr/bin/env node
// Saves a cover for every home-page video (src/content/videos/*.md with a `youtube:` link) that has none yet:
// a frame from the video itself (YouTube's mid-video frame, never the uploaded thumbnail, which can carry stock
// or generated images; CLAUDE.md rule 3), cropped to the picture area and to the 4:5 card, as
// src/assets/videos/<video id>.jpg. Commit the files; the build does not reach YouTube.
// Usage: pnpm videos:frames            (only missing frames)
//        pnpm videos:frames --force    (fetch all again)
// Look at each saved frame before committing; to use a different one, replace the file or set `cover` in the entry.
import { readdir, readFile, mkdir, access } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const CONTENT = fileURLToPath(new URL('../src/content/videos/', import.meta.url));
const OUT = fileURLToPath(new URL('../src/assets/videos/', import.meta.url));
const force = process.argv.includes('--force');
const WIDTH = 960;
const HEIGHT = 1200; // 4:5, the card shape

const ID = /(?:shorts\/|watch\?v=|youtu\.be\/|embed\/|^)([\w-]{11})(?:[?&/#]|$)/;

/** Longest run of indexes whose value is darker than near-white (the picture between the channel's white bands). */
function band(values) {
  let best = [0, values.length];
  let bestLen = 0;
  let start = -1;
  values.forEach((v, i) => {
    const dark = v < 235;
    if (dark && start < 0) start = i;
    if ((!dark || i === values.length - 1) && start >= 0) {
      const end = dark ? i + 1 : i;
      if (end - start > bestLen) [best, bestLen] = [[start, end], end - start];
      start = -1;
    }
  });
  const [start0, end0] = bestLen > values.length * 0.3 ? best : [0, values.length];
  const inset = Math.round((end0 - start0) * 0.015); // skip the soft edge next to a white band
  return [start0 + inset, end0 - inset];
}

async function frame(id) {
  for (const name of ['oar2', 'hq2']) {
    const res = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`);
    if (res.ok) return Buffer.from(await res.arrayBuffer());
  }
  throw new Error(`no frame found for ${id}`);
}

async function crop(buffer) {
  const img = sharp(buffer);
  const { width, height } = await img.metadata();
  // Mean brightness of every row and every column.
  const rows = await sharp(buffer).greyscale().resize(1, height, { fit: 'fill' }).raw().toBuffer();
  const cols = await sharp(buffer).greyscale().resize(width, 1, { fit: 'fill' }).raw().toBuffer();
  const [top, bottom] = band([...rows]);
  const [left, right] = band([...cols]);
  // Largest 4:5 window inside the picture area, centred.
  let w = right - left;
  let h = bottom - top;
  if (w / h > WIDTH / HEIGHT) w = Math.round((h * WIDTH) / HEIGHT);
  else h = Math.round((w * HEIGHT) / WIDTH);
  const x = Math.round(left + (right - left - w) / 2);
  const y = Math.round(top + (bottom - top - h) / 2);
  return img.extract({ left: x, top: y, width: w, height: h }).resize(WIDTH, HEIGHT).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

await mkdir(OUT, { recursive: true });
let saved = 0;
for (const file of (await readdir(CONTENT)).filter((f) => f.endsWith('.md')).sort()) {
  const link = (await readFile(join(CONTENT, file), 'utf8')).match(/^youtube:\s*["']?([^"'\s#]+)/m)?.[1];
  const id = link?.match(ID)?.[1];
  if (!id) continue;
  const out = join(OUT, `${id}.jpg`);
  if (!force && (await access(out).then(() => true, () => false))) continue;
  await sharp(await crop(await frame(id))).toFile(out);
  console.log(`${file}: saved src/assets/videos/${id}.jpg`);
  saved++;
}
console.log(saved ? `${saved} frame(s) saved. Check them, then commit.` : 'All videos already have a frame.');
