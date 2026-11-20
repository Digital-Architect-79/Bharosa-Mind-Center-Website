#!/usr/bin/env node
// Build-time SEO and link checks over dist/ (D-047; SEO plan §7, §13). Run after `astro build`; fails on any error.
//   - every page: a <title>, a meta description and a self-referencing https canonical; one <h1>; meaningful alt
//     on every <img>; absolute share-image URLs
//   - titles and descriptions unique across pages
//   - every internal link resolves, including #fragments (a FAQ hub anchor that does not exist is a broken link)
//   - no orphan pages: every page is linked from at least one other page
//   - the sitemap lists exactly the indexable pages (noindex pages stay out)
//   - every page except home has a visible breadcrumb and BreadcrumbList JSON-LD
//   - redirects point at a real page (no chains, no 404) and stay out of the sitemap
//   - JSON-LD parses and has no ratings or reviews (NMC 2026)
//   - JavaScript per page under 50 KB gzipped (CLAUDE.md §10); the largest is reported
// Usage: node scripts/check-seo.mjs   (DIST=<dir> to check another output folder)
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const DIST = process.env.DIST ? join(process.cwd(), process.env.DIST) : fileURLToPath(new URL('../dist/', import.meta.url));
const JS_BUDGET = 50 * 1024;

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#x27;/g, "'");
const attr = (tag, name) => decode(tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'))?.[1] ?? '');

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

/** dist file → URL path ("/services/depression/"). */
const toPath = (file) => {
  const rel = file.slice(DIST.length).replace(/\\/g, '/').replace(/^\/?/, '/');
  return rel.endsWith('/index.html') ? rel.slice(0, -'index.html'.length) : rel;
};

const pages = new Map(); // path → { html, ids:Set }
const redirects = new Map(); // old path → target path (Studio "Redirect" documents, built as meta-refresh pages)
for await (const file of walk(DIST)) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(file, 'utf8');
  const refresh = html.match(/<meta http-equiv="refresh" content="\d+;\s*url=([^"]+)"/i);
  if (refresh) {
    redirects.set(toPath(file), new URL(decode(refresh[1]), 'https://x').pathname);
    continue;
  }
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => decode(m[1])));
  pages.set(toPath(file), { file, html, ids });
}

const errors = [];
const warn = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);

const isNoindex = (html) => /<meta name="robots" content="[^"]*noindex/i.test(html);
const is404 = (p) => p === '/404.html' || p === '/404/';

// ---- per-page checks ----
const titles = new Map();
const descriptions = new Map();
const inbound = new Map([...pages.keys()].map((p) => [p, new Set()]));
let linksChecked = 0;

for (const [path, { html }] of pages) {
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? '');
  const description = attr(html.match(/<meta name="description"[^>]*>/i)?.[0] ?? '', 'content').trim();
  const canonical = html.match(/<link rel="canonical"[^>]*>/i);
  if (!title) err(path, 'missing <title>');
  if (!description) err(path, 'missing meta description');
  if (!canonical && !is404(path)) err(path, 'missing canonical link');
  // Canonical must point at this exact page; anything else shows in Search Console as "Alternate page" or
  // "Duplicate, Google chose different canonical" and the page drops out of the index.
  if (canonical && !is404(path)) {
    const href = attr(canonical[0], 'href');
    let own;
    try { own = new URL(href).pathname; } catch { err(path, `canonical is not an absolute URL: ${href}`); }
    if (own && own !== path) err(path, `canonical points to ${own}, not to itself`);
    if (!/^https:\/\//.test(href)) err(path, `canonical is not https: ${href}`);
  }
  for (const [tag] of html.matchAll(/<meta (?:property|name)="(?:og|twitter):image"[^>]*>/g)) {
    if (!/^https:\/\//.test(attr(tag, 'content'))) err(path, `share image is not an absolute https URL`);
  }
  if (!is404(path)) {
    if (title) titles.set(title, [...(titles.get(title) ?? []), path]);
    if (description) descriptions.set(description, [...(descriptions.get(description) ?? []), path]);
  }
  if (title.length > 70) warn.push(`${path}: title is ${title.length} characters (search results show about 60)`);
  if (description.length > 170) warn.push(`${path}: description is ${description.length} characters (about 155 show)`);

  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) err(path, `${h1s} <h1> elements (expected 1)`);

  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    const alt = attr(tag, 'alt').trim();
    const decorative = /aria-hidden="true"|role="presentation"/.test(tag);
    if (!alt && !decorative) err(path, `image without alt text: ${attr(tag, 'src').slice(0, 60)}`);
  }

  // JSON-LD: valid JSON, no ratings or reviews.
  for (const [, body] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(body);
      const json = JSON.stringify(data);
      if (/"(aggregateRating|review|reviewRating)"/.test(json)) err(path, 'JSON-LD has a rating or review (NMC 2026)');
      // Fields Google's Rich Results Test / Search Console require, so they are caught here and not after indexing.
      const visit = (node) => {
        if (Array.isArray(node)) return node.forEach(visit);
        if (!node || typeof node !== 'object') return;
        const types = [node['@type']].flat();
        // Google reads schema.org Physician as a LocalBusiness (a doctor's office): it needs an address.
        if (types.includes('Physician') && !node.address) err(path, `JSON-LD Physician "${node.name}" has no address`);
        if (types.some((t) => ['Article', 'BlogPosting', 'NewsArticle'].includes(t)) && node.mainEntityOfPage) {
          if (!node.image) err(path, 'JSON-LD Article has no image');
          if (!node.headline) err(path, 'JSON-LD Article has no headline');
          if (!node.datePublished) err(path, 'JSON-LD Article has no datePublished');
        }
        Object.values(node).forEach(visit);
      };
      visit(data);
    } catch {
      err(path, 'JSON-LD does not parse');
    }
  }

  // Breadcrumbs on every page but home and 404.
  if (path !== '/' && !is404(path)) {
    if (!/aria-label="Breadcrumb"/.test(html)) err(path, 'no visible breadcrumb');
    if (!/"@type":"BreadcrumbList"/.test(html)) err(path, 'no BreadcrumbList JSON-LD');
  }

  // Internal links.
  for (const [tag] of html.matchAll(/<a\b[^>]*>/g)) {
    const href = attr(tag, 'href');
    if (!href || /^(https?:|mailto:|tel:|\/\/)/i.test(href)) continue;
    linksChecked++;
    const [rawPath, fragment] = href.split('#');
    const target = rawPath === '' ? path : posix.resolve(path.endsWith('/') ? path : posix.dirname(path) + '/', rawPath);
    const normalised = target.endsWith('/') || /\.[a-z0-9]+$/i.test(target) ? target : `${target}/`;
    if (redirects.has(normalised)) {
      err(path, `link to ${href} goes through a redirect: link to ${redirects.get(normalised)} instead`);
      continue;
    }
    const page = pages.get(normalised);
    if (!page) {
      if (!existsSync(join(DIST, normalised))) err(path, `broken link ${href}`);
      continue;
    }
    if (fragment && !page.ids.has(decodeURIComponent(fragment))) err(path, `link to missing anchor ${href}`);
    if (normalised !== path) inbound.get(normalised)?.add(path);
  }
}

for (const [t, ps] of titles) if (ps.length > 1) errors.push(`duplicate title "${t}": ${ps.join(', ')}`);
for (const [d, ps] of descriptions) if (ps.length > 1) errors.push(`duplicate description "${d.slice(0, 60)}…": ${ps.join(', ')}`);

// ---- redirects: target must be a real page, never another redirect (chain) or a 404 ----
for (const [from, to] of redirects) {
  if (redirects.has(to)) errors.push(`redirect ${from} → ${to} points to another redirect (chain): point it at the final page`);
  else if (!pages.has(to)) errors.push(`redirect ${from} → ${to}: target page does not exist`);
}

// ---- orphans ----
for (const [p, from] of inbound) {
  if (p === '/' || is404(p)) continue;
  if (from.size === 0) errors.push(`${p}: orphan page (no other page links to it)`);
}

// ---- sitemap ----
const sitemapFiles = (await readdir(DIST)).filter((f) => /^sitemap-\d+\.xml$/.test(f));
const inSitemap = new Set();
for (const f of sitemapFiles) {
  const xml = await readFile(join(DIST, f), 'utf8');
  for (const [, loc] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) inSitemap.add(new URL(loc).pathname);
}
if (!sitemapFiles.length) errors.push('no sitemap-*.xml in dist');
for (const [p, { html }] of pages) {
  if (is404(p)) {
    if (inSitemap.has(p)) errors.push(`${p}: 404 page is in the sitemap`);
    continue;
  }
  const noindex = isNoindex(html);
  if (noindex && inSitemap.has(p)) errors.push(`${p}: noindex page is in the sitemap`);
  if (!noindex && !inSitemap.has(p)) errors.push(`${p}: indexable page missing from the sitemap`);
}
for (const p of inSitemap) if (redirects.has(p)) errors.push(`sitemap lists ${p}, which is a redirect`);
  else if (!pages.has(p)) errors.push(`sitemap lists ${p}, which is not built`);

// ---- JavaScript per page (gzipped) ----
const jsSize = new Map();
const gz = async (src) => {
  if (!jsSize.has(src)) jsSize.set(src, gzipSync(await readFile(join(DIST, src))).length);
  return jsSize.get(src);
};
let largest = { path: '', bytes: 0 };
for (const [p, { html }] of pages) {
  let bytes = 0;
  for (const [tag] of html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"[^>]*>/g)) {
    const src = attr(tag, 'src');
    if (src.startsWith('/')) bytes += await gz(src);
  }
  if (bytes > JS_BUDGET) errors.push(`${p}: ${(bytes / 1024).toFixed(1)} KB of JavaScript (gzipped), over the 50 KB budget`);
  if (bytes > largest.bytes) largest = { path: p, bytes };
}

const indexable = [...pages].filter(([p, { html }]) => !is404(p) && !isNoindex(html)).length;
console.log(
  `Checked ${pages.size} pages (${indexable} indexable, ${inSitemap.size} in the sitemap), ${redirects.size} redirects, ${linksChecked} internal links. ` +
    `Largest JavaScript: ${(largest.bytes / 1024).toFixed(1)} KB gzipped on ${largest.path || '(none)'}.`,
);
for (const w of warn) console.log(`  note: ${w}`);
if (errors.length) {
  console.log(`${errors.length} problem${errors.length > 1 ? 's' : ''}:`);
  for (const e of errors) console.log(`  ✗ ${e}`);
  process.exit(1);
}
console.log('SEO checks passed: unique titles and descriptions, no broken links or orphans, sitemap matches.');
