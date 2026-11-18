#!/usr/bin/env node
// SEO score for an article Markdown file, using the same checks as the Studio "SEO" tab
// (studio/components/seoAnalysis.ts), so a draft can be scored before it is imported into Sanity.
// The duplicate focus keyword check needs the dataset, so it is not run here; check it in the Studio.
// Usage: node --experimental-strip-types scripts/seo-score.mjs src/content/posts/<slug>.md
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const root = new URL('../', import.meta.url);
const YAML = createRequire(new URL('studio/package.json', root))('yaml');
const { analyse } = await import(new URL('studio/components/seoAnalysis.ts', root).href);

const file = process.argv[2];
if (!file) {
  console.error('Usage: node --experimental-strip-types scripts/seo-score.mjs src/content/posts/<slug>.md');
  process.exit(1);
}
const [, fm, ...rest] = readFileSync(file, 'utf8').split(/^---$/m);
const data = YAML.parse(fm);
const slug = file.split('/').pop().replace(/\.md$/, '');
const { score, checks } = analyse({ ...data, body: rest.join('---'), slug: { current: slug } });

console.log(`SEO score ${score}/100`);
for (const c of checks) console.log(`${c.ok === true ? '✔' : c.ok === 'warn' ? '!' : '✘'} [${c.group}] ${c.label}`);
