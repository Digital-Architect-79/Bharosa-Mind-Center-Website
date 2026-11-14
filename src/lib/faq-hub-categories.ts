/**
 * FAQ hub categories (SEO plan Appendix A; ids = the anchors in the SEO kit's FAQ tracker, column C).
 * Kept free of Astro imports so `content.config.ts` can use the ids.
 */
export const hubCategories = [
  {
    id: 'appointments',
    title: 'Appointments, consultations and access',
    short: 'Appointments',
    intro: 'Booking, your first consultation, follow-ups and finding the centre.',
  },
  {
    id: 'depression-anxiety-stress',
    title: 'Depression, anxiety, stress and emotional wellbeing',
    short: 'Depression, anxiety and stress',
    intro: 'Low mood, worry, panic, burnout, and when to talk to someone.',
  },
  {
    id: 'sleep',
    title: 'Sleep and related concerns',
    short: 'Sleep',
    intro: 'Ongoing sleep difficulty, and how it connects with mental health.',
  },
  {
    id: 'child-and-adolescent',
    title: 'Child and adolescent mental health',
    short: 'Children and teens',
    intro: 'For parents and carers: assessments, school, exam stress and urgent help.',
  },
  {
    id: 'psychiatric-conditions',
    title: 'Psychiatric conditions and ongoing care',
    short: 'Ongoing care',
    intro: 'The psychiatrist’s role, medicines, follow-up and second opinions.',
  },
  {
    id: 'counselling-and-therapy',
    title: 'Counselling and therapy',
    short: 'Counselling and therapy',
    intro: 'What talking therapies are, what a session is like, and privacy.',
  },
  {
    id: 'de-addiction',
    title: 'De-addiction and family support',
    short: 'De-addiction',
    intro: 'Alcohol and substance use, withdrawal safety, and support for families.',
  },
  {
    id: 'privacy-fees-safety',
    title: 'Privacy, fees, safety and practical information',
    short: 'Privacy, fees and safety',
    intro: 'Confidentiality, consent, fees, insurance, emergencies and admission.',
  },
] as const;

export type HubCategoryId = (typeof hubCategories)[number]['id'];
export const hubCategoryIds = hubCategories.map((c) => c.id) as [HubCategoryId, ...HubCategoryId[]];
