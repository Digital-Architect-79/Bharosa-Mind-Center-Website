/**
 * Illustrations (Figma page "22 Web · Illustrations", approved by the owner 2026-12-18).
 * One SVG per name in src/assets/art, drawn on the same 2000×1000 grid and in the same style as the article covers in
 * src/assets/blog. Service drawings are named after the service slug, so a service page finds its own drawing.
 * Objects and nature only: no people, faces or hands (owner rule for illustrations).
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/art/*.svg', { eager: true });

const art: Record<string, ImageMetadata> = Object.fromEntries(
  Object.entries(files).map(([path, mod]) => [path.slice(path.lastIndexOf('/') + 1, -'.svg'.length), mod.default]),
);

/** Page drawings that are not tied to one service. */
export const PAGE_ART = [
  'services-hub', 'step-call', 'step-card', 'step-plan', 'home-care', 'families', 'news', 'faqs', 'internship',
  'privacy', 'terms', 'refund', 'not-found', 'success', 'first-visit-bag', 'about-tree', 'contact-hero', 'location',
  'long-stay', 'routine', 'quiet-days', 'admission',
] as const;

export type ArtName = string;

/** The drawing with this name, or undefined (callers then render nothing). */
export function artImage(name: ArtName | undefined | null): ImageMetadata | undefined {
  return name ? art[name] : undefined;
}

/** All drawing names, for tests. */
export const artNames = (): string[] => Object.keys(art).sort();

/** /services/ department headings: the drawing of each department's main service. */
export const departmentArt: Record<string, ArtName> = {
  psychiatry: 'psychiatry-consultation',
  'de-addiction': 'alcohol-and-drugs',
  psychology: 'counselling-and-therapy',
  'child-and-teen': 'child-and-adolescent',
  'sexual-health': 'sexual-and-marital',
  'advanced-care': 'emergency-psychiatry',
  programmes: 'day-care',
};

/** Article category pages: the drawing of the matching service. */
export const categoryArt: Record<string, ArtName> = {
  anxiety: 'anxiety',
  'children-and-teens': 'child-and-adolescent',
  depression: 'depression',
  families: 'families',
  'first-visit': 'first-visit-bag',
  sleep: 'sleep',
  stress: 'stress-and-burnout',
  treatment: 'step-plan',
};
