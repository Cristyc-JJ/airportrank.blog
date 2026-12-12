import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { KNOWLEDGE_ARTICLES } from '../data/knowledge';
import { BRANDS } from '../data/brands';
import { LIFECYCLE_ARTICLES } from '../data/lifecycle';

export const GET: APIRoute = (context) => {
  const items = [
    ...LIFECYCLE_ARTICLES.slice(0, 10).map((a) => ({
      title: a.title,
      description: a.description,
      pubDate: new Date(a.updatedAt),
      link: `/service-lifecycle/${a.slug}/`,
    })),
    ...KNOWLEDGE_ARTICLES.map((a) => ({
      title: a.title,
      description: a.summary,
      pubDate: new Date(a.updatedAt),
      link: `/knowledge/${a.slug}/`,
    })),
    ...BRANDS.slice(0, 4).map((b) => ({
      title: `${b.zhName}（${b.enName}）品牌档案与套餐更新`,
      description: b.summary,
      pubDate: new Date(b.updatedAt),
      link: `/brands/${b.slug}/`,
    })),
  ];

  return rss({
    title: `${SITE.zhName} - 2026–2027 机场推荐排行榜`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
  });
};
