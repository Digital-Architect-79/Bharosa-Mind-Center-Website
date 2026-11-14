/**
 * /llms.txt (llmstxt.org): a plain summary of the clinic for AI assistants and search (SEO plan §14, D-047).
 * Built from the same data as the pages (site.ts and the content collections), so it never says more than the site.
 * Open facts stay as [placeholders]; `check-placeholders` scans this file too.
 */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { listedDoctors } from '@/lib/doctors';
import { hubCategories } from '@/lib/faq-hub';
import { getPublishedPosts } from '@/components/blog/posts';
import { fullAddress, routes, site } from '@/lib/site';

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://www.bharosamindcenter.com');
  const url = (path: string) => new URL(path, base).href;
  const services = (await getCollection('services')).sort((a, b) => a.data.order - b.data.order);
  const doctors = await listedDoctors();
  const posts = await getPublishedPosts();

  const lines = [
    `# ${site.name}, ${site.branch}`,
    '',
    `> ${site.name} is a private, appointment-led outpatient mental health clinic in ${site.branch}, ${site.address.city}, India: psychiatry, counselling and psychology, de-addiction and psychiatric day care. ${site.legalLine}. It has no overnight beds; hospital admission and 24×7 psychiatric emergency care are at Bharosa's hospital in LB Nagar.`,
    '',
    `Urgent help: in a mental health crisis in India, call ${site.crisisLine.name} on ${site.crisisLine.display} (free, 24×7) or 112, or go to the nearest hospital emergency department. Bharosa LB Nagar 24×7: ${site.lbNagarEmergency.display}.`,
    '',
    `- Phone and WhatsApp: ${site.phone.display}`,
    `- Email: ${site.email}`,
    `- Address: ${fullAddress()}, ${site.address.region}, India`,
    `- Hours: ${site.hours.long}`,
    `- Booking: by phone, WhatsApp or the request form at ${url(routes.requestCallback)}. No referral is needed.`,
    '',
    'Website content is general information, not a diagnosis or medical advice. FAQ answers and articles are published after review by a psychiatrist. The site lists facts only: no ratings, testimonials or outcome claims.',
    '',
    '## Services',
    '',
    ...services.map((s) => `- [${s.data.title}](${url(s.id === 'day-care' ? routes.dayCare : routes.service(s.id))}): ${s.data.summary}`),
    `- [All services](${url(routes.services)})`,
    '',
    '## Doctors',
    '',
    ...doctors.map((d) => `- [${d.data.name}](${url(routes.doctor(d.id))}): ${d.data.role}, ${d.data.degrees.join(', ')}`),
    `- [All doctors](${url(routes.doctors)})`,
    '',
    '## Questions and answers',
    '',
    `- [Mental health FAQs](${url(routes.faqs)}): 100 questions in ${hubCategories.length} topics`,
    ...hubCategories.map((c) => `- [${c.title}](${url(routes.faq(c.id))}): ${c.intro}`),
    `- [Your first visit](${url(routes.firstVisit)}): what to expect, step by step`,
    `- [Contact and directions](${url(routes.contact)})`,
    '',
    '## Articles',
    '',
    ...posts.map((p) => `- [${p.data.title}](${url(routes.post(p.id))}): ${p.data.excerpt}`),
    '',
    '## Bharosa network',
    '',
    `- [About Bharosa Neuro Psychiatry Hospitals](${url(routes.about)})`,
    `- [Bharosa Neuro Psychiatry Hospital, LB Nagar](${url(routes.lbNagar)}): inpatient care and 24×7 psychiatric emergency`,
    `- [Long-stay care, Kothapet](${url(routes.kothapet)})`,
    `- [Bharosa Eternal Home, Achampet](${url(routes.achampet)})`,
    '',
    '## Optional',
    '',
    `- [Privacy notice](${url(routes.privacy)})`,
    `- [Terms of use](${url(routes.terms)})`,
    `- [Refund and cancellation](${url(routes.refundCancellation)})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
