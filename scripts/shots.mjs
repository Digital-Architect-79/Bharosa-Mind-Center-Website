#!/usr/bin/env node
// Visual check: full-page screenshots of built pages at 1440 and 390, plus a horizontal-overflow check.
// Usage (after `pnpm build`): node scripts/shots.mjs <outDir> /banjara-hills/ /banjara-hills/doctors/ …
// In Git Bash prefix with MSYS_NO_PATHCONV=1 so "/banjara-hills/" is not rewritten to a Windows path.
// Serves dist/ itself on a free port; needs @playwright/test + chromium installed at the repo root.
// Note: after the lazy-load scroll pass, full-page captures can drop the sticky header from the top band.
// That is a capture artifact only; viewport screenshots show the header correctly.
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const [outDir, ...paths] = process.argv.slice(2);
if (!outDir || paths.length === 0) {
  console.error('usage: node scripts/shots.mjs <outDir> <path> [path…]');
  process.exit(2);
}
// DIST env (absolute, or relative to the repo root) lets parallel builds use separate output folders.
const DIST = process.env.DIST
  ? normalize(join(fileURLToPath(new URL('../', import.meta.url)), process.env.DIST, '/'))
  : fileURLToPath(new URL('../dist/', import.meta.url));
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain' };

const server = createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(DIST, p));
  if (!file.startsWith(normalize(DIST))) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
let failed = false;
// WIDTHS=375,768,1004,1440 overrides the default pair.
for (const width of (process.env.WIDTHS ?? '1440,390').split(',').map(Number)) {
  // Reduced motion: the scroll-driven fade-ins (D-044) would leave below-the-fold sections faded in a full-page capture.
  const page = await browser.newPage({ viewport: { width, height: width < 768 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  for (const path of paths) {
    const resp = await page.goto(`http://127.0.0.1:${port}${path}`, { waitUntil: 'networkidle' });
    const status = resp?.status() ?? 0;
    // Scroll through the page so lazy images load, then wait for every image to finish.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 30));
      }
      const settle = Promise.all(Array.from(document.images, (img) => (img.complete ? null : img.decode().catch(() => null))));
      await Promise.race([settle, new Promise((r) => setTimeout(r, 3000))]);
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(150); // let the sticky header settle back at the top before capture
    const broken = await page.evaluate(() => Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.currentSrc || i.src));
    if (broken.length) { failed = true; console.log(`  ✗ broken images on ${path}: ${broken.join(', ')}`); }
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    const name = `${path.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'root'}-${width}.png`;
    await page.screenshot({ path: join(outDir, name), fullPage: true });
    const flag = status !== 200 || overflow > 0 ? '  ✗' : '  ✓';
    if (status !== 200 || overflow > 0) failed = true;
    console.log(`${flag} ${width}px ${path} status=${status} overflowX=${overflow}px → ${name}`);
  }
  await page.close();
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);
