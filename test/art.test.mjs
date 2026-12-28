// Illustrations in src/assets/art, drawn by `pnpm art` (scripts/art). `pnpm test` (node:test, no Astro needed).
// Every file must be a plain, safe SVG that matches its scene, and every service and named spot must have its drawing.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, it } from 'node:test';
import { drawings } from '../scripts/art/build.mjs';

const dir = new URL('../src/assets/art/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));
const names = new Set(files.map((f) => f.slice(0, -4)));
const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
/** Full-width artworks have their own size; everything else is on the 800 × 400 grid, so any crop of it works. */
const WIDE = new Set(['panorama', 'skyline', 'doctors-day', 'doctors-dusk', 'doctors-night']);

describe('illustrations', () => {
  it('match their scenes in scripts/art (run `pnpm art` after editing a scene; never edit the SVG)', () => {
    const drawn = drawings();
    assert.deepEqual([...names].sort(), [...drawn.keys()].sort());
    for (const [name, svg] of drawn) assert.equal(read(`../src/assets/art/${name}.svg`), svg, `${name}.svg is out of date`);
  });

  it('are plain SVG on the shared grid, with nothing the security policy would block', () => {
    for (const name of names) {
      const svg = read(`../src/assets/art/${name}.svg`);
      assert.match(svg, WIDE.has(name) ? /^<svg [^>]*viewBox="0 0 1440 \d+"/ : /^<svg [^>]*viewBox="0 0 800 400"/, `${name}: viewBox`);
      assert.match(svg, /aria-hidden="true"/, `${name}: aria-hidden`);
      for (const bad of [/<script/i, /<style/i, /\sstyle=/i, /<image/i, /href=/i, /<text/i, /<foreignObject/i, /\son\w+=/i, /NaN|undefined/]) {
        assert.doesNotMatch(svg, bad, `${name}: ${bad}`);
      }
      for (const [, id] of svg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(svg.includes(`id="${id}"`), `${name}: no gradient or clip "${id}"`);
      assert.ok(svg.length < (WIDE.has(name) ? 24_000 : 12_000), `${name}: ${svg.length} bytes, keep drawings small`);
    }
  });

  it('cover every service listed on /services/', () => {
    const slugs = [...read('../src/components/services/catalogue.ts').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
    assert.ok(slugs.length >= 30, 'found the catalogue slugs');
    for (const s of new Set(slugs)) assert.ok(names.has(s), `no drawing for service "${s}"`);
  });

  it('exist for every name the maps and pages ask for', () => {
    const maps = read('../src/lib/art.ts');
    const wanted = new Set([...maps.slice(maps.indexOf('categoryArt')).matchAll(/(?:[:,[]|\?\?) '([a-z0-9-]+)'/g)].map((m) => m[1]));
    assert.ok(wanted.size >= 60, `found the maps (${wanted.size} names)`);
    const walk = (rel) => readdirSync(new URL(rel, import.meta.url), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${rel}${e.name}/`) : e.name.endsWith('.astro') ? [`${rel}${e.name}`] : []));
    for (const f of walk('../src/')) {
      const src = read(f);
      for (const [, n] of src.matchAll(/<Art\b[^>]*?\sname="([a-z0-9-]+)"/g)) wanted.add(n);
      for (const [, n] of src.matchAll(/\bart(?:=|: )["']([a-z0-9-]+)["']/g)) wanted.add(n);
    }
    for (const n of wanted) assert.ok(names.has(n), `no drawing named "${n}"`);
  });
});
