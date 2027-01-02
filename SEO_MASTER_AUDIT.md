# airportrank.blog｜全站 SEO 只读审计报告（SEO_MASTER_AUDIT）

> **审计日期：** 2027-01-02  
> **审计范围：** `https://airportrank.blog/`（线上真实抓取 + 本地 Astro 5.5.5 源码与 `dist/` 73 个静态页）  
> **基准提交：** `178d9c2`（工作区干净，未改任何线上源码）  
> **全站备份位置：** `backup_v4_20270102/`（89 个源文件，含 `src/`、`public/`、`scripts/`、核心配置）

---

## 一、插件与真实数据工具调用清单

严格遵守「不假装调用未授权工具、不虚构插件数据」原则：

| 工具 / 插件 | 当前状态 | 本轮实际调用与产出 |
|---|---|---|
| **Why Won't AI (`check_robots`)** | 可用（免账号免费） | 已实测 `https://airportrank.blog/robots.txt` 对全部 30 个搜索与 AI 爬虫的放行状态 |
| **Keenable (`search_web_pages` / `fetch_page_content`)** | 可用（免账号免费） | 已实测 `2027机场推荐` SERP 排名与前 10 竞品、`site:airportrank.blog` 收录抽样、线上 `/` 与 `/year/2027/` 实时正文 |
| **本地 `bing-blog-seo/scripts/check.mjs`** | 可用（本地免费） | 已扫描 `dist/` 72 个公开 HTML 与 `sitemap.xml`（0 致命阻断） |
| **本地 `scripts/seo-audit.mjs` + 深度元数据脚本** | 可用（本地免费） | 已逐页审计 73 个 HTML（Title、Description、H1、Canonical、JSON-LD、内链、图片 Alt、Sponsored 属性、相似度、内耗） |
| **Bing Webmaster Tools / Google Search Console** | **未接入 API/OAuth** | 无法直接拉取 7d/28d/90d/16m 展现、点击、CTR、平均排名；已在 `RANKING_PROTECTION.md` 预留站长 CSV 补录表 |
| **Why Won't AI 付费接口**（`get_bing_opportunities` 等） | **需付费套餐（未启用）** | 遵守纯免费规则不启用；站长可自行访问免费页面 `https://whywontai.com/?url=airportrank.blog` 查看基础评分 |
| **OpenSEO / Ahrefs** | **未安装/未授权** | 外链数量与搜索量数据留空待补，本轮以 Keenable 真实竞品页面作为竞争基线 |

---

## 二、站点架构与存量资产盘点

- **技术栈：** Astro `5.5.5` + `@astrojs/rss` `4.0.12` + `Pagefind` `1.3.0`，纯静态目录输出（`trailingSlash: 'always'`, `build.format: 'directory'`）。
- **页面总数：** 73 个 HTML（**72 个公开可索引页** + 1 个 `404.html` 标记 `noindex, nofollow`）。
- **全站页面分组分布：**
  - 首页 `/`：1 页（4,939 汉字，6 类 Schema，73 个站内入链）
  - 年度专题 `/year/`：2 页（`/year/2026/`、`/year/2027/`，其中 `/year/2027/` 含 3,718 汉字）
  - 排行榜专题 `/rankings/`：8 页（总览 + 7 个细分榜：`comprehensive`、`stable`、`value`、`cheap`、`monthly`、`dedicated`、`clash`）
  - 品牌档案 `/brands/`：13 页（目录 + 12 家品牌独立页，**边缘节点 EdgeNova** 为全站唯一商业重点推荐）
  - 套餐对比 `/plans/`：4 页（总览、`monthly`、`annual`、`onetime`）
  - 线路与选型知识 `/knowledge/`：19 页（目录 + 18 篇文章）
  - 购买与服务生命周期 `/service-lifecycle/`：20 页（目录 + 19 篇文章）
  - 综合指南与基础信任页：5 页（`/guides/2026-2027-airport-guide/`、`/methodology/`、`/faq/`、`/about/`、`/sitemap/`）

---

## 三、线上实时检索与竞品基线（Keenable 实测）

1. **核心词表现（2027-01-02 实时抓取）：**
   - 检索 `2027机场推荐 机场推荐2027 排行榜评测` 与 `"2027机场推荐" airportrank.blog year 2027` 时，**`https://airportrank.blog` 位列第 1**。
   - **关键现象：** 排在最前面的是首页 `/`，而专门承载年度主词的 `/year/2027/` 未进入 `site:airportrank.blog` 抽样前 10。
2. **前 10 活跃竞品画像：**
   - 综合榜单型：`jichangtuijianhub.blog`（38 家）、`jichangtz.blog`（34 家 + 491 条历史报价）、`2027jctuijian.blog`（34 家）、`jichangtuijianhub.world`（40 家天梯榜 + Key Takeaways 块）、`jichangtong.blog`（16 家）、`2027jichangsys.blog`。
   - 专题文章与开源清单型：`jichangzixun.blog`、`feijichang2027.blog`、`airportwiki.blog/annual/2027`、`github.com/everett7623/airport-recommendations`。
   - **我方差异化护城河：** 明确区分「唯一商业重点推荐（边缘节点 EdgeNova）」与「12 家客观核验字段」、不虚构测速探针、拥有 19 篇购买与售后生命周期专题（竞品普遍缺失）。
3. **爬虫放行实测（Why Won't AI `check_robots`）：**
   - `https://airportrank.blog/robots.txt` 对 **全部 30 个搜索与 AI 爬虫**（Googlebot、Bingbot、OAI-SearchBot、ChatGPT-User、Claude-SearchBot、PerplexityBot、GPTBot、ClaudeBot 等）均返回 `allowed`，且正确声明 `Sitemap: https://airportrank.blog/sitemap.xml`。

---

## 四、技术 SEO、内容与商业合规审计结果

### 已通过项（保持现状，严禁破坏）
- **重复元数据：** 0 个重复 Title，0 个重复 Meta Description。
- **H1 与 Canonical：** 72 个公开页全部为唯一 H1，全部具备自指规范 Canonical（`https://airportrank.blog/.../`）。
- **索引阻断：** 仅 `/404.html` 含 `noindex, nofollow`，全部 72 个公开页均为 `index, follow, max-image-preview:large`。
- **结构化数据（JSON-LD）：** 0 个 JSON 解析错误，72 页均含 `Organization`、`WebSite`、`BreadcrumbList`，核心页覆盖 `Article`、`ItemList`、`FAQPage`，无虚构 `AggregateRating`。
- **站内死链与孤立页：** 0 条站内断链，0 个入链少于 3 的孤立页，0 个少于 1000 字符的薄内容页。
- **商业外链属性：** 全站 12 家品牌推广入口的 `rel="sponsored nofollow noopener"` **0 违规**。

### 问题优先级清单（按 P0 → P1 → P2 排序）

| 优先级 | 问题分类 | 具体证据与影响面 | 建议处理方式（不破坏现有排名） |
|---|---|---|---|
| **P0-1** | **核心词同站内耗** | `scripts/seo-audit.mjs` 检出 `2027机场推荐` 同时落在 `/year/2027/` 与 `/methodology/`（`/methodology/` Title 开头即为 `2027机场推荐评测标准...`）；`机场推荐` 出现在 11 页 Title | 锁定首页 `/` 与 `/year/2027/` 不合并、不降权；将 `/methodology/` 的 Title 聚焦「机场评测标准与榜单核验方法论」，把 `2027机场推荐` 核心意图净让给 `/year/2027/` |
| **P0-2** | **无尾斜线 URL 被索引** | Keenable `site:airportrank.blog` 实测抓到 `https://airportrank.blog/plans`（无尾斜线），与 `trailingSlash: 'always'` 及 Canonical `/plans/` 不一致 | 核查线上边缘 301 重定向策略（`/plans` → `/plans/`），并复查全站源码确保无缺失尾斜线的内部链接 |
| **P0-3** | **首页图片缺 `alt`** | `dist/index.html` 检出 2 处 `<img>` 缺少非空 `alt` 属性，影响无障碍与 Bing 图片理解 | 仅补齐这两处精准语义 `alt`，不改动首页布局与文字 |
| **P1-1** | **缺少 `llms.txt`（GEO/AEO 缺口）** | `public/` 下无 `llms.txt`，AI 搜索引擎（ChatGPT Search / Perplexity / Bing Copilot）缺少站点权威索引摘要 | 新增 `public/llms.txt`，清晰声明站点定位、核心专题 URL、12 家品牌客观口径与唯一商业主推规则 |
| **P1-2** | **24 页 Title 偏长（43–63 字符）** | `/knowledge/clash-guide/`（63 字）、`/knowledge/android-client-guide/`（61 字）、`/knowledge/vless-trojan-hysteria2-comparison/`（59 字）、`/rankings/clash/`（58 字）等在 Bing 中文 SERP 中易被截断，拉低 CTR | **锁定高保护页不动**，对其余长尾知识页与非主榜页进行精简提炼（控制在 30–38 字符），并记录 `META_OPTIMIZATION.csv` |
| **P1-3** | **存在双 IndexNow Key 文件** | `public/` 下同时存在 `8dd9d52dbed24a5b94b9f042a372c353.txt` 与 `8e6a7e59c4544190b1a6cb98f8bc093a.txt`，而 `scripts/indexnow-submit.mjs` 仅使用后者 | **不擅自删除或推送**，提请站长确认旧 Key 是否仍绑定于 Bing 后台，确认后再清理 |
| **P1-4** | **50+ 原创选题体系缺口** | 当前 `/knowledge/` 18 篇 + `/service-lifecycle/` 19 篇 = 37 篇内容型文章，对比目标 50+ 篇尚有明显高意图长尾缺口（三网差异、BGP 原理、100GB 够用吗、每 GB 成本、v2rayN vs v2rayNG、跑路风险识别、原生 IP vs 机房 IP 等） | 先输出 `CONTENT_ROADMAP_2027.md`（50+ 选题规划与去重校验），再分批撰写高质量拟人化原创文章 |
| **P2-1** | **服务生命周期页轻度模板相似** | `service-lifecycle/` 下有 17 对页面文本相似度在 `0.252–0.368` 区间（最高：`expired-plan-account-status` 与 `plan-downgrade-timing` 为 `0.368`） | 不删除页面；后续迭代中逐步差异化开头与排查步骤骨架，避免新增同模板文章 |
| **P2-2** | **商业链接协议细节** | 榴莲云（`liulianyun`）入口使用 `http://` 明文链接（其余 11 家均为 `https://`） | 严格遵守规则**不擅自修改已核实商业链接**，仅记录提请站长核实官方是否支持 HTTPS |
| **P2-3** | **Sitemap `lastmod` 新鲜度** | 当前全站 `lastmod` 集中在 `2026-12-29`、`2026-12-19`、`2026-12-12`；进入 2027 年后仅在发生实质内容更新时按页更新真实日期 | 禁止批量伪造日期，仅随实质性优化同步更新对应页面 `lastmod` |

---

## 五、下一阶段执行建议

本轮只读审计、全站备份（`backup_v4_20270102/`）与排名保护台账（`RANKING_PROTECTION.md`）已全部落盘，**尚未改动任何网站源码**。待您确认优先级后，将按以下顺序推进：
1. **Phase 03（技术 SEO + GEO/AEO 基建）**：修复首页 2 处缺失 `alt`、优化 `/methodology/` 等非保护页的 Title 截断与内耗、新增 `public/llms.txt`、输出 `KEYWORD_MAPPING.csv` 与 `META_OPTIMIZATION.csv`。
2. **Phase 04–05（内容体系与内链权重升级）**：输出 `CONTENT_ROADMAP_2027.md`、`CONTENT_QUALITY_RULES.md`、`INTERNAL_LINK_PLAN.md`、`BACKLINK_GROWTH_PLAN.md`、`GEO_AEO_PLAN.md`，并按批次撰写高意图原创缺口文章、强化 `/year/2027/` 内链权重。
3. **Phase 07（本地全站构建与复验）**：执行 `npm run build` + Pagefind 验证 + 本地审计脚本复测 + 浏览器验收，交付 `SEO_CHANGELOG.md` 与 `FINAL_SEO_ACCEPTANCE.md`（不执行部署、推送与外部提交）。
