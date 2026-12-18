/**
 * Illustrations (Figma page "22 Web · Illustrations"). One SVG per name in src/assets/art, drawn by `pnpm art`
 * (scripts/art, see kit.mjs for the style). Service drawings are named after the service slug, so a service page, its
 * card on /services/ and its share image all show the same one.
 *
 * The maps below say which drawing goes with content that comes from Sanity (treatment cards, a doctor's focus areas,
 * therapies and assessments). They match on the words of the title, so an edited title keeps a sensible drawing and an
 * unknown one falls back to its icon's drawing.
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/art/*.svg', { eager: true });
const nameOf = (path: string) => path.slice(path.lastIndexOf('/') + 1, -'.svg'.length);

const art: Record<string, ImageMetadata> = Object.fromEntries(Object.entries(files).map(([path, mod]) => [nameOf(path), mod.default]));

export type ArtName = string;

/** The drawing with this name, or undefined (callers then render nothing). */
export function artImage(name: ArtName | undefined | null): ImageMetadata | undefined {
  return name ? art[name] : undefined;
}

/** Article category pages: the drawing of the matching service. */
export const categoryArt: Record<string, ArtName> = {
  anxiety: 'anxiety',
  'children-and-teens': 'child-and-adolescent',
  depression: 'depression',
  families: 'families',
  'first-visit': 'arriving',
  sleep: 'sleep',
  stress: 'stress-and-burnout',
  treatment: 'step-plan',
};

/** Topics on /mental-health-faqs/ (ids in lib/faq-hub.ts). */
export const faqTopicArt: Record<string, ArtName> = {
  appointments: 'step-call',
  'depression-anxiety-stress': 'rain-and-sun',
  sleep: 'sleep',
  'child-and-adolescent': 'child-and-adolescent',
  'psychiatric-conditions': 'care-progress',
  'counselling-and-therapy': 'counselling-and-therapy',
  'de-addiction': 'alcohol-and-drugs',
  'privacy-fees-safety': 'privacy',
};

type Rule = [RegExp, ArtName];
const firstMatch = (rules: Rule[], title: string) => rules.find(([re]) => re.test(title))?.[1];

/** A doctor's areas of focus (`focusAreas`). Undefined keeps the plain icon card. */
export const focusArt = (title: string): ArtName | undefined =>
  firstMatch(
    [
      [/adhd/i, 'adhd'],
      [/mood, anxiety/i, 'rain-and-sun'],
      [/personality/i, 'personality-disorders'],
      [/trauma|grief/i, 'trauma'],
      [/addiction|alcohol|drug/i, 'alcohol-and-drugs'],
      [/complex/i, 'care-family'],
      [/bipolar/i, 'bipolar'],
      [/psychosis|schizophrenia/i, 'schizophrenia'],
      [/\bocd\b/i, 'ocd'],
      [/depression/i, 'depression'],
      [/anxiety|panic/i, 'anxiety'],
      [/child|adolescent|teen/i, 'child-and-adolescent'],
      [/older|memory|ageing/i, 'memory-clinic'],
      [/sleep/i, 'sleep'],
      [/stress|burnout/i, 'stress-and-burnout'],
    ],
    title,
  );

/** A psychologist's therapies (`therapies`). */
export const therapyArt = (name: string): ArtName =>
  firstMatch(
    [
      [/psychosis|cbtp/i, 'therapy-cbtp'],
      [/\bdbt\b|dialectical/i, 'therapy-dbt'],
      [/exposure/i, 'therapy-erp'],
      [/adhd/i, 'therapy-adhd'],
      [/trauma/i, 'therapy-trauma'],
      [/motivation|relapse/i, 'therapy-met'],
      [/rhythm/i, 'therapy-ipsrt'],
      [/person-centred|narrative/i, 'therapy-person-centred'],
      [/supportive|insight/i, 'therapy-supportive'],
      [/cognitive|\bcbt\b/i, 'therapy-cbt'],
      [/group/i, 'care-group'],
      [/family|couple/i, 'care-family'],
      [/play/i, 'care-play'],
    ],
    name,
  ) ?? 'counselling-and-therapy';

/** A psychologist's assessments (`assessments`). */
export const assessmentArt = (name: string): ArtName =>
  firstMatch(
    [
      [/child/i, 'assess-child'],
      [/adhd|autism/i, 'assess-adult-adhd'],
      [/personality/i, 'assess-personality'],
      [/\biq\b|intell/i, 'assess-iq'],
      [/projective/i, 'assess-projective'],
      [/\bocd\b/i, 'assess-ocd'],
      [/neuro|memory|cognitive/i, 'assess-neurocognitive'],
    ],
    name,
  ) ?? 'assess-scales';

/** Treatment cards on the service pages: what the title says first, then what its icon stands for. */
const treatmentRules: Rule[] = [
  [/exposure and response/i, 'therapy-erp'],
  [/social rhythm/i, 'therapy-ipsrt'],
  [/\bdbt\b/i, 'therapy-dbt'],
  [/trauma-focused/i, 'therapy-trauma'],
  [/grounding/i, 'care-grounding'],
  [/planning and organisation/i, 'therapy-adhd'],
  [/speech and occupational|play therapy/i, 'care-play'],
  [/school|classroom/i, 'care-school'],
  [/motivat/i, 'therapy-met'],
  [/safety plan|relapse plan|relapse-prevention|recovery plan|early-warning|quit date|trigger/i, 'care-relapse'],
  [/rebuilding work|rehabilitation/i, 'care-work'],
  [/couples|marital|sensate/i, 'sexual-and-marital'],
  [/breathing|relaxation/i, 'care-breathing'],
  [/admission|hospital stay/i, 'admission'],
  [/day care/i, 'day-care'],
  [/insomnia|sleep back on track/i, 'care-sleep'],
  [/timing and habits|breaks and workload/i, 'routine'],
  [/money blocks|rules/i, 'care-limits'],
  [/memory assessment|memory and progress/i, 'assess-neurocognitive'],
  [/questionnaires|rating scales/i, 'assess-scales'],
  [/developmental/i, 'assess-child'],
  [/reading your records|myths/i, 'evidence'],
  [/not lifted|not improved/i, 'rtms'],
  [/space and safety/i, 'quiet-days'],
  [/parties and friends/i, 'care-group'],
  [/talking it through afterwards/i, 'talk-with-love'],
  [/supportive counselling/i, 'therapy-supportive'],
];
const byIcon: Record<string, ArtName[]> = {
  pill: ['care-medicine', 'care-safe-medicine'],
  'shield-check': ['care-safe-medicine', 'care-checks', 'care-medicine'],
  activity: ['care-checks', 'care-assessment', 'care-progress'],
  user: ['care-assessment', 'care-checks', 'care-progress'],
  users: ['care-family', 'families', 'talk-with-love', 'care-group'],
  heart: ['counselling-and-therapy', 'therapy-person-centred', 'therapy-supportive'],
  lightbulb: ['therapy-cbt', 'step-plan', 'therapy-person-centred'],
  moon: ['care-sleep', 'routine'],
  leaf: ['care-breathing', 'quiet-days'],
  'life-buoy': ['care-grounding', 'care-relapse'],
  home: ['admission', 'day-care'],
  sun: ['day-care', 'routine'],
  chat: ['counselling-and-therapy', 'psychiatry-consultation', 'talk-with-love'],
  'file-text': ['step-plan', 'assess-scales', 'care-review'],
  search: ['care-review', 'care-assessment', 'assess-scales'],
  repeat: ['care-progress', 'care-review'],
  check: ['step-plan'],
  info: ['evidence'],
  lock: ['care-limits'],
  smile: ['care-play'],
};
const spare: ArtName[] = ['care-assessment', 'step-plan', 'care-review', 'care-progress', 'care-checks', 'care-family', 'psychiatry-consultation', 'quiet-days', 'evidence', 'routine'];

/** One drawing per treatment card, none of them twice on a page and never the page's own drawing (`own`). */
export function treatmentArt(cards: { icon: string; title: string }[], own: ArtName): ArtName[] {
  const used = new Set<ArtName>([own]);
  const take = (name: ArtName | undefined) => (name && !used.has(name) ? (used.add(name), name) : undefined);
  // Titles that name their drawing choose first, so an icon's general drawing never takes it from them.
  const picked = cards.map((c) => take(firstMatch(treatmentRules, c.title)));
  return cards.map((c, i) => picked[i] ?? take([...(byIcon[c.icon] ?? []), ...spare].find((n) => !used.has(n))) ?? 'care-assessment');
}
