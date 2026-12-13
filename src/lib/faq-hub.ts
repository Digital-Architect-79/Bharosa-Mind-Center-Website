/**
 * FAQ answers: fact tokens, the FAQ hub (/mental-health-faqs/, D-046) and labels for internal links.
 * Facts are never typed into answers: a token such as {fee} is filled from `site.ts`, so an open fact stays one
 * visible [placeholder] that `check-placeholders` blocks until it is answered.
 */
import { formatDate } from '@/lib/dates';
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { fullAddress, routes, site } from './site';
import { hubCategories, type HubCategoryId } from './faq-hub-categories';

export { hubCategories, type HubCategoryId };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const link = (href: string, text: string) => `<a href="${esc(href)}">${esc(text)}</a>`;

/** Tokens allowed in FAQ answers. An unknown token fails the build. */
const tokens: Record<string, string> = {
  phone: link(`tel:${site.phone.tel}`, site.phone.display),
  whatsapp: link(site.whatsapp.href, 'WhatsApp'),
  email: link(`mailto:${site.email}`, site.email),
  hours: esc(site.hours.long),
  address: esc(fullAddress()),
  parking: esc(site.parking),
  feeInfo: esc(site.fees.howToKnow),
  online: esc(site.serviceFacts.online),
  insurance: esc(site.serviceFacts.insurance),
  referral: esc(site.serviceFacts.referral),
  grievance: link(`mailto:${site.grievanceOfficer.email}`, site.grievanceOfficer.email),
  lbNagar: link(`tel:${site.lbNagarEmergency.tel}`, site.lbNagarEmergency.display),
};

/** Replace {token}s in rendered answer HTML. */
export function fillFacts(html: string, where = 'FAQ'): string {
  return html.replace(/\{([a-zA-Z]+)\}/g, (_, name: string) => {
    const value = tokens[name];
    if (value === undefined) throw new Error(`${where}: unknown fact token {${name}}`);
    return value;
  });
}

/** Plain text of an answer for JSON-LD. */
export const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();

export type Faq = CollectionEntry<'faqs'>;

/** Answer HTML with facts filled in. */
export const answerHtml = (f: Faq) => fillFacts(f.rendered?.html ?? '', `faqs/${f.id}`);

export const isApproved = (f: Faq) => f.data.medicalReview === 'approved';

/** "Medically reviewed by Dr. …, MD (Psychiatry) on 12 Nov 2026": only for approved answers with a reviewer and date. */
export async function reviewedLine(f: Faq): Promise<string | undefined> {
  if (!isApproved(f) || !f.data.reviewedBy || !f.data.reviewedOn) return undefined;
  const doc = await getEntry(f.data.reviewedBy);
  if (!doc) return undefined;
  const date = formatDate(f.data.reviewedOn);
  return `Medically reviewed by ${doc.data.name}, ${doc.data.degrees.at(-1)} on ${date}`;
}

/**
 * One reviewer line for a page of answers: "Medically reviewed by Dr. …, MD (Psychiatry). Last reviewed 12 Nov 2026".
 * Only when every answer on the page is approved by the same reviewer; otherwise nothing (no per-answer lines).
 */
export async function reviewSummary(items: Faq[]): Promise<string | undefined> {
  if (items.length === 0 || !items.every((f) => isApproved(f) && f.data.reviewedBy && f.data.reviewedOn)) return undefined;
  const ids = new Set(items.map((f) => f.data.reviewedBy!.id));
  if (ids.size !== 1) return undefined;
  const doc = await getEntry(items[0]!.data.reviewedBy!);
  if (!doc) return undefined;
  const last = new Date(Math.max(...items.map((f) => f.data.reviewedOn!.getTime())));
  const date = formatDate(last);
  return `Medically reviewed by ${doc.data.name}, ${doc.data.degrees.at(-1)}. Last reviewed ${date}`;
}

/** FAQPage JSON-LD for approved answers only (D-046). Returns [] while none is approved. */
export function faqPageJsonLd(items: Faq[], question: (f: Faq) => string = (f) => f.data.q) {
  const approved = items.filter(isApproved);
  if (!approved.length) return [];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: approved.map((f) => ({
        '@type': 'Question',
        name: question(f),
        acceptedAnswer: { '@type': 'Answer', text: plainText(answerHtml(f)) },
      })),
    },
  ];
}

export type HubFaq = {
  entry: Faq;
  n: number;
  category: HubCategoryId;
  anchor: string;
  question: string;
  service: string;
  also: string[];
};

/**
 * All hub questions in tracker order. The build fails unless there are exactly 100, numbered 1–100,
 * with unique anchors — so the site and the SEO team's FAQ tracker cannot drift apart.
 */
export async function getHubFaqs(): Promise<HubFaq[]> {
  const entries = await getCollection('faqs', (f) => !!f.data.hub);
  const items = entries
    .map((entry) => {
      const h = entry.data.hub!;
      return {
        entry,
        n: h.n,
        category: h.category,
        anchor: h.anchor ?? entry.id.split('/').at(-1)!,
        question: h.question ?? entry.data.q,
        service: h.service,
        also: h.also,
      };
    })
    .sort((a, b) => a.n - b.n);
  const problems: string[] = [];
  if (items.length !== 100) problems.push(`expected 100 questions, found ${items.length}`);
  items.forEach((it, i) => i + 1 !== it.n && problems.push(`question numbers out of sequence at ${it.n} (${it.entry.id})`));
  const anchors = new Set<string>();
  for (const it of items) {
    if (anchors.has(it.anchor)) problems.push(`duplicate anchor ${it.anchor}`);
    if (hubCategories.some((c) => c.id === it.anchor)) problems.push(`anchor ${it.anchor} clashes with a category id`);
    anchors.add(it.anchor);
  }
  if (problems.length) throw new Error(`FAQ hub: ${problems.slice(0, 5).join('; ')}`);
  return items;
}

/** Hub questions mapped to one page (tracker column F), for "Questions people ask" blocks on that page. */
export async function hubFaqsFor(href: string): Promise<HubFaq[]> {
  return (await getHubFaqs()).filter((f) => f.service === href);
}

/**
 * Descriptive label for an internal link (FAQ "related" links, article "where next" boxes).
 * Unknown paths fail the build, so a typo never becomes a broken or vague link.
 */
export async function linkLabels(): Promise<(href: string) => string> {
  const map = new Map<string, string>([
    [routes.home, `${site.name} home`],
    [routes.firstVisit, 'Your first visit, step by step'],
    [routes.services, 'All services'],
    [routes.dayCare, 'Psychiatric day care'],
    [routes.doctors, 'Our doctors'],
    [routes.contact, 'Contact and directions'],
    [routes.faqs, 'Mental health FAQs'],
    [routes.blog, 'Guides and articles'],
    [routes.about, 'About Bharosa'],
    [routes.lbNagar, 'Bharosa hospital, LB Nagar (24×7)'],
    [routes.kothapet, 'Long-stay care, Kothapet'],
    [routes.achampet, 'Eternal Home, Achampet'],
    [routes.privacy, 'Privacy notice'],
  ]);
  for (const s of await getCollection('services')) {
    map.set(s.id === 'day-care' ? routes.dayCare : routes.service(s.id), s.data.title);
  }
  for (const p of await getCollection('posts', (p) => !p.data.draft)) map.set(routes.post(p.id), p.data.title);
  for (const d of await getCollection('doctors', (d) => d.data.listed)) map.set(routes.doctor(d.id), d.data.name);
  for (const c of hubCategories) map.set(routes.faq(c.id), `FAQs: ${c.short.toLowerCase()}`);
  for (const f of await getHubFaqs()) map.set(routes.faq(f.anchor), f.question);
  return (href: string) => {
    const label = map.get(href);
    if (!label) throw new Error(`No page for internal link ${href}`);
    return label;
  };
}
