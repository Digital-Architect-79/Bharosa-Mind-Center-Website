/**
 * Web app manifest: the name and icon used by "Add to Home Screen". The icon is the brand mark from src/assets,
 * resized at build time. No service worker and no offline mode: this only names the shortcut.
 */
import type { APIRoute } from 'astro';
import { getImage } from 'astro:assets';
import mark from '@/assets/brand/mark.png';
import { routes, site } from '@/lib/site';

export const GET: APIRoute = async () => {
  const icon = await getImage({ src: mark, width: 192, height: 192, format: 'png' });
  const body = {
    name: site.name,
    short_name: 'Bharosa',
    start_url: routes.home,
    scope: '/',
    display: 'browser',
    background_color: '#fffaf0',
    theme_color: '#fffaf0',
    icons: [
      { src: icon.src, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png', purpose: 'any' },
    ],
  };
  return new Response(JSON.stringify(body, null, 2), { headers: { 'Content-Type': 'application/manifest+json' } });
};
