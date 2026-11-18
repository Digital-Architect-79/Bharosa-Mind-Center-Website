/**
 * Blog data helpers (W-06 / W-07). Published = not a draft. Newest first; ties keep a stable order by slug.
 * Every article shows its medical reviewer and review date (CLAUDE.md §10).
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { routes } from '@/lib/site';

export type Post = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<Post[]> {
  return (await getCollection('posts', (p) => !p.data.draft)).sort(
    (a, b) => b.data.publishedOn.getTime() - a.data.publishedOn.getTime() || a.id.localeCompare(b.id),
  );
}

/** "Children and teens" → "children-and-teens". */
export const categorySlug = (category: string) =>
  category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Category filter pages live under the blog route: /blog/category/<slug>/. */
export const categoryHref = (category: string) => `${routes.blog}category/${categorySlug(category)}/`;

/** Categories in the order they first appear (newest post first). Only categories that have posts. */
export const categoriesOf = (posts: Post[]) => [...new Set(posts.map((p) => p.data.category))];

/** "11 November 2026" (Asia/Kolkata). */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

/**
 * Last real change to an article: the latest of published, updated and (once approved) reviewed dates.
 * Used for dateModified, article:modified_time and the sitemap <lastmod>, so Google re-crawls revised articles.
 */
export const modifiedOn = (post: Post) =>
  new Date(
    Math.max(
      post.data.publishedOn.getTime(),
      post.data.updatedOn?.getTime() ?? 0,
      post.data.medicalReview === 'approved' ? post.data.reviewedOn.getTime() : 0,
    ),
  );

export type Reviewer = { name: string; degree?: string; degrees: string[]; role: string; href: string };

export async function getReviewer(post: Post): Promise<Reviewer | undefined> {
  const doc = await getEntry(post.data.medicallyReviewedBy);
  if (!doc) return undefined;
  return {
    name: doc.data.name,
    degree: doc.data.degrees.at(-1),
    degrees: doc.data.degrees,
    role: doc.data.role,
    href: routes.doctor(doc.id),
  };
}

/** Approved by the clinical reviewer (D-045). Until then no "Medically reviewed" line or review date is shown. */
export const isReviewed = (post: Post) => post.data.medicalReview === 'approved';

/** Shown instead of the reviewer while an article awaits approval; `check-placeholders` blocks it in prod. */
export const PENDING_REVIEW = '[Awaiting medical review]';

/**
 * "Medically reviewed by Dr. A. Uday Kiran, MD (Psychiatry)" once the article is approved; the pending marker before.
 * Same wording on the home cards, blog cards and article header.
 */
export const reviewerLine = (r: Reviewer | undefined, post: Post) =>
  !isReviewed(post) ? PENDING_REVIEW : r ? `Medically reviewed by ${r.name}${r.degree ? `, ${r.degree}` : ''}` : '';

export const metaLine = (post: Post) => `${post.data.category} · ${post.data.readingMinutes} min read`;
