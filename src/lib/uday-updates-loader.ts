import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Loader } from 'astro/loaders';

/**
 * Network news for the home page "News from Bharosa" section (one row: the latest 3): News and What's New posted on Dr. A. Uday Kiran's
 * site (drudaykiran.in, public Sanity project `mp4bqu8n`), plus its Free Resources page. The same items appear on
 * the other Bharosa sites; the sync dashboard (bharosa-sync.vercel.app) checks each home page shows them.
 *
 * Build time only, like sanity-loader.ts: plain `fetch`, no SDK, nothing from Sanity in the browser, and images
 * downloaded into `.astro/uday/` so they go through Astro's `<Image>` (CSP `img-src 'self'` unchanged).
 * The cards are short summaries that link to the full post on drudaykiran.in, so no medical text is copied.
 *
 * Never fails the build: if the source is down the section is left out.
 */

const SOURCE = { projectId: 'mp4bqu8n', dataset: 'production', apiVersion: 'v2025-02-19' } as const;
export const UDAY_SITE = 'https://www.drudaykiran.in';

/** Items created from this date on (the network-wide sync start, 2026-10-10). */
const CUTOFF = '2026-10-10';
const NEWS_LIMIT = 3;
const WHATS_NEW_LIMIT = 4;
/** One row on the home page, like the articles section above it: the latest 3 of all kinds. */
export const SHOW = 3;

/**
 * Items this site leaves out because it already covers them itself (duplicates), by Sanity document id.
 * Mirrored in bharosa-sync's config (target "mindcenter" → exclude), which shows them as "Skipped".
 */
export const EXCLUDED = ['whatsNew-bharosa-mind-center'];

/** CLAUDE.md rule 4 (NMC): an item whose title makes such a claim is left out; a summary with one is dropped. */
const BANNED = /(^|[^a-z])(best|top|leading|no\.? ?1|number one|world[- ]class|cure[sd]?|guarantee[d]?|100%)($|[^a-z])/i;

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const CACHE = join(ROOT, '.astro', 'uday');

type Raw = {
  _id: string;
  _type: 'newsArticle' | 'whatsNew';
  title?: string;
  slug?: string;
  date?: string;
  excerpt?: string;
  tagline?: string;
  active?: boolean;
  images?: (string | null)[];
  alt?: string;
};

async function query<T>(groq: string, params: Record<string, unknown>): Promise<T> {
  const url = new URL(`https://${SOURCE.projectId}.apicdn.sanity.io/${SOURCE.apiVersion}/data/query/${SOURCE.dataset}`);
  url.searchParams.set('query', groq);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(`$${k}`, JSON.stringify(v));
  url.searchParams.set('perspective', 'published');
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`Uday Sanity query failed (${res.status})`);
  return ((await res.json()) as { result: T }).result;
}

/** A Google Drive share link is an HTML page; this is the direct image. */
const driveDirect = (u: string) => {
  const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
  return m ? `https://lh3.googleusercontent.com/d/${m[1]}` : u;
};

/** Downloads an image once (cached by URL) and returns its local path, or undefined if it cannot be fetched. */
async function download(src: string): Promise<string | undefined> {
  let url = driveDirect(src.startsWith('/') ? UDAY_SITE + src : src);
  if (url.startsWith('https://cdn.sanity.io/images/')) url += (url.includes('?') ? '&' : '?') + 'w=1600&fm=jpg&q=85';
  const ext = (url.match(/\.(jpe?g|png|webp)(?:[?#]|$)/i)?.[1] ?? 'jpg').toLowerCase().replace('jpeg', 'jpg');
  const file = join(CACHE, 'assets', `${createHash('sha1').update(url).digest('hex').slice(0, 16)}.${ext}`);
  if (existsSync(file)) return file;
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok || !type.startsWith('image/')) return undefined;
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, Buffer.from(await res.arrayBuffer()));
    return file;
  } catch {
    return undefined;
  }
}

const norm = (s = '') => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function udayUpdatesLoader(): Loader {
  return {
    name: 'uday-updates',
    load: async ({ store, parseData, generateDigest, logger }) => {
      store.clear();
      let docs: Raw[];
      try {
        docs = await query<Raw[]>(
          `*[_type in ["newsArticle", "whatsNew"] && _createdAt >= $cutoff && !(_id in path("drafts.**"))]{
            _id, _type, title, "slug": slug.current, active, excerpt, tagline,
            "date": coalesce(publishedAt, date, _createdAt),
            "images": [thumbnail.upload.asset->url, thumbnail.src, heroImage.upload.asset->url, heroImage.src,
                       gallery[0].upload.asset->url, gallery[0].src, poster.asset->url],
            "alt": coalesce(thumbnail.alt, heroImage.alt, poster.alt, title)
          }`,
          { cutoff: CUTOFF },
        );
      } catch (e) {
        logger.warn(`News from Bharosa skipped: ${(e as Error).message}`);
        return;
      }

      const byDate = (a: Raw, b: Raw) => String(b.date).localeCompare(String(a.date));
      const news = docs.filter((d) => d._type === 'newsArticle' && d.slug).sort(byDate).slice(0, NEWS_LIMIT);
      const whatsNew = docs.filter((d) => d._type === 'whatsNew' && d.active !== false).sort(byDate).slice(0, WHATS_NEW_LIMIT);

      const seen = new Set<string>();
      const picked = [...news, ...whatsNew].filter((d) => {
        if (!d.title || EXCLUDED.includes(d._id)) return false;
        if (BANNED.test(d.title)) return logger.warn(`News from Bharosa: left out "${d.title}" (NMC wording)`), false;
        const key = norm(d.title);
        if (seen.has(key)) return false; // the same story posted twice
        seen.add(key);
        return true;
      });

      const entries = [
        ...picked.map((d) => ({
          id: d._id,
          kind: d._type === 'newsArticle' ? ('News' as const) : ("What's new" as const),
          title: d.title!,
          date: String(d.date).slice(0, 10),
          summary: d.excerpt || d.tagline || '',
          href: d._type === 'newsArticle' ? `${UDAY_SITE}/${d.slug}` : `${UDAY_SITE}/`,
          images: (d.images ?? []).filter((u): u is string => !!u),
          alt: d.alt || d.title!,
        })),
        {
          id: 'free-resources',
          kind: 'Free resources' as const,
          title: 'Free Mental Health Resources from Dr. Uday Kiran',
          date: '2026-11-02',
          summary: 'Plain-language PDFs for patients and families: the Bharosa 360° Wellness Program and 10 webinar guides.',
          href: `${UDAY_SITE}/resources`,
          images: ['/images/resources/bharosa-360-wellness-program.webp'],
          alt: 'Bharosa 360° Wellness Program guide cover',
        },
      ];

      const rank = { News: 0, "What's new": 1, 'Free resources': 2 } as const;
      const latest = entries
        .sort((a, b) => b.date.localeCompare(a.date) || rank[a.kind] - rank[b.kind])
        .slice(0, SHOW);

      for (const e of latest) {
        // A photo or poster whose own text makes an NMC claim (e.g. an award poster reading "Best …") is not used;
        // the card shows a neutral icon panel instead. The alt text describes the image, so it is the signal.
        let cover: string | undefined;
        if (!BANNED.test(e.alt)) for (const src of e.images) if ((cover = await download(src))) break;
        // A virtual file next to the image cache; Astro resolves image paths relative to it. Never written.
        const entryFile = join(CACHE, `${e.id}.json`);
        const data = await parseData({
          id: e.id,
          filePath: entryFile,
          data: {
            kind: e.kind,
            title: e.title,
            date: e.date,
            summary: BANNED.test(e.summary) ? '' : e.summary,
            href: e.href,
            ...(cover ? { cover: './' + relative(CACHE, cover).split('\\').join('/'), coverAlt: e.alt } : {}),
          },
        });
        store.set({ id: e.id, data, filePath: relative(ROOT, entryFile).split('\\').join('/'), digest: generateDigest(data) });
      }
      logger.info(`${latest.length} of ${entries.length} news items from drudaykiran.in (latest ${SHOW})`);
    },
  };
}
