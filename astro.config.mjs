// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = process.env.PUBLIC_SITE_URL ?? 'https://www.bharosamindcenter.com';

/**
 * Pages that carry `noindex` stay out of the sitemap. `scripts/check-seo.mjs` fails the build if the sitemap and
 * the robots meta tags ever disagree.
 */
const NOINDEX_PREFIXES = ['/blog/category/', '/404'];

/**
 * Sitemap <lastmod> from each page's own `article:modified_time` (article pages only). Accurate lastmod is what
 * makes Google re-crawl a revised article quickly; pages without a trustworthy date get none rather than a guess.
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

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // No inline <script>/<style>: the CloudFront CSP is strict (CLAUDE.md §13).
  build: { inlineStylesheets: 'never', format: 'directory' },
  integrations: [
    lastmodFromPages,
    sitemap({
      filter: (page) => !NOINDEX_PREFIXES.some((p) => new URL(page).pathname.startsWith(p)),
      serialize: (item) => {
        const date = lastmod.get(new URL(item.url).pathname);
        return date ? { ...item, lastmod: date } : item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
