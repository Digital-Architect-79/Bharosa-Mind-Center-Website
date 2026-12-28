/**
 * "What would you like help with?" on /doctors/ (W-04): which of our people work with it.
 *
 * Nothing here is a new claim about anyone. A person matches when their own profile already says so: their focus chips,
 * the areas on their profile ("What Dr. Patley treats"), the therapies and assessments they offer, or a service page
 * that lists them under "Doctors who treat …". So a change in Sanity changes the page, and a concern nobody lists is
 * not offered at all.
 */
import type { CollectionEntry } from 'astro:content';

export interface Concern {
  id: string;
  /** The choice, in the visitor's words (the same plain words as the home page finder). */
  label: string;
  /** How a sentence names it: "… work with low mood and depression." */
  noun: string;
  /** Found in a profile's focus, areas, therapies or assessments. */
  match: RegExp;
  /** The page to read next; its "Doctors who treat …" list counts too. */
  service: string;
  /** "More about …", where the service's own title does not read well in a sentence. */
  more?: string;
}

/** Each id has its rules in components/doctors/house.css (the test checks it). */
export const concerns: Concern[] = [
  { id: 'mood', label: 'Low mood', noun: 'low mood and depression', match: /\bdepress|\bmood,/i, service: 'depression' },
  { id: 'worry', label: 'Worry or panic', noun: 'anxiety and panic', match: /\banxiety|\bpanic/i, service: 'anxiety' },
  { id: 'sleep', label: 'Trouble sleeping', noun: 'sleep problems', match: /\bsleep/i, service: 'sleep' },
  { id: 'addiction', label: 'Alcohol or drugs', noun: 'alcohol, drugs and other addictions', match: /\baddict|\balcohol|\bdrug/i, service: 'alcohol-and-drugs' },
  { id: 'ocd', label: 'OCD', noun: 'OCD', match: /\bocd\b/i, service: 'ocd' },
  { id: 'bipolar', label: 'Bipolar disorder', noun: 'bipolar disorder', match: /\bbipolar/i, service: 'bipolar' },
  { id: 'psychosis', label: 'Schizophrenia', noun: 'schizophrenia and psychosis', match: /\bschizophren|\bpsychosis/i, service: 'schizophrenia' },
  { id: 'adhd', label: 'ADHD', noun: 'ADHD', match: /\badhd\b/i, service: 'adhd' },
  { id: 'trauma', label: 'Trauma or grief', noun: 'trauma and grief', match: /\btrauma|\bgrief/i, service: 'trauma' },
  { id: 'personality', label: 'Personality and emotions', noun: 'personality and emotions', match: /\bpersonality/i, service: 'personality-disorders' },
  { id: 'child', label: 'A child or teenager', noun: 'children and teenagers', match: /\bchild/i, service: 'child-and-adolescent', more: 'care for children and teenagers' },
  { id: 'older', label: 'An older parent', noun: 'older adults', match: /\bolder\b/i, service: 'memory-clinic' },
];

type Doctor = CollectionEntry<'doctors'>;

/** Everything a profile says the person works with. */
const says = ({ data: d }: Doctor): string =>
  [...d.focus, ...d.focusAreas.map((a) => a.title), ...d.therapies.map((t) => t.name), ...d.assessments.map((a) => a.name)].join(' | ');

/** Concern ids this doctor works with. `listedOn`: slugs of the service pages that name them. */
export const worksWith = (doctor: Doctor, listedOn: ReadonlySet<string>): string[] =>
  concerns.filter((c) => c.match.test(says(doctor)) || listedOn.has(c.service)).map((c) => c.id);

/** "A", "A and B", "A, B and C". */
export const nameList = (names: string[]): string =>
  names.length < 2 ? (names[0] ?? '') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`;
