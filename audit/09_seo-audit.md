# SEO 审计报告（09_seo-audit.md）

- **审计对象**：`airportrank.blog`（机场榜 Rank）
- **构建产物**：41 个静态 HTML 页面 + `sitemap.xml` + `rss.xml` + `robots.txt` + Pagefind（索引 41 页 / 3633 词 / `zh-cn`）

## 一、SEO 核查项
- [x] **独立 Title / H1 / Meta Description**：首页、8 个榜单页、12 个品牌详情页、4 个套餐价格页、知识库、FAQ、方法论与关于页均拥有独立 Title、H1 与 Meta Description。
- [x] **Canonical 与 OpenGraph**：由 `BaseLayout.astro` 统一基于 `https://airportrank.blog` 与 `trailingSlash: 'always'` 输出规范链接。
- [x] **JSON-LD 结构化数据**：全站 `WebSite`、12 个品牌详情页 `Review`、FAQ 页 `FAQPage`。
- [x] **技术索引**：`/sitemap.xml`、`/sitemap/`（HTML Sitemap）、`/rss.xml`、`/robots.txt` 全部随构建生成。
- [x] **关键词防堆砌与防自相残杀**：`2026–2027机场推荐` 落于首页与指南页；榜单词落入 `/rankings/*`；品牌词落入 `/brands/*`；套餐词落入 `/plans/*`；线路词落入 `/knowledge/*`。
