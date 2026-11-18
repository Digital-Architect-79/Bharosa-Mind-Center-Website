/**
 * /blog/rss.xml: RSS 2.0 feed of published articles, newest first. Search engines read feeds as a fast discovery
 * signal for new and updated articles (it can also be submitted in Search Console next to the sitemap).
 * Built at build time from the same collection as the blog; no dependency, no script on the page.
 */
import type { APIRoute } from 'astro';
import { getPublishedPosts, modifiedOn } from '@/components/blog/posts';
import { routes, site } from '@/lib/site';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site: astroSite }) => {
  const base = astroSite ?? new URL('https://www.bharosamindcenter.com');
  const url = (path: string) => new URL(path, base).href;
  const posts = await getPublishedPosts();
  const newest = posts.length ? Math.max(...posts.map((p) => modifiedOn(p).getTime())) : Date.now();

  const items = posts.map((p) => {
    const link = url(routes.post(p.id));
    return [
      '    <item>',
      `      <title>${esc(p.data.seo.title || p.data.title)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <description>${esc(p.data.seo.description || p.data.excerpt)}</description>`,
      `      <category>${esc(p.data.category)}</category>`,
      `      <pubDate>${p.data.publishedOn.toUTCString()}</pubDate>`,
      '    </item>',
    ].join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${esc(`${site.name} articles`)}</title>`,
    `    <link>${url(routes.blog)}</link>`,
    `    <atom:link href="${url(routes.blogRss)}" rel="self" type="application/rss+xml" />`,
    `    <description>${esc(`Mental health guides from ${site.name}.`)}</description>`,
    '    <language>en-IN</language>',
    `    <lastBuildDate>${new Date(newest).toUTCString()}</lastBuildDate>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
