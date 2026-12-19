# airportrank.blog SEO 工具与自动化检查配置（docs/SEO-TOOLS.md）

> 更新日期：2026-12-19 | 适用站点：`https://airportrank.blog/` | 框架：Astro 5.5.5（静态输出 `dist/`）

## 一、已启用免费工具清单

| 工具 / 能力 | 类型 | 用途与覆盖范围 | 运行方式 |
|---|---|---|---|
| `scripts/seo-audit.mjs` | 本地 Node.js 审计脚本（免费自建） | 全站 HTML 扫描：Title/Description 重复、H1/H2/H3 层级、Canonical、OG/Twitter、JSON-LD 校验、字数/薄内容、图片 Alt、内链入度/孤岛、关键词内耗、页面相似度 | `npm run audit`（先 `npm run build`） |
| `bing-blog-seo/scripts/check.mjs` | 已安装 Skill 免费脚本 | 静态输出可达性、HTML/XML 映射、`robots.txt` 与 `sitemap.xml` 基础校验 | `node "<skill>/scripts/check.mjs" dist https://airportrank.blog` |
| `bing-blog-seo/scripts/overlap.mjs` | 已安装 Skill 免费脚本 | Markdown/MDX 重复标题与长段落查重（本项目正文存于 `src/data/*.ts`，故由 `seo-audit.mjs` 补足 HTML 级相似度检测） | 按需运行 |
| `astro check` / `astro build` + `pagefind` | 构建与站内搜索 | 静态页面生成、路由校验与 Pagefind 全站检索索引生成 | `npm run build` |
| `chrome-devtools` MCP | 浏览器自动化验收 | 真实 Chromium 渲染、10 视口响应式检测、横向溢出检测、Core Web Vitals / Lighthouse 性能验收 | 验收阶段调用 |
| `astro-docs` MCP | 官方文档查询 | 确认 Astro 5.x 路由、SSG、JSON-LD 与性能配置 | 按需调用 |

## 二、未连接外部数据源与人工配合说明

当前工作区 **未连接** 以下外部搜索后台：
1. **Google Search Console (GSC)**：如需核验历史「2026-2027机场推荐」排名下降原因，请导出最近 28 天、3 个月、6 个月的 Performance CSV（含 Queries、Pages、Countries、Devices）及 Coverage/Indexing 报告。
2. **Bing Webmaster Tools (BWT)**：如需核验 Bing 抓取与收录波动，请导出 Search Performance、URL Inspection 与 Sitemaps 状态截图或 CSV。
3. **PageSpeed Insights / 线上 HTTP 状态**：本地已完成静态构建与无头浏览器实测；线上 Cloudflare 缓存、真实 HTTP 状态码与外链变化需生产环境侧人工核验。

## 三、自动化检查项对应表（15 项）

1. 全站 SEO 页面审计 → `scripts/seo-audit.mjs`
2. 全站关键词重复检测 → `scripts/seo-audit.mjs`（`cannibalizationSummary`）
3. Title 和 Description 重复检测 → `scripts/seo-audit.mjs`（`duplicateTitles` / `duplicateDescriptions`）
4. H1/H2 层级检测 → `scripts/seo-audit.mjs`（`h1Issues` + `h2Count`）
5. Canonical 检查 → `scripts/seo-audit.mjs`（`canonicalIssues`）
6. Sitemap 与 Robots 检查 → `bing-blog-seo/check.mjs` + `scripts/seo-audit.mjs`
7. HTTP 状态码检查 → 本地 `astro preview` + `chrome-devtools` 网络检查（线上状态需生产核验）
8. 404 和断链检查 → `scripts/seo-audit.mjs` + `check.mjs`
9. 页面索引状态检查 → `robotsMeta` 检查（线上索引需 GSC/BWT）
10. 结构化数据检查 → `scripts/seo-audit.mjs` JSON-LD 解析校验
11. 移动端响应式检查 → `chrome-devtools` 10 视口实测
12. Core Web Vitals 检查 → `chrome-devtools` Performance / Lighthouse 实测
13. 内容相似度检查 → `scripts/seo-audit.mjs`（16-char shingle Jaccard 相似度）
14. 内链孤岛检测 → `scripts/seo-audit.mjs`（`lowInlinkPagesUnder3`）
15. 页面关键词内耗检测 → `scripts/seo-audit.mjs`（`cannibalizationSummary`）
