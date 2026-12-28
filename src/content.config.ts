import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { hubCategoryIds } from './lib/faq-hub-categories';
import { sanityLoader, sanityTypes } from './lib/sanity-loader';

/**
 * Where content comes from (docs/sanity.md). `CONTENT_SOURCE=sanity` loads every collection from Sanity at build
 * time; otherwise the Markdown files in src/content/ are used. Both go through the same schemas below.
 */
const fromSanity = (process.env.CONTENT_SOURCE ?? import.meta.env.CONTENT_SOURCE) === 'sanity';
const source = (collection: keyof typeof sanityTypes) =>
  fromSanity ? sanityLoader(collection) : glob({ pattern: '**/*.md', base: `./src/content/${collection}` });

/**
 * Content collections (CLAUDE.md §10). Facts only — NMC 2026 rules:
 * no testimonials, ratings, "best/leading" claims or outcome promises.
 * Optional facts that are not yet confirmed are left out and render as nothing.
 */

/**
 * Medical review gate (D-045). Every FAQ answer and article is `pending` until Dr. A. Uday Kiran approves it; the
 * release check (`scripts/check-placeholders.mjs`) fails a production build while any published entry is pending.
 * Service pages use `reviewedOn` for the same purpose (no date = not reviewed).
 */
const medicalReview = z.enum(['pending', 'approved']).default('pending');

/** Icons a profile's focus card may use (W-14). Each is a name in src/components/ui/Icon.astro. */
const PROFILE_ICONS = [
  'activity', 'repeat', 'heart', 'leaf', 'life-buoy', 'users', 'user', 'smile', 'lightbulb', 'sun', 'moon',
  'cloud-rain', 'sparkle', 'home',
] as const;

const services = defineCollection({
  loader: source('services'),
  schema: ({ image }) => z.object({
    title: z.string(), // card + H1 noun, e.g. "Depression"
    h1: z.string(), // "Depression treatment in Banjara Hills"
    summary: z.string(), // card text
    lead: z.string(),
    icon: z.string(), // Figma icon name
    department: z.enum(['psychiatry', 'de-addiction', 'psychology', 'child-and-teen', 'sexual-health', 'advanced-care', 'day-care']),
    order: z.number().default(100),
    featured: z.boolean().default(false), // shown on the home grid
    eyebrow: z.string().default('Condition'), // hero eyebrow on W-02
    facts: z.array(z.object({ icon: z.string(), text: z.string() })).default([]), // hero pills: "First visit · about 45 minutes"
    signsTitle: z.string().optional(), // default "Signs to watch for" (e.g. "Who it is for" on non-condition pages)
    signsLead: z.string().optional(),
    signs: z.array(z.string()).default([]),
    treatmentsTitle: z.string().optional(), // default "How we treat <title>"
    treatmentsLead: z.string().optional(),
    treatments: z
      .array(z.object({ icon: z.string(), title: z.string(), text: z.string() }))
      .default([]),
    planTitle: z.string().optional(), // default "What a typical plan looks like"
    plan: z.array(z.object({ when: z.string(), title: z.string(), text: z.string() })).default([]), // "What a typical plan looks like"
    related: z.array(reference('services')).default([]), // "Often goes with" chips
    doctors: z.array(reference('doctors')).default([]), // "Doctors who treat …" sidebar
    doctorsTitle: z.string().optional(), // default "Doctors who treat <title>"
    whoYouSee: z.string().optional(), // sidebar: who the patient sees for this service (owner, 2026-12-14); has a generic default
    faqTitle: z.string().optional(),
    // Answers starting with "[" are awaiting review: shown as-is, left out of FAQPage JSON-LD.
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    reviewedBy: reference('doctors').optional(),
    reviewedOn: z.coerce.date().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string(),
    // Hero photo. Used by the day care page (W-03); falls back to the bundled therapy room photo. Consented photo only.
    heroImage: image().optional(),
    heroImageAlt: z.string().optional(), // required with heroImage: describes the actual photo
  }).refine((d) => !d.heroImage || !!d.heroImageAlt, { message: 'A hero photo needs heroImageAlt (meaningful alt text)' }),
});

const doctors = defineCollection({
  loader: source('doctors'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(), // "Consultant psychiatrist"
      degrees: z.array(z.string()).min(1),
      registration: z.string().optional(), // e.g. "TMC Reg. No. …" — never invented
      languages: z.array(z.string()).default([]),
      experienceYears: z.number().int().positive().optional(),
      practisingSince: z.number().int().min(1950).optional(), // year; shown as "Practising since …"
      focus: z.array(z.string()).default([]),
      hours: z.string().optional(),
      branch: z.enum(['banjara-hills', 'lb-nagar', 'kothapet', 'achampet']).default('banjara-hills'),
      photo: image().optional(), // consented photo only
      photoAlt: z.string().optional(),
      order: z.number().default(100),
      isFounder: z.boolean().default(false),
      bookable: z.boolean().default(true),
      /**
       * D-044: listed on the site (cards, directory, profile page, "Doctors who treat …") only once the
       * doctor is confirmed to consult here. Unconfirmed entries stay in the collection, unpublished.
       */
      listed: z.boolean().default(false),
      // ---- W-04 / W-05 (Figma 36:789, 36:1073). All optional: a profile renders only what exists. ----
      shortName: z.string().optional(), // "Dr. Uday Kiran" → "About Dr. Uday Kiran"
      headline: z.string().optional(), // profile subtitle; falls back to `role`
      qualifications: z.string().optional(), // degrees with institutions; falls back to `degrees`
      highlight: z.string().optional(), // one verifiable fact, e.g. "Founded Bharosa in 2018"
      /** Broad areas. Not shown since the 2026-12-23 doctors page, which reads focus, areas, therapies and assessments (lib/concerns.ts). */
      specialties: z.array(z.enum(['psychiatry', 'child-and-adolescent', 'clinical-psychology', 'addiction'])).default([]),
      consultLine: z.string().optional(), // booking card sub-line, e.g. "Psychiatry · 30 minutes · ₹[FEE]"
      aboutLead: z.string().optional(), // large lead line above the markdown body
      schedule: z.array(z.object({ day: z.string(), time: z.string() })).default([]),
      scheduleNote: z.string().optional(),
      /** false = example hours: the card carries a "[confirm]" marker so `check:placeholders` blocks prod. */
      scheduleConfirmed: z.boolean().default(false),
      journey: z.array(z.object({ when: z.string(), title: z.string(), text: z.string().optional() })).default([]),
      recognition: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      featuredIn: z.string().optional(),
      books: z
        .array(z.object({ title: z.string(), text: z.string(), cover: image().optional(), coverAlt: z.string().optional() }))
        .default([]),
      quote: z.object({ text: z.string(), attribution: z.string() }).optional(),
      /** W-15 Research band (Figma 293:2771): a count of published work and its caption. */
      research: z.object({ text: z.string(), caption: z.string() }).optional(),
      booksTitle: z.string().optional(), // default "Books"; W-15 uses "Books edited"
      journeyTitle: z.string().optional(), // default "Training and milestones"; W-14 uses "Training and experience"
      /** Section titles: "What she helps with", "Therapies she offers". Without it the titles use no pronoun. */
      pronoun: z.enum(['she', 'he']).optional(),
      // ---- W-14 psychologist profile (Figma 246:2474). All optional; each section renders only when filled. ----
      // Medical text (rule 6): keep these in a Sanity draft until Dr. A. Uday Kiran approves them, then publish.
      focusAreas: z
        .array(z.object({ icon: z.enum(PROFILE_ICONS), title: z.string(), text: z.string() }))
        .default([]),
      focusLead: z.string().optional(), // one line under "What she helps with"
      focusTitle: z.string().optional(), // W-15: "What Dr. Patley treats"; default "What she helps with"
      focusColumns: z.union([z.literal(3), z.literal(4)]).default(3), // cards per row on desktop (W-15: 4)
      focusAfterAbout: z.boolean().default(false), // W-15 order: the cards come right after About
      therapies: z.array(z.object({ name: z.string(), text: z.string() })).default([]),
      /** Assessments offered, without prices: fees are shown in the booking flow only (owner, 2026-12-15). */
      assessments: z.array(z.object({ name: z.string(), tools: z.string().optional() })).default([]),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    }),
});

const posts = defineCollection({
  loader: source('posts'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      excerpt: z.string(), // card + featured text
      lead: z.string().optional(), // article standfirst under the H1 (W-07); falls back to `excerpt`
      category: z.string(),
      publishedOn: z.coerce.date(),
      readingMinutes: z.number().int().positive(),
      updatedOn: z.coerce.date().optional(), // last meaningful revision: dateModified + sitemap <lastmod>
      /** Search settings (Studio "SEO" tab). Empty title/description fall back to `title` and `excerpt`. */
      seo: z
        .object({
          focusKeyword: z.string().optional(),
          keywords: z.array(z.string()).max(5).default([]),
          title: z.string().max(70).optional(),
          description: z.string().max(200).optional(),
        })
        .default({ keywords: [] }),
      medicallyReviewedBy: reference('doctors'),
      reviewedOn: z.coerce.date(),
      author: z.string().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(), // required with a cover: describes the actual photo
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      medicalReview, // set to 'approved' (and reviewedOn to the real date) only after the doctor signs off
      relatedService: reference('services').optional(), // the one primary service page (SEO plan §4)
      /** 2–4 related resources with descriptive, varied anchor text (SEO plan §4). Internal paths only. */
      related: z.array(z.object({ href: z.string().startsWith('/'), label: z.string() })).max(4).default([]),
      keyPoints: z.array(z.string()).default([]), // W-07 "Key points" box; hidden when empty
      references: z.array(z.string()).default([]), // W-07 "References"; clinical guideline or peer-reviewed sources
    }).refine((d) => !d.cover || !!d.coverAlt, { message: 'A cover photo needs coverAlt (meaningful alt text)' }),
});

const branches = defineCollection({
  loader: source('branches'),
  schema: z.object({
    name: z.string(), // "Mind Center"
    area: z.string(), // "Banjara Hills"
    kind: z.string(), // "Outpatient and day care"
    summary: z.string(),
    href: z.string(),
    phone: z.string().optional(),
    badge: z.string().optional(), // e.g. "NABH" — only when the certificate is held
    shortName: z.string().optional(), // link label, e.g. "LB Nagar"
    imageCaption: z.string().optional(), // caption for the real-photo placeholder
    address: z.string().optional(), // full postal address, shown on the branch page
    postalCode: z.string().optional(),
    hours: z.string().optional(), // outpatient hours, plain words
    order: z.number(),
  }),
});

/**
 * FAQs. One collection, one answer per question (SEO kit FAQ tracker): `topic` places an entry on the home page
 * (`first-visit`) or day care page (`day-care`); `hub` places it on the FAQ hub /mental-health-faqs/ (D-046).
 * Hub-only entries live in `faqs/hub/<anchor>.md` with `topic: hub`; an existing entry that answers a hub question
 * carries a `hub` block too, with the tracker's `anchor` and `question` wording.
 * Answers may use fact tokens such as {phone} or {fee} (see `src/lib/faq-hub.ts`), filled from `site.ts` at build.
 */
const faqs = defineCollection({
  loader: source('faqs'),
  schema: z.object({
    q: z.string(),
    topic: z.enum(['first-visit', 'day-care', 'privacy', 'fees', 'general', 'hub']),
    order: z.number().default(100),
    medicalReview,
    reviewedBy: reference('doctors').optional(), // shown with reviewedOn once medicalReview is approved
    reviewedOn: z.coerce.date().optional(),
    hub: z
      .object({
        n: z.number().int().min(1).max(100), // FAQ tracker row
        category: z.enum(hubCategoryIds),
        anchor: z.string().regex(/^[a-z0-9-]+$/).optional(), // default: the file name
        question: z.string().optional(), // default: q
        service: z.string().startsWith('/'), // mapped page (tracker column F)
        also: z.array(z.string().startsWith('/')).default([]), // tracker column G
      })
      .optional(),
  }),
});

/** A YouTube video ID from a Shorts, watch, youtu.be or embed link, or a bare 11-character ID. */
const youtubeId = z
  .string()
  .transform((v) => v.trim().match(/(?:shorts\/|watch\?v=|youtu\.be\/|embed\/|^)([\w-]{11})(?:[?&/#]|$)/)?.[1] ?? '')
  .refine((id) => id.length === 11, { message: 'Paste the YouTube link, e.g. https://www.youtube.com/shorts/<id>' });

/**
 * Short videos on the home page ("Mental health in a minute" carousel), from the network's YouTube channel.
 * Pick which appear with `show` and `order`. The thumbnail is fetched from YouTube at build time and served from
 * this site; YouTube's player (privacy-enhanced mode) is only loaded when a visitor taps play. This is an exception
 * to rule 1 that needs the owner's approval and a CSP `frame-src` change: see docs/launch-notes.md.
 * Captions are medical text: Dr. A. Uday Kiran approves them (rule 6).
 */
const videos = defineCollection({
  loader: source('videos'),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(), // card caption, e.g. "OCD is more than habits or cleanliness"
        tag: z.string(), // chip on the thumbnail, e.g. "OCD"
        youtube: youtubeId.optional(), // the video's YouTube link; until set, the card shows a placeholder
        cover: image().optional(), // optional own thumbnail in src/assets/videos/, instead of YouTube's
        coverAlt: z.string().optional(),
        speaker: reference('doctors'),
        show: z.boolean().default(true), // false = kept in the repo, not on the site
        order: z.number().default(100), // lower comes first
      })
      .refine((d) => !d.cover || !!d.coverAlt, { message: 'A cover needs coverAlt (meaningful alt text)' }),
});

/**
 * Updates: network news (events, openings, press, recognitions). Edited in Sanity ("News"), read at build time
 * like every other collection; src/content/updates/ is the Markdown fallback (docs/updates.md). Never hot-linked
 * from another site. Shown as "News and events" on the home page, as "News and updates"
 * on the About page, and as /news/ with one page per item (the Markdown body is the article).
 * Photos are real, consented photos in src/assets/news/ (CLAUDE.md rule 3). No links in the text, and the NMC wording
 * rules apply (rule 4). The checks below fail the build when an entry breaks them.
 */
const BANNED_UPDATE_WORDS =
  /\b(best|top|leading|no\.?\s?1|number one|world[- ]class|expert|excellence|excellent|transforming|guarantee[ds]?|cure[ds]?|miracle|award[- ]winning|unmatched|finest|premier)\b/i;
const updateText = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .refine((t) => !/https?:\/\/|www\.|\.(com|in|org)\b/i.test(t), { message: 'Updates carry no links or web addresses' })
    .refine((t) => !BANNED_UPDATE_WORDS.test(t), { message: 'NMC wording (rule 4): no superlatives, outcome promises or "expert/excellence" claims' });

const updates = defineCollection({
  loader: source('updates'),
  schema: ({ image }) =>
    z
      .object({
        title: updateText(90),
        summary: updateText(240),
        /** Optional shorter search title and description when `title` or `summary` is too long for results. */
        seoTitle: updateText(38).optional(),
        seoDescription: updateText(160).optional(),
        date: z.coerce.date(),
        where: z.enum(['Bharosa network', 'Banjara Hills', 'LB Nagar', 'Kothapet', 'Achampet']).default('Bharosa network'),
        photo: image().optional(), // main photo on the news page (and on cards, unless `cardPhoto` is set)
        photoAlt: z.string().optional(),
        photoCaption: updateText(160).optional(),
        cardPhoto: image().optional(), // optional different image for the home and /news/ cards
        cardPhotoAlt: z.string().optional(),
        gallery: z
          .array(z.object({ image: image(), alt: z.string().trim().min(1), caption: updateText(160).optional() }).strict())
          .max(12)
          .default([]),
        show: z.boolean().default(true), // false = kept in the repo, not on the site
      })
      .strict() // no link or other fields
      .refine((d) => !d.photo || !!d.photoAlt?.trim(), { message: 'A photo needs photoAlt (meaningful alt text)' })
      .refine((d) => !d.cardPhoto || !!d.cardPhotoAlt?.trim(), { message: 'A cardPhoto needs cardPhotoAlt' }),
});

/**
 * Highlights: the home page "What's new" carousel (src/components/home/WhatsNew.astro, docs/updates.md). Openings,
 * programmes and similar news from across the network, each with an optional real, consented photo (CLAUDE.md rule 3)
 * and an optional link to a page on THIS site (a `routes` key, never another site). Edited in Sanity
 * ("What's new (home)"); src/content/highlights/ is the Markdown fallback. Same NMC wording rules as updates: no
 * poster slogans, superlatives or outcome promises.
 */
const HIGHLIGHT_LINKS = ['lbNagar', 'kothapet', 'achampet', 'dayCare', 'services', 'contact', 'about'] as const;
const highlights = defineCollection({
  loader: source('highlights'),
  schema: ({ image }) =>
    z
      .object({
        status: updateText(24), // short label above the title, e.g. "Now open"
        title: updateText(70),
        summary: updateText(140).optional(), // one line under the title; or `where`
        where: z.enum(['Bharosa network', 'Banjara Hills', 'LB Nagar', 'Kothapet', 'Achampet']).optional(),
        photo: image().optional(), // until set, the card shows the visible image placeholder
        photoAlt: z.string().optional(),
        link: z.enum(HIGHLIGHT_LINKS).optional(), // button in the details popup goes to this page on this site
        // Details popup ("View details"): optional fuller text, a short list and a closing line.
        tagline: updateText(60).optional(),
        description: updateText(500).optional(),
        listHeading: updateText(60).optional(),
        list: z.array(updateText(60)).max(8).default([]),
        closingLine: updateText(100).optional(),
        order: z.number().default(100), // lower comes first
        show: z.boolean().default(true), // false = kept in the repo, not on the site
      })
      .strict()
      .refine((d) => !d.photo || !!d.photoAlt?.trim(), { message: 'A photo needs photoAlt (meaningful alt text)' }),
});

export const collections = { services, doctors, posts, branches, faqs, videos, updates, highlights };
