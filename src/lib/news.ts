import { getCollection, type CollectionEntry } from 'astro:content';

export type NewsItem = CollectionEntry<'updates'>;

/** URL slug of a news item: its file name without the leading date ("2026-10-19-bathukamma-celebrations" → "bathukamma-celebrations"). */
export const newsSlug = (item: NewsItem) => item.id.replace(/^\d{4}-\d{2}-\d{2}-/, '');

/** Shown items, newest first. */
export async function getNews() {
  return (await getCollection('updates', (u) => u.data.show)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Image for cards: `cardPhoto`, else the main photo. */
export const cardImage = (item: NewsItem) =>
  item.data.cardPhoto
    ? { src: item.data.cardPhoto, alt: item.data.cardPhotoAlt ?? '' }
    : item.data.photo
      ? { src: item.data.photo, alt: item.data.photoAlt ?? '' }
      : undefined;

export const newsDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
export const isoDay = (d: Date) => d.toISOString().slice(0, 10);
