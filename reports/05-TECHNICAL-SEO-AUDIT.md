# 技术 SEO 审计报告（reports/05-TECHNICAL-SEO-AUDIT.md）

> 审计时间：2026-12-19 | 工具：`scripts/seo-audit.mjs` + `bing-blog-seo/scripts/check.mjs`

| 检查项 | 审计结果 | 证据 |
|---|---|---|
| 静态构建页面数 | **63 个 HTML**（62 个可索引页 + `404.html`） | `npm run build` / `seo-audit.mjs` |
| Title 唯一性 | **0 个重复** | `duplicateTitles: []` |
| Description 唯一性 | **0 个重复** | `duplicateDescriptions: []` |
| H1 唯一性 | **63/63 仅含 1 个 H1**（首页已移除 `1px` 裁剪隐藏文本） | `h1Issues: []` |
| Canonical 规范性 | **62/62 精确匹配** `https://airportrank.blog{path}`；`404.html` 设为 `noindex, nofollow` | `canonicalIssues: []` |
| OG 与 Twitter Card | **63/63 均已补齐** `og:image` 与 `twitter:card` | `missingOgImageCount: 0`, `missingTwitterCardCount: 0` |
| XML Sitemap | **62/62 可索引 URL 全部收录**，按内容维度输出真实 `lastmod`（`2026-12-19` / `2026-12-12`） | `sitemapUrlCount: 62` |
| `robots.txt` | 显式放行 `*`、`Googlebot`、`Bingbot` 并声明 Sitemap | `public/robots.txt` |
| 图片 Alt | **0 个缺失** | `missingAltImgs: []` |
