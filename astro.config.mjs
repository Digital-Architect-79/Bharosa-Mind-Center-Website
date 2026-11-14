// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const site = process.env.PUBLIC_SITE_URL ?? 'https://www.bharosamindcenter.com';

/**
 * Pages that carry `noindex` stay out of the sitemap. `scripts/check-seo.mjs` fails the build if the sitemap and
 * the robots meta tags ever disagree.
 */
const NOINDEX_PREFIXES = ['/blog/category/', '/404'];

export default defineConfig({
  site,
  trailingSlash: 'always',
  output: 'static',
  // No inline <script>/<style>: the CloudFront CSP is strict (CLAUDE.md §13).
  build: { inlineStylesheets: 'never', format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX_PREFIXES.some((p) => new URL(page).pathname.startsWith(p)),
    }),
  ],
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
