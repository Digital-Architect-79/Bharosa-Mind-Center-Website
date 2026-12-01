// Content guard (site audit, 2026-12-01): runs after `astro build` on dist/**/*.html.
// Fails on a visible placeholder ("[… confirm]", "[… to come]") or lorem ipsum; warns on phrases repeated too often on
// one page. Open values are hidden until the owner sends them (CLIENT_INPUTS.md), never shown in brackets.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'dist');

const FAIL = [
  /\[(?!\d)[^\]]*(confirm|to come|tbd|todo|N —|placeholder)[^\]]*\]/i,
  /lorem ipsum/i,
];

/** Phrase → most times it may appear on one page. */
const WARN_MAX_PER_PAGE = {
  'Medically reviewed by': 1,
  'Tele-MANAS': 0,
  unhurried: 1,
  'front desk': 3,
  'Ready when you are': 0,
  'Not sure this is the right page': 0,
  'Here is how': 0,
  'Here is what': 0,
  'Here is why': 0,
  'Plain-language': 0,
  'Short, plain': 0,
  'under one roof': 0,
  'Book online': 0,
  'fee shown when you book': 0,
};

async function* html(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* html(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

/** Visible text: scripts, styles, JSON-LD and tags removed; entities that matter here decoded. */
export function visibleText(page) {
  return page
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&#x27;|&rsquo;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/\s+/g, ' ');
}

const warnOnly = process.argv.includes('--quiet') ? false : true;
let errors = 0;
let warnings = 0;
for await (const file of html(root)) {
  const rel = path.relative(root, file).replace(/\\/g, '/');
  if (rel.startsWith('studio/')) continue;
  const text = visibleText(await readFile(file, 'utf8'));
  for (const re of FAIL) {
    const m = text.match(re);
    if (m) {
      console.error(`✗ ${rel}: ${m[0]}`);
      errors++;
    }
  }
  for (const [phrase, max] of Object.entries(WARN_MAX_PER_PAGE)) {
    const n = text.split(phrase).length - 1;
    if (n > max) {
      warnings++;
      if (warnOnly) console.warn(`! ${rel}: "${phrase}" ×${n} (max ${max})`);
    }
  }
  const dots = (text.match(/ · /g) ?? []).length;
  if (dots > 6) {
    warnings++;
    if (warnOnly) console.warn(`! ${rel}: middot ×${dots}`);
  }
}
console.log(`content-guard: ${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);
