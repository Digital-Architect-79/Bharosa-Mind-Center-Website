// Illustrations in src/assets/art (owner approved 2026-12-18). `pnpm test` (node:test, no Astro needed).
// Every drawing must be a plain, safe SVG on the cover grid, and every service and named spot must have its drawing.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, it } from 'node:test';

const dir = new URL('../src/assets/art/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.svg'));
const names = new Set(files.map((f) => f.slice(0, -4)));
const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8');

describe('illustrations', () => {
  it('are plain SVG on the 2000 × 1000 cover grid, with nothing the security policy would block', () => {
    assert.ok(files.length >= 60, `expected at least 60 drawings, found ${files.length}`);
    for (const f of files) {
      const svg = readFileSync(new URL(f, dir), 'utf8');
      assert.match(svg, /^<svg [^>]*viewBox="0 0 2000 1000"/, `${f}: viewBox`);
      assert.match(svg, /aria-hidden="true"/, `${f}: aria-hidden`);
      for (const bad of [/<script/i, /<style/i, /\sstyle=/i, /<image/i, /href=/i, /<text/i, /<foreignObject/i]) {
        assert.doesNotMatch(svg, bad, `${f}: ${bad}`);
      }
      assert.ok(svg.length < 12_000, `${f}: ${svg.length} bytes, keep drawings small`);
    }
  });

  it('cover every service listed on /services/', () => {
    const slugs = [...read('../src/components/services/catalogue.ts').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]);
    assert.ok(slugs.length >= 30, 'found the catalogue slugs');
    for (const s of new Set(slugs)) assert.ok(names.has(s), `no drawing for service "${s}"`);
  });

  it('exist for every name the pages ask for', () => {
    const src = read('../src/lib/art.ts');
    const maps = src.slice(src.indexOf('PAGE_ART')).match(/'([a-z0-9-]+)'(?=[,\s\]])|: '([a-z0-9-]+)'/g) ?? [];
    const wanted = new Set(maps.map((m) => m.replace(/^: /, '').replaceAll("'", '')));
    // Names written directly in components and pages.
    const used = ['home-care', 'psychiatry-consultation', 'step-call', 'step-card', 'step-plan', 'alcohol-and-drugs', 'faqs', 'services-hub',
      'news', 'contact-hero', 'first-visit-bag', 'internship', 'about-tree', 'emergency-psychiatry', 'location', 'long-stay', 'routine',
      'quiet-days', 'privacy', 'terms', 'refund', 'not-found', 'success', 'day-care'];
    for (const n of [...wanted, ...used]) assert.ok(names.has(n), `no drawing named "${n}"`);
  });
});
