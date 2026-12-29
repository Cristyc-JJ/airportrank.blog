# 05 · GEO / AEO、Google 与 Bing 专项优化及元信息报告

- **核验日期**：2026-12-29

## 一、GEO / AEO 优化实施明细

1. **品牌实体与编辑透明化**：
   - `BaseLayout.astro` 升级 `Organization`（补全 `logo`、`description`、`alternateName`）与 `WebSite`（补全 `inLanguage: 'zh-CN'`）。
   - 在 `/about/`、`/year/2027/`、`/guides/2026-2027-airport-guide/`、`/brands/[slug]/` 与 `/knowledge/[slug]/` 统一呈现「资料来源」「最近复核日期」「商业主推透明声明」与「不伪造测速声明」。
2. **结构化数据（JSON-LD）全覆盖且 100% 与可见内容一致**：
   - 首页：`Organization` + `WebSite` + `BreadcrumbList` + `ItemList` + `FAQPage`
   - `/year/2027/`：由单一 `Article` 升级为 `Article` + `ItemList`（12 家品牌）+ `FAQPage`（5 问）
   - `/guides/2026-2027-airport-guide/`：升级为 `Article` + `HowTo`（4 步）+ `FAQPage`（5 问）
   - `/knowledge/[slug]/`：全部 8 篇新增 `FAQPage`，4 篇实操教程（Clash、Shadowrocket、晚高峰排障、订阅失效）新增 `HowTo` 结构化数据与速览步骤卡
   - `/brands/[slug]/`：完善 `Article`（含 `publisher`、`mainEntityOfPage`）+ `FAQPage`
   - `/service-lifecycle/[slug]/`：完善 `Article`（含 `publisher`、`mainEntityOfPage`）+ `FAQPage`

## 二、页面 Title 与 Meta Description 优化

- 修复 `/year/2027/`、`/guides/2026-2027-airport-guide/`、`/rankings/`、`/rankings/*`、`/plans/monthly/`、`/plans/annual/`、`/plans/onetime/`、`/about/`、`/brands/[slug]/` 与 `/knowledge/[slug]/` 的短描述问题，Meta Description 普遍扩充至 73–123 字符，围绕真实搜索意图自然覆盖核心词，全站 0 重复标题、0 重复描述。

## 三、Google Search Console 与 Bing Webmaster Tools 专项清单

### 已完成项（本地构建与线上静态核验）
- `robots.txt`、`sitemap.xml`（62 URL，真实 `lastmod`）、Canonical、无 JS 阻断正文（纯 Astro 静态 HTML）、移动端响应式表格与布局均已验证通过。
- 站内已有 IndexNow Key 文件（`public/8dd9d52dbed24a5b94b9f042a372c353.txt`、`public/8e6a7e59c4544190b1a6cb98f8bc093a.txt`）及提交脚本 `scripts/indexnow-submit.mjs`（本轮未在生产部署前提前推送，待 GitHub 推送并触发线上部署完成后再按需提交实际更新的 URL）。

### 需站长在后台人工核对的观察清单（无后台 API 权限，不编造数据）
1. **Google Search Console（7 天 / 28 天复查）**：
   - 检查「网页索引」中「已发现 - 尚未编入索引」和「已抓取 - 尚未编入索引」队列是否随内容扩充下降；
   - 使用网址检查工具重点抽查 `/`、`/year/2027/`、`/guides/2026-2027-airport-guide/`、`/brands/edgenova/`、`/knowledge/clash-guide/` 的 Google 选定 Canonical；
   - 重新核对 `https://airportrank.blog/sitemap.xml` 读取状态。
2. **Bing Webmaster Tools（7 天 / 28 天复查）**：
   - 在 Site Scan 复查此前「Meta Description 太短」「内容单薄」告警是否清零；
   - 部署上线后，可运行 `node scripts/indexnow-submit.mjs` 仅针对本次实质更新的 URL 推送 IndexNow（注意：通知成功不等于立即可收录）；
   - 外部高权重入站链接（Backlinks）需通过长期内容引用与合规站外曝光建设，无法通过站内代码直接伪造。
