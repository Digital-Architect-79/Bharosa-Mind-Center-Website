#!/usr/bin/env node
// IndexNow ping after a deploy (CI only, from deploy-web.sh). Submits only pages whose HTML really changed or that
// were removed, compared with the S3 ETags (MD5) captured before the upload. Bing, Yandex, Seznam and Naver
// re-crawl them within minutes; ChatGPT search reads Bing's index. Google does not use IndexNow (it reads the
// sitemap <lastmod>).
// The key is public by design: public/<32 hex>.txt holds it and proves the site owns the submission. No secret.
// Never fails the deploy: any error is printed and the script exits 0.
// Usage: node scripts/indexnow.mjs <before.tsv: "key<TAB>etag" per line> <dist dir> <host>
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const [beforeFile, dist, host] = process.argv.slice(2);

try {
  const key = (await readdir(dist)).map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
  if (!key) throw new Error('no IndexNow key file in dist');

  const before = new Map();
  for (const line of (await readFile(beforeFile, 'utf8')).split('\n')) {
    const [k, etag] = line.split('\t');
    if (k && etag) before.set(k, etag.replace(/"/g, ''));
  }

  const now = new Map();
  const walk = async (dir) => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, e.name);
      if (e.isDirectory()) await walk(p);
      else if (e.name.endsWith('.html')) now.set(p.slice(dist.length).replace(/^\/+/, ''), createHash('md5').update(await readFile(p)).digest('hex'));
    }
  };
  await walk(dist);

  // Only indexable pages (those in the sitemap) are submitted when changed; noindex pages are left alone.
  const indexable = new Set();
  for (const f of (await readdir(dist)).filter((f) => /^sitemap-\d+\.xml$/.test(f)))
    for (const [, loc] of (await readFile(join(dist, f), 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)) indexable.add(new URL(loc).pathname);

  const toUrl = (k) => `https://${host}/${k.replace(/index\.html$/, '')}`;
  const changed = [...now]
    .filter(([k, md5]) => before.get(k) !== md5 && indexable.has(new URL(toUrl(k)).pathname))
    .map(([k]) => k);
  const removed = [...before.keys()].filter((k) => !now.has(k));
  const urls = [...new Set([...changed, ...removed].filter((k) => !k.startsWith('404')).map(toUrl))].slice(0, 10000);

  if (!urls.length) {
    console.log('IndexNow: no page changed');
  } else {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }),
    });
    console.log(`IndexNow: ${urls.length} URL(s) submitted (${changed.length} changed, ${removed.length} removed), HTTP ${res.status}`);
    for (const u of urls.slice(0, 20)) console.log(`  ${u}`);
  }
} catch (e) {
  console.log(`IndexNow skipped: ${e instanceof Error ? e.message : e}`);
}
