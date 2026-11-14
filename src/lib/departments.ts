/** Department groups shown as tabs on the home page and as sections on /services/ (W-13). */
export const departments = [
  { id: 'psychiatry', label: 'Psychiatry' },
  { id: 'de-addiction', label: 'De-addiction' },
  { id: 'psychology', label: 'Psychology' },
  { id: 'child-and-teen', label: 'Child & teen' },
  { id: 'sexual-health', label: 'Sexual health' },
  { id: 'advanced-care', label: 'Advanced care' },
] as const;

export type DepartmentId = (typeof departments)[number]['id'];
