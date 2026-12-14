import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader } from 'astro/loaders';

/**
 * Build-time content loader for Sanity (docs/sanity.md). Runs only during `astro build` / `astro dev`, in Node:
 * nothing from Sanity reaches the browser. The site stays static and the CSP is unchanged (rule 1):
 * - Documents are fetched from the Sanity HTTP API with plain `fetch`, no SDK.
 * - Images are downloaded into `.astro/sanity/assets/` and go through Astro's `<Image>` like local photos.
 * - Markdown bodies are rendered with the site's own Markdown pipeline, so pages render exactly as before.
 *
 * Field names in the Studio (studio/schemaTypes/) match the collection schemas in `src/content.config.ts`, so
 * documents pass through after three changes: references become the target's slug, images become local file
 * paths, and Sanity's own `_` keys are dropped. The collection schema then validates every entry as before.
 */

export const sanityConfig = {
  projectId: 'p5wugvm9',
  dataset: 'production',
  apiVersion: 'v2025-02-19',
} as const;

/** Sanity document type for each site collection. */
export const sanityTypes = {
  services: 'service',
  doctors: 'doctor',
  posts: 'post',
  branches: 'branch',
  faqs: 'faq',
  videos: 'video',
  updates: 'update',
  highlights: 'highlight',
} as const;

type Collection = keyof typeof sanityTypes;
type Doc = Record<string, unknown> & { _id: string; _rev?: string };

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const CACHE = join(ROOT, '.astro', 'sanity');
const ASSETS = join(CACHE, 'assets');

/** Build-only secret for a private dataset. Never a PUBLIC_ variable (rule 10). */
const token = () => process.env.SANITY_READ_TOKEN || undefined;

/**
 * `published` for every real build. SANITY_PERSPECTIVE=drafts (with a token) previews unpublished Studio edits on a
 * local build, e.g. text waiting for medical review. Refused in CI, so a deploy can never carry drafts.
 */
const perspective = () => {
  if (process.env.SANITY_PERSPECTIVE !== 'drafts') return 'published';
  if (process.env.CI) throw new Error('SANITY_PERSPECTIVE=drafts is for local previews only, never in CI.');
  if (!token()) throw new Error('SANITY_PERSPECTIVE=drafts needs SANITY_READ_TOKEN.');
  return 'drafts';
};

async function query<T>(groq: string, params: Record<string, unknown> = {}): Promise<T> {
  const { projectId, dataset, apiVersion } = sanityConfig;
  const host = token() ? 'api.sanity.io' : 'apicdn.sanity.io';
  const url = new URL(`https://${projectId}.${host}/${apiVersion}/data/query/${dataset}`);
  url.searchParams.set('query', groq);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  url.searchParams.set('perspective', perspective());
  const res = await fetch(url, { headers: token() ? { Authorization: `Bearer ${token()}` } : {} });
  if (!res.ok) throw new Error(`Sanity query failed (${res.status}): ${await res.text()}`);
  return ((await res.json()) as { result: T }).result;
}

/** Document id → slug for every published document, fetched once per build and shared by all collections. */
let slugsPromise: Promise<Map<string, string>> | undefined;
const slugs = () =>
  (slugsPromise ??= query<{ _id: string; slug?: string }[]>(
    `*[_type in $types && defined(slug.current)]{_id, "slug": slug.current}`,
    { types: Object.values(sanityTypes) },
  ).then((rows) => new Map(rows.map((r) => [r._id, r.slug!]))));

/** `image-<hash>-<w>x<h>-<ext>` → downloaded file path. Cached across builds by asset id. */
async function downloadImage(ref: string): Promise<string> {
  const m = ref.match(/^image-([a-f0-9]+)-(\d+x\d+)-(\w+)$/);
  if (!m) throw new Error(`Unexpected Sanity image reference: ${ref}`);
  const [, hash, dims, ext] = m;
  const file = join(ASSETS, `${hash}-${dims}.${ext}`);
  if (!existsSync(file)) {
    const { projectId, dataset } = sanityConfig;
    const res = await fetch(`https://cdn.sanity.io/images/${projectId}/${dataset}/${hash}-${dims}.${ext}`);
    if (!res.ok) throw new Error(`Sanity image download failed (${res.status}): ${ref}`);
    await mkdir(ASSETS, { recursive: true });
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
  }
  return file;
}

/** Turns a Sanity value into the shape the collection schema expects. */
async function toEntryValue(value: unknown, ctx: { slugs: Map<string, string>; entryFile: string }): Promise<unknown> {
  if (Array.isArray(value)) {
    const out = await Promise.all(value.map((v) => toEntryValue(v, ctx)));
    return out.filter((v) => v !== undefined);
  }
  if (!value || typeof value !== 'object') return value;
  const obj = value as Record<string, any>;
  if (obj._type === 'reference') {
    const slug = ctx.slugs.get(obj._ref);
    if (!slug) throw new Error(`Sanity reference to an unpublished or missing document: ${obj._ref}`);
    return slug;
  }
  if (obj._type === 'image') {
    if (!obj.asset?._ref) return undefined; // image field with nothing uploaded
    const file = await downloadImage(obj.asset._ref);
    // Relative to the entry's (virtual) file, which is how Astro's image() resolves paths.
    return './' + relative(dirname(ctx.entryFile), file).split('\\').join('/');
  }
  if (obj._type === 'slug') return obj.current;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k.startsWith('_')) continue;
    const next = await toEntryValue(v, ctx);
    if (next !== undefined && next !== null) out[k] = next;
  }
  return out;
}

/** Loads one collection from Sanity. Used by `content.config.ts` when CONTENT_SOURCE=sanity. */
export function sanityLoader(collection: Collection): Loader {
  return {
    name: `sanity:${collection}`,
    load: async ({ store, parseData, renderMarkdown, generateDigest, logger }) => {
      const [docs, slugMap] = await Promise.all([
        query<Doc[]>(`*[_type == $type && defined(slug.current)] | order(_id)`, { type: sanityTypes[collection] }),
        slugs(),
      ]);
      store.clear();
      const review: { path: string; draft: boolean; medicalReview?: string; reviewedOn?: string }[] = [];
      for (const doc of docs) {
        const id = (doc.slug as { current: string }).current;
        // A virtual file next to the image cache; Astro resolves image paths relative to it. Never written.
        const entryFile = join(CACHE, collection, `${id}.md`);
        const { body, slug: _slug, ...rest } = (await toEntryValue(doc, { slugs: slugMap, entryFile })) as Record<
          string,
          unknown
        >;
        const data = await parseData({ id, data: rest, filePath: entryFile });
        const markdown = typeof body === 'string' ? body : '';
        const rendered = await renderMarkdown(markdown);
        store.set({
          id,
          data,
          body: markdown,
          filePath: relative(ROOT, entryFile).split('\\').join('/'),
          digest: generateDigest({ rev: doc._rev ?? '', id }),
          rendered,
          assetImports: rendered.metadata?.imagePaths,
        });
        review.push({
          path: `${collection}/${id}`,
          draft: rest.draft === true,
          medicalReview: rest.medicalReview as string | undefined,
          reviewedOn: rest.reviewedOn as string | undefined,
        });
      }
      // Read by scripts/check-placeholders.mjs: the medical review gate (D-045) for Sanity content.
      await mkdir(CACHE, { recursive: true });
      await writeFile(join(CACHE, `review-${collection}.json`), JSON.stringify(review, null, 2));
      logger.info(`${docs.length} ${collection} from Sanity`);
    },
  };
}

/**
 * Redirects edited in the Studio ("Redirect" documents), as Astro `redirects` config: { '/old/': '/new/' }.
 * Read by astro.config.mjs at build time. A full site URL in `to` is reduced to its path.
 */
/**
 * When the content of each Sanity-driven page was last published, as { '/services/depression/': ISO date }, for
 * the sitemap <lastmod> (astro.config.mjs). Read by astro.config.mjs at build time.
 * - A service, doctor or branch page gets its own document's `_updatedAt`.
 * - The FAQ hub, which is built only from FAQ documents, gets the latest FAQ edit.
 * Articles are not listed here: they keep the editor's own `updatedOn` (a meaningful revision, not every save).
 * Paths mirror `routes.service`, `routes.doctor`, `routes.faqs` and the branch routes in src/lib/site.ts, which
 * cannot be imported here (it reads `import.meta.env`). A path that is not built is never looked up.
 */
export async function fetchLastPublished(): Promise<Record<string, string>> {
  const rows = await query<{ _type: string; slug?: string; updatedAt: string }[]>(
    `*[_type in ["service", "doctor", "branch", "faq"]]{_type, "slug": slug.current, "updatedAt": _updatedAt}`,
  );
  const prefix: Record<string, string> = { service: '/services/', doctor: '/doctors/', branch: '/' };
  const out: Record<string, string> = {};
  let faqs = '';
  for (const { _type, slug, updatedAt } of rows) {
    if (_type === 'faq') faqs = updatedAt > faqs ? updatedAt : faqs;
    else if (slug && prefix[_type]) out[`${prefix[_type]}${slug}/`] = updatedAt;
  }
  if (faqs) out['/mental-health-faqs/'] = faqs;
  return out;
}

export async function fetchRedirects(): Promise<Record<string, string>> {
  const rows = await query<{ from?: string; to?: string }[]>(`*[_type == "redirect" && defined(from) && defined(to)]{from, to}`);
  const out: Record<string, string> = {};
  for (const { from, to } of rows) {
    if (!from || !to) continue;
    const target = to.replace(/^https:\/\/www\.bharosamindcenter\.com/, '');
    if (from !== target) out[from] = target;
  }
  return out;
}
