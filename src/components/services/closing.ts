/**
 * Service page wording that depends on the kind of page (site audit 2026-12-01): the noun used in headings, the
 * closing band's heading (one per page instead of the same "Ready when you are" on every page) and the pages whose
 * first action is a call.
 */

/** Pages about a crisis: the side card and mobile row lead with a call, not the request form. */
export const URGENT_SERVICES: ReadonlySet<string> = new Set(['emergency-psychiatry', 'rapid-tranquilisation', 'de-escalation']);

/** "Trauma and PTSD" → "trauma and PTSD", "OCD" → "OCD", "rTMS" → "rTMS": lower-case the first letter of a word only. */
export function serviceNoun(title: string): string {
  const [first = '', ...rest] = title.split(' ');
  const keep = /[A-Z]/.test(first.slice(1)) || first.length <= 1;
  return [keep ? first : first.charAt(0).toLowerCase() + first.slice(1), ...rest].join(' ');
}

const OWN: Record<string, string> = {
  'emergency-psychiatry': 'In an emergency, call us now',
  'rapid-tranquilisation': 'Worried about someone’s safety? Call us now',
  'de-escalation': 'Worried about someone’s safety? Call us now',
  'acute-care': 'Talk to us about an admission',
  detox: 'Talk to us about a supervised detox',
  'psychiatry-consultation': 'Talk to a psychiatrist',
  'second-opinion': 'Ask for a second opinion',
  'counselling-and-therapy': 'Talk to a psychologist',
  'child-and-adolescent': 'Talk to a psychiatrist about your child',
  'sexual-and-marital': 'Talk to a doctor in confidence',
  ect: 'Ask a psychiatrist whether ECT is right for you',
  rtms: 'Ask a psychiatrist whether rTMS is right for you',
  'ketamine-therapy': 'Ask a psychiatrist whether ketamine therapy is right for you',
};

/** Closing band heading for one service page. */
export function closingTitle(slug: string, title: string, department: string): string {
  if (OWN[slug]) return OWN[slug];
  const who = department === 'psychology' ? 'a psychologist' : 'a psychiatrist';
  return `Talk to ${who} about ${serviceNoun(title)}`;
}
