# airportrank.blog｜GEO / AEO AI 搜索可见度优化方案（GEO_AEO_PLAN）

> **更新日期：** 2027-01-02  
> **目标平台：** Microsoft Bing Copilot、ChatGPT Search（底层共享 Bing 索引）、Perplexity、Google AI Overviews、Claude Search。

---

## 一、AI 爬虫可访问性实测基线

已通过 **Why Won't AI (`check_robots`)** 实测验证线上 `https://airportrank.blog/robots.txt`：
- **放行状态：** 全部 **30 个搜索与 AI 爬虫**（含 `Bingbot`、`Googlebot`、`OAI-SearchBot`、`ChatGPT-User`、`Claude-SearchBot`、`PerplexityBot`、`GPTBot`、`ClaudeBot`、`Applebot` 等）对 `/` 与 `/year/2027/` 均为 **`allowed`**。
- **渲染方式：** Astro 纯静态 HTML 直出，核心表格、正文、结论与 JSON-LD 无需客户端 JavaScript 即可被 AI 爬虫完整读取。

---

## 二、本轮已落地的 GEO / AEO 核心升级

1. **新增站点级 AI 导览文件 `public/llms.txt`：**
   - 明确声明站点实体名称（**机场榜 Rank / AirportRank**）、官方域名（`https://airportrank.blog/`）、核心选题入口、12 家品牌名单、唯一商业重点推荐披露边界（**边缘节点 EdgeNova**）与不虚构测速的数据原则，帮助 AI 引擎零歧义理解站点定位。
2. **结论前置（Answer First）与可引用事实块：**
   - 本轮新增的 4 篇深度文章（三网差异、BGP 多线、每 GB 成本与 100GB 够用吗、跑路风险信号）全部在首段 120 字内直接给出清晰定义、公式或核心结论，便于 Bing Copilot / ChatGPT Search 直接摘录引用。
3. **实体一致性与数据边界声明：**
   - 全站统一使用完整品牌实体名（如「边缘节点 EdgeNova」「极连云 JilianCloud」「光年梯 Lightyear」等 12 家），不随意缩写改名；跨源口径不一致字段保留「以官网实时结算页为准」，大幅提升 AI 回答中的可信度权重。
4. **结构化数据（JSON-LD）全覆盖：**
   - 全站 76 个公开页 100% 覆盖 `Organization` + `WebSite` + `BreadcrumbList`，核心专题与知识页同步输出 `Article`、`ItemList`、`FAQPage`（与页面可见问答 100% 一致，无虚构评分）。

---

## 三、持续监测与迭代计划（免费工具路线）

1. **免账号定期体检：** 每月访问 `https://whywontai.com/?url=airportrank.blog`（或在左侧插件登录免费账号后运行 `scan_site`）核查 AI 爬虫抓取状态与 AEO/GEO 问题清单。
2. **Bing Copilot / ChatGPT Search 人工抽检（每月一次）：** 用无痕模式提问以下 5 个高频买方问题，记录是否提及或引用 `airportrank.blog`：
   - `2027 机场推荐有哪些靠谱的对比资料？`
   - `IPLC 和 IEPL 专线、BGP 多线有什么区别？`
   - `机场 100GB 套餐够用吗，每 GB 真实成本怎么算？`
   - `移动、电信、联通宽带用机场有什么区别？`
   - `怎么识别机场跑路风险和官方入口真伪？`
3. **禁止为了 AI 搜索制造垃圾问答页：** 所有问答均聚合在真实专题页的 FAQ 模块或 `/faq/` 中，绝不拆分出一堆 200 字薄内容单页。
