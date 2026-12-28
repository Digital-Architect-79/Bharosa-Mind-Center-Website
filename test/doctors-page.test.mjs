// The building on /doctors/ (W-04). `pnpm test` (node:test, no Astro needed): the choices match real profiles, every choice
// has its rules in the stylesheet, the greetings differ, and every cut-out is of the photo we have now.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, it } from 'node:test';
import { concerns, nameList, worksWith } from '../src/lib/concerns.ts';
import { cutFrom } from '../src/lib/cutouts-from.ts';
import { greetings } from '../src/lib/greetings.ts';

const read = (rel) => readFileSync(new URL(rel, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const doctor = (d) => ({ id: 'x', data: { focus: [], focusAreas: [], therapies: [], assessments: [], ...d } });
const none = new Set();

describe('who works with what', () => {
  it('reads focus, profile areas, therapies and assessments', () => {
    assert.deepEqual(worksWith(doctor({ focus: ['Sleep problems'] }), none), ['sleep']);
    assert.deepEqual(worksWith(doctor({ focusAreas: [{ title: 'Bipolar disorder' }] }), none), ['bipolar']);
    assert.deepEqual(worksWith(doctor({ therapies: [{ name: 'CBT for psychosis (CBTp-informed)' }] }), none), ['psychosis']);
    assert.deepEqual(worksWith(doctor({ assessments: [{ name: 'Child autism and ADHD' }] }), none), ['adhd', 'child']);
  });

  it('counts a service page that lists the doctor', () => {
    assert.deepEqual(worksWith(doctor({}), new Set(['ocd', 'ect'])), ['ocd']);
  });

  it('claims nothing a profile does not say', () => {
    assert.deepEqual(worksWith(doctor({ focus: ['Stress at work', 'Consultation'] }), none), []);
    assert.deepEqual(worksWith(doctor({ assessments: [{ name: 'Neurocognitive screening' }] }), none), []);
  });

  it('splits two concerns named together', () => {
    assert.deepEqual(worksWith(doctor({ focus: ['Depression & anxiety', 'Trauma & grief'] }), none), ['mood', 'worry', 'trauma']);
    assert.deepEqual(worksWith(doctor({ focusAreas: [{ title: 'Mood, anxiety and OCD' }] }), none), ['mood', 'worry', 'ocd']);
  });

  it('every concern names a service page that exists, and has its rules in house.css', () => {
    const css = read('../src/components/doctors/house.css');
    // The services page fails the build when a page is missing from this list, so it is complete (Sanity has more than the Markdown).
    const pages = new Set([...read('../src/components/services/catalogue.ts').matchAll(/slug: '([a-z0-9-]+)'/g)].map((m) => m[1]));
    assert.equal(new Set(concerns.map((c) => c.id)).size, concerns.length, 'ids are unique');
    for (const { id, service } of concerns) {
      assert.ok(pages.has(service), `${id}: no service page "${service}"`);
      assert.ok(css.includes(`.house:has([value='${id}']:checked) .answer > [data-for='${id}']`), `${id}: its answer never shows`);
      assert.ok(css.includes(`.house:has([value='${id}']:checked) .bay[data-works]:not([data-works~='${id}'])`), `${id}: the other windows stay lit`);
    }
  });

  it('writes names as a sentence', () => {
    assert.equal(nameList(['A']), 'A');
    assert.equal(nameList(['A', 'B']), 'A and B');
    assert.equal(nameList(['A', 'B', 'C']), 'A, B and C');
  });
});

describe('greetings', () => {
  const open = (people) => greetings(people).map((g) => g[0]?.lang);

  it('opens each window in a different language, the rarest first', () => {
    assert.deepEqual(open([['English', 'Telugu', 'Hindi'], ['English', 'Hindi', 'Telugu', 'Kannada'], ['English', 'Telugu', 'Hindi']]), ['te', 'kn', 'hi']);
  });

  it('says hello in every language the person speaks, once', () => {
    const [g] = greetings([['English', 'Hindi', 'Telugu', 'Kannada']]);
    assert.equal(g.length, 4);
    assert.equal(new Set(g.map((x) => x.lang)).size, 4);
  });

  it('copes with one language, an unknown one, or none', () => {
    assert.deepEqual(open([['English'], ['Klingon'], []]), ['en', undefined, undefined]);
  });
});

describe('cut-outs', () => {
  const list = (rel) => readdirSync(new URL(rel, import.meta.url)).filter((f) => /\.\w+$/.test(f));
  const bare = (f) => f.replace(/\.\w+$/, '');
  const cuts = ['doctors', 'team'].flatMap((d) => list(`../src/assets/${d}/cutouts/`).map((f) => ({ dir: d, name: bare(f) })));

  it('each names the photo it was made from', () => {
    assert.deepEqual(cuts.map((c) => c.name).sort(), Object.keys(cutFrom).sort());
  });

  // If this fails, the photo was replaced: make a new cut-out, or delete the old one and the page shows the photo as it is.
  it('are of the photo we have now, not of an older one', () => {
    for (const { dir, name } of cuts) {
      const photo = list(`../src/assets/${dir}/`).find((f) => bare(f) === name);
      assert.ok(photo, `the photo of cutouts/${name}.webp is gone from src/assets/${dir}`);
      const sha1 = createHash('sha1').update(readFileSync(new URL(`../src/assets/${dir}/${photo}`, import.meta.url))).digest('hex');
      assert.equal(sha1, cutFrom[name], `${photo} is not the photo its cut-out was made from`);
    }
  });

  it('cover everyone listed at LB Nagar', () => {
    const used = [...read('../src/lib/lb-nagar-team.ts').matchAll(/@\/assets\/team\/([a-z0-9-]+)\.webp/g)].map((m) => m[1]);
    assert.ok(used.length >= 8, 'found the team photos');
    for (const n of used) assert.ok(cutFrom[n], `no cut-out for "${n}"`);
  });
});
