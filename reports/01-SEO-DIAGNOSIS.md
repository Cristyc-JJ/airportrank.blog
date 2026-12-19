# 全站深度 SEO 诊断报告（reports/01-SEO-DIAGNOSIS.md）

> 诊断时间：2026-12-19 | 审计范围：`dist/` 全站 61 个静态 HTML 页面（60 个可索引页面 + `404.html`） | 工具：`scripts/seo-audit.mjs` + `bing-blog-seo/scripts/check.mjs` + Git 历史对比

---

## 一、历史排名消失专项调查：「2026–2027机场推荐」

结合代码库现有源码、`backup_v2` 历史版本与 `git log` 记录，对可能影响「2026–2027机场推荐」排名的 13 项因素（A–M）逐项核查如下：

| 因素 | 核查内容 | 实际证据 | 状态 |
|---|---|---|---|
| **A. 首页 Title / H1 变化** | Title 与 H1 结构对比 | V2 首页 Title 为 `2026–2027机场推荐排行榜｜机场榜 Rank（12家品牌巡检与套餐对比）`，H1 为 `2026–2027 机场推荐排行榜`。V5 改版后 Title 变为 `2026–2027机场推荐排行榜：12家机场品牌资料整理｜机场榜 Rank`；更重要的是 `HeroCover.astro` 将 `<h1>` 中的 `2026–2027` 放入 `.rc-sr-year`（`width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0)`），视觉年份移至 `aria-hidden="true"` 的 `<div>`。这导致核心年度词在语义 `<h1>` 中处于 CSS 1px 裁剪状态，且首页 Title 仍过度绑定年度词而非主词「机场推荐」。 | **已确认问题（高影响）** |
| **B. 排名页面 URL 是否变化** | 路由对比 | 历史核心 URL（`/`、`/guides/2026-2027-airport-guide/`、`/rankings/*`、`/brands/*`、`/plans/*`、`/knowledge/*`）均 100% 保留，未发生 URL 丢失。 | 正常 |
| **C. Canonical 指向错误** | 全站 60 页 Canonical 扫描 | 60 个可索引页 Canonical 均精确指向 `https://airportrank.blog{path}`（带尾斜线）。 | 正常 |
| **D. Sitemap 遗漏或信号失真** | `sitemap.xml` 扫描 | 包含全部 60 个页面，无遗漏；但 **全部 60 个 URL 的 `<lastmod>` 均硬编码为同一个静态日期 `2026-12-12`**，无法向 Google/Bing 传达各页面的真实更新频率。 | **已确认问题（中影响）** |
| **E. Robots 阻止抓取** | `public/robots.txt` | 内容为 `User-agent: * / Allow: / / Sitemap: https://airportrank.blog/sitemap.xml`，未阻止抓取。 | 正常 |
| **F. 意外 `noindex`** | 全站 meta robots 检查 | 60 个可索引页均无 `noindex`；但 `404.html` 未显式设置 `noindex, nofollow`。 | 低风险 |
| **G. 服务器异常 / 404 / 重定向** | 静态构建检查 | 本地 60 页均正常生成；**线上生产 HTTP 状态、Cloudflare 边缘缓存与跳转需人工在 GSC/BWT 核验**。 | **待验证** |
| **H. 首页与专题页关键词内耗** | `cannibalizationSummary` | **严重内耗**：`2026–2027机场推荐` 同时被 `/` 与 `/guides/2026-2027-airport-guide/` 争夺；`机场推荐` 出现在 **11 个页面** 的 Title/H1 中（`/`、`/guides/2026-2027-airport-guide/`、`/rankings/`、6 个 `/rankings/*`、`/faq/`、`/knowledge/iplc-explained/`）；`月付机场` 同时被 `/plans/monthly/` 和 `/rankings/monthly/` 争夺；`IPLC/IEPL` 同时被 4 个页面争夺。 | **已确认问题（高影响）** |
| **I. 内容大规模修改或薄内容稀释** | 全站正文长度扫描 | V5 首页正文 5,520 字符，但全站 **60 个可索引页中有 44 个页面正文不足 1,000 字符**：`/guides/2026-2027-airport-guide/` 仅 662 字符、11 家品牌页 640–852 字符、8 篇 `/knowledge/*` 仅 379–630 字符、`/methodology/` 仅 325 字符、`/about/` 仅 496 字符。大量薄内容拉低整站质量评估。 | **已确认问题（高影响）** |
| **J. 低价值/重复/相似页面** | Shingle 相似度检测 | `/knowledge/how-to-choose-nodes/` 与 `/knowledge/peak-hour-lag/` 相似度 0.258；`/brands/` 与 `/` 相似度 0.254；19 篇 `/service-lifecycle/*` 全部在 799–999 字符区间，缺乏与核心品牌/榜单的深度联动。 | **已确认问题（中影响）** |
| **K. 移动端内容缺失或渲染异常** | 代码与视口审查 | 需在修复后通过 `chrome-devtools` 10 视口实测确认。 | 待复测 |
| **L. 搜索引擎质量重估迹象** | GSC / BWT 后台数据 | **本地无 GSC 与 Bing Webmaster Tools 连接或导出文件**，无法确认展示、点击、CTR 与索引覆盖变化。 | **待验证（需后台数据）** |
| **M. 外部链接与整体流量变化** | 外链与历史曲线 | **本地无外链监控与 GSC 历史导出数据**，严禁猜测。 | **待验证（需后台数据）** |

---

## 二、全站诊断问题汇总与修复优先级

| 编号 | 发现的问题 | 严重程度 | 对排名可能造成的影响 | 证据 | 修复方案 | 优先级 | 是否需人工授权 |
|---|---|---|---|---|---|---|---|
| D-01 | 首页与 10 个子页面存在「机场推荐」「2026–2027机场推荐」关键词内耗 | **高** | 搜索引擎无法确定唯一权威承接页，导致权重分散与排名波动 | `seo-audit-raw.json`：`机场推荐` 命中 11 页，`2026–2027机场推荐` 命中 2 页 | 重建全站关键词映射：首页主攻「机场推荐」，新增 `/year/2026/` 与 `/year/2027/` 承接年度词，原 `/guides/2026-2027-airport-guide/` 聚焦「机场怎么选择」 | **P0** | 否（增量新增+标题优化，保留原 URL） |
| D-02 | `HeroCover.astro` 将 `<h1>` 年份置于 `1px` 隐藏裁剪区，且首页 Title 未将「机场推荐」置首 | **高** | 削弱核心词与年度词在 H1/Title 的显式语义权重 | `src/components/HeroCover.astro` L29-32, L128-134 | 首页 Title 改为 `机场推荐排行榜（2026–2027）：12家机场品牌评测与套餐对比｜机场榜 Rank`；H1 改为显式可见文本 `机场推荐：2026–2027年度机场排行榜与品牌评测` | **P0** | 否 |
| D-03 | 首页缺少统一 10 列对比总表、7 类场景推荐逻辑、品牌深度摘要与完整方法论直达 | **高** | 搜索「机场推荐」的用户与爬虫在首页无法一站式获取完整对比字段 | `src/pages/index.astro` 当前缺少统一字段对比表与多场景推荐模块 | 将首页升级为 10 模块「机场推荐」核心支柱页，保留现有品牌与视觉风格 | **P1** | 否 |
| D-04 | 44/60 页面正文低于 1,000 字符（含 11 家品牌页、8 篇知识文章、指南页、方法论页） | **高** | 整站内容深度偏薄，影响 Google Helpful Content 与 Bing 质量评估 | `seo-audit-raw.json` `thinPagesUnder1000Chars`（44 项） | 扩充 12 家品牌档案独立评测维度、升级 `/guides/2026-2027-airport-guide/`、深化 8 篇 `/knowledge/*`、`/methodology/`、`/about/` 与 `/plans/onetime/` | **P2** | 否 |
| D-05 | 缺少 `2026机场推荐` 与 `2027机场推荐` 独立年度专题页 | **中** | 年度长尾需求缺少差异化承接页，易与首页混淆 | `src/pages/` 无 `/year/2026/` 与 `/year/2027/` | 新建 `/year/2026/`（年度回顾与价格变化）与 `/year/2027/`（2027 选型标准与核验），内容明显差异化 | **P3** | 否 |
| D-06 | `sitemap.xml` 所有页面 `<lastmod>` 均相同（`2026-12-12`） | **中** | 无法提示爬虫哪些页面有实质性更新 | `src/pages/sitemap.xml.ts` L38 | 改为按页面类型读取各品牌/文章/专题真实 `updatedAt` | **P4** | 否 |
| D-07 | 全站 61 页缺少 `og:image` 与 `twitter:card`；`/` 与 `/rankings/*` 缺少 `ItemList` / `FAQPage` JSON-LD；`404.html` 缺少 `noindex` | **中** | 社交分享摘要缺失，富媒体结构化数据不完整 | `src/layouts/BaseLayout.astro`、`src/pages/404.astro` | 补齐 OG/Twitter 元数据、`ItemList` / `FAQPage` JSON-LD 与 `404` `noindex` | **P4** | 否 |
| D-08 | `src/data/` 缺少价格变动记录、核验日志与更新记录统一数据源 | **中** | 缺乏差异化原创数据资产与可信度背书 | `src/data/` 目录结构 | 建立 `src/data/updates.ts`（品牌/价格/榜单更新日志）并在方法论、首页与品牌页引用 | **P4** | 否 |
| D-09 | 缺少 GSC 与 BWT 真实历史搜索数据 | **高（信息缺口）** | 无法验证展示/点击/排名曲线与线上抓取异常 | `list_plugin_accounts` 无已连接后台 | 在 `docs/SEO-MONITORING.md` 标注「待接入」，需站长导出 CSV 后补充 | **P5** | **是（需人工提供数据）** |
