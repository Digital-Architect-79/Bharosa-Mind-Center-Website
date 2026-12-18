/**
 * Illustrations that move (ui/Art.astro with `live`). Each starts as a plain image. When the visitor scrolls near it,
 * the same file is put in the page as inline SVG, and when it is on screen it plays once (global.css, under 5 seconds).
 * Files are our own, same origin, and hold no scripts, styles or links (test/art.test.mjs). If anything fails, the
 * image simply stays.
 */
const still = matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
let count = 0;

async function makeLive(img: HTMLImageElement): Promise<HTMLElement | undefined> {
  const res = await fetch(img.currentSrc || img.src);
  if (!res.ok) return undefined;
  // Gradient and clip ids are unique inside one file only, so each copy on the page gets its own prefix.
  const scope = `art${++count}`;
  const text = (await res.text()).replace(/\bid="([^"]+)"/g, `id="${scope}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${scope}-$1)`);
  const svg = new DOMParser().parseFromString(text, 'image/svg+xml').documentElement;
  if (svg.nodeName !== 'svg') return undefined;
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.setAttribute('focusable', 'false');
  const box = document.createElement('div');
  box.className = `art-live ${img.className}`;
  box.setAttribute('aria-hidden', 'true');
  box.dataset.art = img.dataset.art ?? '';
  box.dataset.artLive = 'wait';
  box.append(document.importNode(svg, true));
  img.replaceWith(box);
  return box;
}

if (!still) {
  const onScreen = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.artLive = 'play';
        onScreen.unobserve(e.target);
      }
    },
    { threshold: 0.35 },
  );
  const near = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        near.unobserve(e.target);
        makeLive(e.target as HTMLImageElement).then((box) => box && onScreen.observe(box)).catch(() => {});
      }
    },
    { rootMargin: '300px' },
  );
  const start = () => document.querySelectorAll<HTMLImageElement>('img[data-art-live]').forEach((img) => near.observe(img));
  // After the page has loaded, so a drawing near the top never competes with the first paint.
  if (document.readyState === 'complete') start();
  else addEventListener('load', start, { once: true });
}

export {};
