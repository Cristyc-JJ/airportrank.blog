import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { BRANDS } from '../data/brands';
import { RANKING_LISTS } from '../data/rankings';
import { KNOWLEDGE_ARTICLES } from '../data/knowledge';
import { LIFECYCLE_ARTICLES } from '../data/lifecycle';

export const GET: APIRoute = () => {
  const staticRoutes = [
    '/',
    '/guides/2026-2027-airport-guide/',
    '/rankings/',
    '/brands/',
    '/plans/',
    '/plans/monthly/',
    '/plans/annual/',
    '/plans/onetime/',
    '/knowledge/',
    '/service-lifecycle/',
    '/faq/',
    '/methodology/',
    '/about/',
    '/sitemap/',
  ];

  const allRoutes = [
    ...staticRoutes,
    ...RANKING_LISTS.map((r) => `/rankings/${r.slug}/`),
    ...BRANDS.map((b) => `/brands/${b.slug}/`),
    ...KNOWLEDGE_ARTICLES.map((a) => `/knowledge/${a.slug}/`),
    ...LIFECYCLE_ARTICLES.map((a) => `/service-lifecycle/${a.slug}/`),
  ];

  const urls = allRoutes
    .map(
      (path) => `  <url>
    <loc>${SITE.url}${path}</loc>
    <lastmod>${SITE.updatedDate}</lastmod>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
