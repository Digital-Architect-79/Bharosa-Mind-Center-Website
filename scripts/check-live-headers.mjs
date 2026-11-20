#!/usr/bin/env node
// Post-deploy check: the live site must not tell search engines to stay away.
//
// Why: the HTML says `index, follow`, but an `X-Robots-Tag: noindex` HTTP header from CloudFront overrides it. That
// header was left on after the domain went live (pre-launch `website_noindex` in the platform's infra/prod.tfvars),
// and Google Search Console reported every page as "Excluded by 'noindex' tag". The build cannot see CDN headers, so
// this runs against the live URLs after each deploy and fails the job if the header (or a robots.txt block) is back.
//
// Usage: node scripts/check-live-headers.mjs https://www.bharosamindcenter.com
// Paths checked: home, robots.txt, sitemap, and one page of each kind from the built sitemap when dist/ exists.
import { readFileSync, existsSync } from 'node:fs';

const base = (process.argv[2] || process.env.PUBLIC_SITE_URL || '').replace(/\/$/, '');
if (!base) {
  console.error('Usage: check-live-headers.mjs <site url>');
  process.exit(2);
}

const paths = new Set(['/', '/robots.txt', '/sitemap-index.xml', '/blog/', '/services/', '/doctors/', '/contact/']);
// Add one URL per top-level section from the built sitemap, so new kinds of pages are covered too.
const sitemap = 'dist/sitemap-0.xml';
if (existsSync(sitemap)) {
  const seen = new Set();
  for (const [, loc] of readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const p = new URL(loc).pathname;
    const section = p.split('/')[1] || '';
    if (!seen.has(section)) {
      seen.add(section);
      paths.add(p);
    }
  }
}

const errors = [];
for (const p of paths) {
  const url = base + p;
  let res;
  try {
    res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'site-header-check' } });
  } catch (e) {
    errors.push(`${p}: request failed (${e.message})`);
    continue;
  }
  if (res.status !== 200) errors.push(`${p}: HTTP ${res.status} (expected 200)`);
  const robots = res.headers.get('x-robots-tag') || '';
  if (/noindex|nofollow|none/i.test(robots)) errors.push(`${p}: X-Robots-Tag "${robots}" blocks search engines`);
  if (p === '/robots.txt' && res.status === 200) {
    const body = await res.text();
    if (/^\s*Disallow:\s*\/\s*$/im.test(body)) errors.push('/robots.txt: "Disallow: /" blocks the whole site');
  }
}

if (errors.length) {
  console.error(`Live site ${base} is hidden from search engines:\n  - ${errors.join('\n  - ')}`);
  console.error(
    '\nFix: in the platform infra, set website_noindex = false in infra/prod.tfvars and terraform apply ' +
      '(removes the CloudFront X-Robots-Tag header). Then re-run Google Search Console "Validate fix".',
  );
  process.exit(1);
}
console.log(`Live headers OK: ${paths.size} URLs on ${base} are indexable.`);
