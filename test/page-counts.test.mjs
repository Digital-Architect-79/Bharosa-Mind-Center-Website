// The site counts its own page views as cookieless daily totals (no third-party analytics). The counting API, which
// is run by the platform owner, only accepts the page paths listed below; any other path is refused and not counted.
// This is a copy of that list. If this test fails because you added a page, ask the owner to add the path to the
// counting API too, then add it here. `pnpm test` (node:test, no Astro needed).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { sitePaths } from '../scripts/site-paths.mjs';

const SLUG = '[a-z0-9]+(?:-[a-z0-9]+)*';

const STATIC_PATHS = new Set([
  '/',
  '/404/',
  '/about/',
  '/achampet/',
  '/blog/',
  '/contact/',
  '/doctors/',
  '/gallery/',
  '/internship/',
  '/kothapet/',
  '/lb-nagar/',
  '/mental-health-faqs/',
  '/news/',
  '/privacy/',
  '/refund-cancellation/',
  '/services/',
  '/terms/',
]);

const DYNAMIC_PATHS = [
  new RegExp(`^/services/(${SLUG})/$`),
  new RegExp(`^/doctors/(${SLUG})/$`),
  new RegExp(`^/blog/category/(${SLUG})/$`),
  new RegExp(`^/blog/(?!category/$)(${SLUG})/$`),
  new RegExp(`^/news/(${SLUG})/$`),
];

const counted = (p) => STATIC_PATHS.has(p) || DYNAMIC_PATHS.some((re) => (re.exec(p)?.[1]?.length ?? 99) <= 80);

describe('page counts', () => {
  it('every page the site builds is one the counting API accepts', () => {
    const missing = sitePaths().filter((p) => !counted(p));
    assert.deepEqual(missing, [], `new pages the counting API does not know yet (ask the owner): ${missing.join(', ')}`);
  });
});
