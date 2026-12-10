// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { copyFile, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchLastPublished, fetchRedirects } from './src/lib/sanity-loader.ts';

const site = process.env.PUBLIC_SITE_URL ?? 'https://www.bharosamindcenter.com';

/**
 * Pages that carry `noindex` stay out of the sitemap. `scripts/check-seo.mjs` fails the build if the sitemap and
 * the robots meta tags ever disagree.
 */
const NOINDEX_PREFIXES = ['/404'];

/**
 * Sitemap <lastmod> from each page's own `article:modified_time` (article pages only). Accurate lastmod is what
 * makes Google re-crawl a revised page quickly; pages without a trustworthy date get none rather than a guess.
 * Service, doctor and branch pages and the FAQ hub take their Sanity publish date instead (`published` below).
 * Runs in `astro:build:done` before the sitemap integration, which Astro runs next, in order.
 */
/** @type {Map<string, string>} */
const lastmod = new Map();
/** @type {import('astro').AstroIntegration} */
const lastmodFromPages = {
  name: 'lastmod-from-pages',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      /** @param {string} d */
      const walk = async (d) => {
        for (const e of await readdir(d, { withFileTypes: true })) {
          const p = join(d, e.name);
          if (e.isDirectory()) await walk(p);
          else if (e.name === 'index.html') {
            const m = (await readFile(p, 'utf8')).match(/<meta property="article:modified_time" content="([^"]+)"/);
            if (m?.[1]) lastmod.set('/' + p.slice(root.length).replace(/\\/g, '/').replace(/index\.html$/, ''), m[1]);
          }
        }
      };
      await walk(root);
    },
  },
};

/**
 * Many SEO tools look for /sitemap.xml first; the sitemap integration writes /sitemap-index.xml. Copy it after the
 * sitemap is written (integrations run in order) so both URLs answer with the same index. Static, no redirect needed.
 */
/** @type {import('astro').AstroIntegration} */
const sitemapAlias = {
  name: 'sitemap-alias',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      await copyFile(join(root, 'sitemap-index.xml'), join(root, 'sitemap.xml'));
    },
  },
};

/**
 * Redirects from the Studio (moved or renamed pages). Static output turns each into a tiny page at the old URL
 * with an instant meta refresh and a canonical to the new URL, which Google treats as a permanent redirect.
 * No script, so the CSP is unchanged. `check-seo` fails if a target is missing or is itself a redirect.
 */
const redirects = process.env.CONTENT_SOURCE === 'sanity' ? await fetchRedirects() : {};

/** Last Sanity publish of each service, doctor and branch page and of the FAQ hub, for the sitemap <lastmod>. */
const published = process.env.CONTENT_SOURCE === 'sanity' ? await fetchLastPublished() : {};

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  redirects,
  // Rasterize SVG article covers to a 1200 px JPEG for og:image and the Article JSON-LD `image` (src/pages/blog/[slug].astro).
  // Crawlers and chat apps ignore SVG share images, and Google flags Article markup without an image. Covers are
  // uploaded by the hospital's own editors in Sanity and processed only at build time. Pages still serve the SVG itself.
  image: { dangerouslyProcessSVG: true },
  // No inline <script>/<style>: the CloudFront CSP is strict (CLAUDE.md §13).
  build: { inlineStylesheets: 'never', format: 'directory' },
  integrations: [
    lastmodFromPages,
    sitemap({
      filter: (page) => !NOINDEX_PREFIXES.some((p) => new URL(page).pathname.startsWith(p)),
      serialize: (item) => {
        const path = new URL(item.url).pathname;
        const date = lastmod.get(path) ?? published[path];
        return date ? { ...item, lastmod: date } : item;
      },
    }),
    sitemapAlias,
  ],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
