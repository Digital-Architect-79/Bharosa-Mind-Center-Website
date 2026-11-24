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

/**
 * Per-category intro and the service page it leads to, so each indexable category page has its own text and a
 * useful next step rather than repeating /blog/. Navigation copy only, no medical claims (CLAUDE.md §4, §6).
 * A category the editors add in Sanity without an entry here falls back to the generic intro and no service link.
 */
export const categoryInfo: Record<string, { lead: string; service?: { label: string; slug: string } }> = {
  Anxiety: {
    lead: 'Articles about worry, panic attacks and anxiety in daily life, and when it may help to talk to a doctor.',
    service: { label: 'Anxiety and panic', slug: 'anxiety' },
  },
  'Children and teens': {
    lead: 'Articles for parents about exam pressure, attention and behaviour, and what an assessment for a child or teenager involves.',
    service: { label: 'Child and adolescent', slug: 'child-and-adolescent' },
  },
  Depression: {
    lead: 'Articles about low mood and depression, how the two differ, and when to see a doctor about it.',
    service: { label: 'Depression', slug: 'depression' },
  },
  Families: {
    lead: 'Articles for family members: how to raise a worry with someone you love and how to support them while they get help.',
    service: { label: 'Counselling and therapy', slug: 'counselling-and-therapy' },
  },
  'First visit': {
    lead: 'Articles about seeing a psychiatrist for the first time: who to see, what happens at the appointment and how to prepare.',
    service: { label: 'Psychiatry consultation', slug: 'psychiatry-consultation' },
  },
  Sleep: {
    lead: 'Articles about trouble sleeping, waking in the night, and when a sleep problem is worth raising with a doctor.',
    service: { label: 'Sleep problems', slug: 'sleep' },
  },
  Stress: {
    lead: 'Articles about stress and burnout at work and at home, the signs to watch for, and when to ask for help.',
    service: { label: 'Stress and burnout', slug: 'stress-and-burnout' },
  },
  Treatment: {
    lead: 'Articles about treatment: common questions about psychiatric medicines, therapy and rehabilitation, answered plainly.',
    service: { label: 'Psychiatry consultation', slug: 'psychiatry-consultation' },
  },
};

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
