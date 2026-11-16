#!/usr/bin/env node
// Fails when the built site still shows placeholder text (CLAUDE.md §17: "no placeholder text is visible in prod").
// Also fails while published medical text is not yet approved by the doctor (D-045): FAQs and articles with
// `medicalReview` other than `approved`, and service pages without a `reviewedOn` date.
// Run after `astro build`. Staging builds may set ALLOW_PLACEHOLDERS=1 to only report.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONTENT = fileURLToPath(new URL('../src/content/', import.meta.url));
const DIST = process.env.DIST ? join(process.cwd(), process.env.DIST) + '/' : fileURLToPath(new URL('../dist/', import.meta.url));
// A placeholder is a short bracketed note. The character class excludes brackets, braces and quotes so a pattern can
// never span JSON (such as FAQPage structured data, whose answer text may say "the front desk confirms …").
const NOTE = String.raw`[^\][{}"]{0,120}`;
const note = (inner) => new RegExp(String.raw`\[` + inner + String.raw`\]`, 'gi');
const PATTERNS = [
  note(`(?:confirm|PLACEHOLDER|FEE|PHONE|Building|landmark|Doctor name)${NOTE}`),
  note(`Draft${NOTE}`),
  note(`${NOTE}(?:awaiting|confirm|to be supplied)${NOTE}`),
  /Real photos of the property go here/gi, // Figma note on W-12 with no brackets
  /data-placeholder="image"/g,
];

/** Built pages plus the plain-text summaries (llms.txt) that repeat site facts. */
async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(p);
    else if (entry.name.endsWith('.html') || entry.name === 'llms.txt') yield p;
  }
}

/** Content files, including sub-folders such as faqs/hub/ (the FAQ hub, D-046). Paths relative to `dir`. */
async function mdFiles(dir, prefix = '') {
  const out = [];
  for (const entry of await readdir(join(dir, prefix), { withFileTypes: true })) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await mdFiles(dir, rel)));
    else if (entry.name.endsWith('.md')) out.push(rel);
  }
  return out.sort();
}

const hits = new Map();
for await (const file of htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  for (const re of PATTERNS) {
    for (const m of html.matchAll(re)) {
      const key = m[0] === 'data-placeholder="image"' ? 'image placeholder' : m[0];
      const rel = file.slice(DIST.length);
      hits.set(key, (hits.get(key) ?? new Set()).add(rel));
    }
  }
}

/** Front matter of a content file as raw text (no YAML parser needed for the keys read here). */
async function frontMatter(file) {
  const text = await readFile(file, 'utf8');
  return text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
}
/** `key: value` on its own line, quoted or not, optionally followed by a comment. */
const has = (fm, key, value) => new RegExp(`^${key}:\\s*["']?${value}["']?\\s*(#.*)?$`, 'm').test(fm);

/** Published entries whose medical text has not been approved. Drafts (`draft: true`) are not published. */
const pendingReview = [];
if (process.env.CONTENT_SOURCE === 'sanity') {
  // Content came from Sanity (docs/sanity.md): the build's loader wrote each entry's review state here.
  const CACHE = fileURLToPath(new URL('../.astro/sanity/', import.meta.url));
  const approved = {
    faqs: (e) => e.medicalReview === 'approved',
    posts: (e) => e.medicalReview === 'approved',
    services: (e) => !!e.reviewedOn,
  };
  for (const [dir, ok] of Object.entries(approved)) {
    const entries = JSON.parse(await readFile(join(CACHE, `review-${dir}.json`), 'utf8'));
    for (const e of entries) if (!e.draft && !ok(e)) pendingReview.push(e.path);
  }
} else for (const [dir, approved] of [
  ['faqs', (fm) => has(fm, 'medicalReview', 'approved')],
  ['posts', (fm) => has(fm, 'medicalReview', 'approved')],
  ['services', (fm) => /^reviewedOn:\s*\S/m.test(fm)],
]) {
  for (const name of await mdFiles(join(CONTENT, dir))) {
    const fm = await frontMatter(join(CONTENT, dir, name));
    if (has(fm, 'draft', 'true')) continue;
    if (!approved(fm)) pendingReview.push(`${dir}/${name}`);
  }
}

if (hits.size === 0 && pendingReview.length === 0) {
  console.log('No placeholders found. All medical text is approved.');
  process.exit(0);
}
if (hits.size) {
  console.log('Placeholders still visible:');
  for (const [k, files] of [...hits].sort()) console.log(`  ${k}  (${files.size} page${files.size > 1 ? 's' : ''})`);
}
if (pendingReview.length) {
  console.log(`Awaiting medical review (${pendingReview.length}; set medicalReview: approved, or reviewedOn for services):`);
  // Summarise the FAQ hub folder rather than listing 96 files.
  const hub = pendingReview.filter((f) => f.startsWith('faqs/hub/'));
  const where = process.env.CONTENT_SOURCE === 'sanity' ? 'Sanity: ' : 'src/content/';
  const ext = process.env.CONTENT_SOURCE === 'sanity' ? '' : '.md';
  for (const f of pendingReview.filter((f) => !f.startsWith('faqs/hub/'))) console.log(`  ${where}${f}`);
  if (hub.length) console.log(`  ${where}faqs/hub/*${ext} (${hub.length} FAQ hub answers)`);
}
process.exit(process.env.ALLOW_PLACEHOLDERS === '1' ? 0 : 1);
