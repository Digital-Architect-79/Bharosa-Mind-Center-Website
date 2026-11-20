// Every page path the website builds, read from the sources (src/pages and the content collections) without running
// Astro. Used by tests only: the CloudFront router test (old /banjara-hills/ URLs) and the check that the /api/metrics
// path allow-list knows every page (D-048, apps/patient/lib/site-metrics.test.ts). Unlisted doctors and unpublished
// posts are included: a path too many is harmless here, a missing one is not.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const webRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = path.join(webRoot, 'src', 'pages');
const contentDir = path.join(webRoot, 'src', 'content');

const ids = (collection) =>
  readdirSync(path.join(contentDir, collection))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.slice(0, -3));

const categorySlug = (category) =>
  category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function postCategories() {
  const out = new Set();
  for (const id of ids('posts')) {
    const m = /^category:\s*"?([^"\n]+)"?\s*$/m.exec(readFileSync(path.join(contentDir, 'posts', `${id}.md`), 'utf8'));
    if (m?.[1]) out.add(categorySlug(m[1].trim()));
  }
  return [...out];
}

/** Paths of the files in src/pages (static pages only; [param] routes are expanded from the collections below). */
function staticPages(dir = pagesDir, prefix = '/') {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (!name.startsWith('[')) out.push(...staticPages(full, `${prefix}${name}/`));
      continue;
    }
    if (!name.endsWith('.astro') || name.startsWith('[') || name === '404.astro') continue;
    const base = name.slice(0, -'.astro'.length);
    out.push(base === 'index' ? prefix : `${prefix}${base}/`);
  }
  return out;
}

/** Sorted, unique page paths with a trailing slash, e.g. "/", "/services/depression/", "/blog/category/sleep/". */
export function sitePaths() {
  const all = new Set([
    ...staticPages(),
    ...ids('services').map((s) => `/services/${s}/`),
    ...ids('doctors').map((s) => `/doctors/${s}/`),
    ...ids('posts').map((s) => `/blog/${s}/`),
    ...postCategories().map((s) => `/blog/category/${s}/`),
    ...ids('updates').map((s) => `/news/${s.replace(/^\d{4}-\d{2}-\d{2}-/, '')}/`),
  ]);
  return [...all].sort();
}
