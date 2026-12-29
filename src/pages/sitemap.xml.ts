import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { BRANDS } from '../data/brands';
import { RANKING_LISTS } from '../data/rankings';
import { KNOWLEDGE_ARTICLES } from '../data/knowledge';
import { LIFECYCLE_ARTICLES } from '../data/lifecycle';

export const GET: APIRoute = () => {
  const staticEntries: { path: string; lastmod: string }[] = [
    { path: '/', lastmod: SITE.updatedDate },
    { path: '/year/2026/', lastmod: '2026-12-19' },
    { path: '/year/2027/', lastmod: SITE.updatedDate },
    { path: '/guides/2026-2027-airport-guide/', lastmod: SITE.updatedDate },
    { path: '/rankings/', lastmod: SITE.updatedDate },
    { path: '/brands/', lastmod: SITE.updatedDate },
    { path: '/plans/', lastmod: SITE.updatedDate },
    { path: '/plans/monthly/', lastmod: SITE.updatedDate },
    { path: '/plans/annual/', lastmod: SITE.updatedDate },
    { path: '/plans/onetime/', lastmod: SITE.updatedDate },
    { path: '/knowledge/', lastmod: SITE.updatedDate },
    { path: '/service-lifecycle/', lastmod: SITE.updatedDate },
    { path: '/faq/', lastmod: SITE.updatedDate },
    { path: '/methodology/', lastmod: SITE.updatedDate },
    { path: '/about/', lastmod: SITE.updatedDate },
    { path: '/sitemap/', lastmod: '2026-12-19' },
  ];

  const allEntries = [
    ...staticEntries,
    ...RANKING_LISTS.map((r) => ({ path: `/rankings/${r.slug}/`, lastmod: r.updatedAt })),
    ...BRANDS.map((b) => ({ path: `/brands/${b.slug}/`, lastmod: b.updatedAt })),
    ...KNOWLEDGE_ARTICLES.map((a) => ({ path: `/knowledge/${a.slug}/`, lastmod: a.updatedAt })),
    ...LIFECYCLE_ARTICLES.map((a) => ({ path: `/service-lifecycle/${a.slug}/`, lastmod: a.updatedAt })),
  ];

  const urls = allEntries
    .map(
      (entry) => `  <url>
    <loc>${SITE.url}${entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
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
