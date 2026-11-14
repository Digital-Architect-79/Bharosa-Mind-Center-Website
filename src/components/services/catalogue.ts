/**
 * W-13 All services (Figma 82:2316): departments and the items listed under each, copied from Figma.
 * `slug` links an item to a `services` entry (several items may share one page). Items without a page
 * yet render as plain text, never as a link to filler content.
 * Section ids match `lib/departments.ts` (the home page links to `/services/#<id>`);
 * "programmes" is the extra W-13 group.
 */
import { departments, type DepartmentId } from '@/lib/departments';

export type CatalogueItem = { label: string; slug?: string };
export type CatalogueGroup = { id: string; jumpLabel: string; title: string; about: string; items: CatalogueItem[] };

const label = (id: DepartmentId) => departments.find((d) => d.id === id)?.label ?? id;

export const catalogue: CatalogueGroup[] = [
  {
    id: 'psychiatry',
    jumpLabel: label('psychiatry'),
    title: 'Psychiatry',
    about: 'Diagnosis and treatment of mental illness, with medicines where they help and regular reviews.',
    items: [
      { label: 'Psychiatry consultation', slug: 'psychiatry-consultation' },
      { label: 'Second opinion', slug: 'second-opinion' },
      { label: 'Depression', slug: 'depression' },
      { label: 'Anxiety disorders', slug: 'anxiety' },
      { label: 'OCD', slug: 'ocd' },
      { label: 'Bipolar disorder', slug: 'bipolar' },
      { label: 'Schizophrenia', slug: 'schizophrenia' },
      { label: 'PTSD', slug: 'trauma' },
      { label: 'Personality disorders' },
      { label: 'Somatoform disorders' },
      { label: 'Sleep disorders', slug: 'sleep' },
      { label: 'Geriatric mental health', slug: 'memory-clinic' },
      { label: "Dementia and Alzheimer's", slug: 'memory-clinic' },
      { label: 'Crisis support' },
    ],
  },
  {
    id: 'de-addiction',
    jumpLabel: label('de-addiction'),
    title: 'De-addiction',
    about: 'Assessment, outpatient detox where safe, counselling and relapse prevention. Inpatient detox at LB Nagar.',
    items: [
      { label: 'Alcohol', slug: 'alcohol-and-drugs' },
      { label: 'Cannabis', slug: 'alcohol-and-drugs' },
      { label: 'Tobacco and nicotine', slug: 'alcohol-and-drugs' },
      { label: 'Opioids and heroin', slug: 'alcohol-and-drugs' },
      { label: 'Mobile phone use', slug: 'gaming-and-betting' },
      { label: 'Gaming', slug: 'gaming-and-betting' },
      { label: 'Gambling and betting', slug: 'gaming-and-betting' },
      { label: 'Shopping' },
      { label: 'Pornography' },
    ],
  },
  {
    id: 'psychology',
    jumpLabel: label('psychology'),
    title: 'Psychology and therapy',
    about: 'Structured talking therapies with clinical psychologists, one to one, as a family or in groups.',
    items: [
      { label: 'Counselling and therapy', slug: 'counselling-and-therapy' },
      { label: 'Stress and burnout', slug: 'stress-and-burnout' },
      { label: 'CBT' },
      { label: 'DBT' },
      { label: 'REBT' },
      { label: 'ACT' },
      { label: 'MBCT' },
      { label: 'EMDR' },
      { label: 'Psychodynamic therapy' },
      { label: 'Behavioural therapy' },
      { label: 'Family therapy' },
      { label: 'Group therapy' },
      { label: 'Art therapy' },
      { label: 'Music therapy' },
    ],
  },
  {
    id: 'child-and-teen',
    jumpLabel: label('child-and-teen'),
    title: 'Child and adolescent',
    about: 'Care for children and teenagers, with parents involved at every step.',
    items: [
      { label: 'Play therapy', slug: 'child-and-adolescent' },
      { label: 'Art therapy', slug: 'child-and-adolescent' },
      { label: 'Music therapy', slug: 'child-and-adolescent' },
      { label: 'Behavioural therapy', slug: 'child-and-adolescent' },
      { label: 'CBT for children', slug: 'child-and-adolescent' },
      { label: 'Social skills (autism, ADHD)', slug: 'child-and-adolescent' },
    ],
  },
  {
    id: 'sexual-health',
    jumpLabel: label('sexual-health'),
    title: 'Sexual and marital health',
    about: 'Confidential help for individuals and couples.',
    items: [
      { label: 'Sex therapy', slug: 'sexual-and-marital' },
      { label: 'Marital and couples therapy', slug: 'sexual-and-marital' },
      { label: 'CBT for sexual concerns', slug: 'sexual-and-marital' },
      { label: 'Trauma-focused therapy', slug: 'trauma' },
      { label: 'Stress management' },
    ],
  },
  {
    id: 'advanced-care',
    jumpLabel: 'Advanced treatments', // Figma W-13 label; lib/departments.ts says "Advanced care"
    title: 'Advanced treatments',
    about: 'Hospital-based treatments, planned by your psychiatrist.',
    items: [
      { label: 'ECT' },
      { label: 'Biofeedback training' },
      { label: 'Electrosleep therapy' },
      { label: 'Brain polariser therapy' },
    ],
  },
  {
    id: 'programmes',
    jumpLabel: 'Programmes',
    title: 'Programmes',
    about: 'Longer, structured care for recovery that needs more than appointments.',
    items: [
      { label: 'Psychiatric day care', slug: 'day-care' },
      { label: '100-day programme' },
      { label: 'Online consultation' },
    ],
  },
];
