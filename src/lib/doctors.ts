import { getCollection, type CollectionEntry } from 'astro:content';

/** Doctors shown on the site for Banjara Hills: confirmed (`listed: true`, D-044), in display order. */
export async function listedDoctors(): Promise<CollectionEntry<'doctors'>[]> {
  const doctors = await getCollection('doctors', (d) => d.data.branch === 'banjara-hills' && d.data.listed);
  return doctors.sort((a, b) => a.data.order - b.data.order);
}
