/**
 * Portraits with the background taken away, for the windows on /doctors/ (W-04). Same photo, same person: only the
 * background is gone and every head is at the same size and height. In src/assets/{doctors,team}/cutouts/.
 *
 * A cut-out belongs to one photo, not to a person. So when a photo is replaced or taken down, in Sanity or in this repo,
 * its cut-out goes with it: the window shows the new photo as it is, or the initials, until the new one has a cut-out.
 */
import type { ImageMetadata } from 'astro';
import { cutFrom } from './cutouts-from.ts';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/{doctors,team}/cutouts/*.webp', { eager: true });
const byName = new Map(Object.entries(files).map(([path, mod]) => [path.slice(path.lastIndexOf('/') + 1, -'.webp'.length), mod.default]));
const byPhoto = new Map(Object.entries(cutFrom).map(([name, sha1]) => [sha1, byName.get(name)]));

/** The cut-out made from this photo. Sanity names a photo by its SHA-1 ("d128…ea25-1320x1650"); ours have a name. */
export function cutoutOf(photo: ImageMetadata | undefined): ImageMetadata | undefined {
  const file = photo?.src.split('/').pop()?.split(/[?.]/)[0] ?? '';
  return byName.get(file) ?? byPhoto.get(file.split('-')[0]!);
}
