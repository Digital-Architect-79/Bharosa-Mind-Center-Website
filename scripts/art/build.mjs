/**
 * `pnpm art`: draws every illustration and writes it to src/assets/art/<name>.svg.
 * The SVG files are committed, so the site build needs nothing from here. `test/art.test.mjs` fails if a file no
 * longer matches its scene.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { pages } from './pages.mjs';
import { practice } from './practice.mjs';
import { services } from './services.mjs';
import { wide } from './wide.mjs';

/** Every drawing by file name. A name used twice is a mistake. */
export const drawings = () => {
  const out = new Map();
  for (const set of [services, pages, practice, wide]) {
    for (const [name, scene] of Object.entries(set)) {
      if (out.has(name)) throw new Error(`Two illustrations are called "${name}"`);
      out.set(name, scene());
    }
  }
  return out;
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = fileURLToPath(new URL('../../src/assets/art/', import.meta.url));
  mkdirSync(dir, { recursive: true });
  const all = drawings();
  for (const f of readdirSync(dir)) if (f.endsWith('.svg') && !all.has(f.slice(0, -4))) rmSync(dir + f);
  let bytes = 0;
  for (const [name, svg] of all) { writeFileSync(`${dir}${name}.svg`, svg); bytes += svg.length; }
  console.log(`${all.size} illustrations, ${Math.round(bytes / 1024)} KB`);
}
