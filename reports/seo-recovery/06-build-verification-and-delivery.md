# 06 · 构建测试、人工待确认清单与 Git 交付报告

- **执行日期**：2026-12-29
- **仓库地址**：`https://github.com/Cristyc-JJ/airportrank.blog.git`

## 一、构建与回归验收结果

- **Astro 静态构建**：`npm.cmd run build` 成功（耗时 1.49s），输出 **63** 个 HTML 页面 + `sitemap.xml` + `rss.xml`。
- **Pagefind 站内搜索索引**：成功索引 **63** 个页面、**15,811** 词条（zh-cn）。
- **自动化 SEO 审计（`scripts/seo-audit.mjs`）**：
  - `duplicateTitles`: 0
  - `duplicateDescriptions`: 0
  - `h1Issues`: 0
  - `canonicalIssues`: 0
  - `jsonLdErrors`: 0
  - `lowInlinkPagesUnder3`: 0
  - `missingAltImgs`: 0
  - `highSimilarityPairs`: 0
  - `thinPagesUnder1000Chars`: 从 24 页大幅降至 3 页（均为 `service-lifecycle` 细分子页，964–996 字）
- **Bing 抓取静态初筛（`bing-blog-seo/scripts/check.mjs`）**：`html: 62`, `reachable: 62`, `xmlFiles: 1`, `mappedFiles: 62`, `issues: []`。
- **视觉与 URL 保护**：保留原有全部视觉设计、导航、组件与 URL 结构，未删除任何已有文章或改变 Canonical。

## 二、需人工确认事项清单（未自行编造）

1. **6 家品牌具体月流量 GB 数与倍率待核实**：云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速目前仅有 7 折月付起步价口径，缺少明确月流量与年付明细，已在页面标为「待核实」，建议站长在对应官方面板实查后补充进 `src/data/brands.ts`。
2. **各品牌客服响应时段与退款细则**：目前 12 家品牌均未公开标准化 SLA 与退款百分比条款，已统一标注以官网实时服务条款为准。
3. **线上部署后的 IndexNow 推送与 GSC/Bing 后台复核**：代码推送至 GitHub 并完成线上构建部署后，请站长在 Google Search Console 与 Bing Webmaster Tools 核查索引变化，并按需执行 IndexNow 提交。
