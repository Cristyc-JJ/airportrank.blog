# 07 · V3.0 2027机场推荐核心关键词增长专项交付报告

- **项目站点**：`https://airportrank.blog/`（机场榜 Rank）
- **交付日期**：2026-12-29
- **当前站点规模**：73 页（72 个可收录正式页 + `/404`，Sitemap 收录 72 URL）

## 一、核心 8 大关键词到唯一承载 URL 映射表（0 内耗）

| 序号 | 目标核心关键词 | 唯一主承载 URL | 处理方式 | 正文字数 | 入链数 | 结构化数据 |
| :---: | :--- | :--- | :--- | ---: | ---: | :--- |
| 1 | **机场推荐** | `/` | 保留原 URL 升级内链与矩阵 | 9,651 | 227 | `ItemList` + `FAQPage` |
| 2 | **2027机场推荐** | `/year/2027/` | 升级独立 Title/H1 与支柱正文 | 6,200 | 245 | `Article` + `ItemList` + `FAQPage` |
| 3 | **2027机场排行榜** | `/rankings/comprehensive/` | 保留原 URL 深度扩充榜单解析 | 2,594 | 232 | `ItemList` + `FAQPage` |
| 4 | **机场推荐评测标准** | `/methodology/` | 深度重写 7 项核验维度与 FAQ | 2,669 | 79 | `Article` + `FAQPage` |
| 5 | **稳定机场推荐** | `/rankings/stable/` | 深度扩充专线/多入口选型与风控 | 2,292 | 237 | `ItemList` + `FAQPage` |
| 6 | **便宜机场推荐** | `/rankings/cheap/` | 深度扩充 ¥15–¥25 合理门槛分析 | 2,346 | 234 | `ItemList` + `FAQPage` |
| 7 | **性价比机场推荐** | `/rankings/value/` | 深度扩充每 GB 单价与 1× 倍率公式 | 2,347 | 234 | `ItemList` + `FAQPage` |
| 8 | **专线机场推荐** | `/rankings/dedicated/` | 深度扩充 IPLC/IEPL/BGP 架构对比 | 2,043 | 230 | `ItemList` + `FAQPage` |
| 9 | **新手机场推荐** | `/knowledge/beginner-airport-guide/` | **新增核心缺口专题** | 2,906 | 13 | `Article` + `HowTo` + `FAQPage` |

> 同步升级了 `/rankings/monthly/`（1,921 字）、`/rankings/clash/`（2,500 字）与 `/knowledge/`（2,732 字）。

## 二、20 项专题缺口盘点与新增 10 篇高价值原创文章

按「优先升级已有 URL、严禁同词重复建页」原则，对 20 个高意图专题逐一核查：
- **10 个主题已由站内现有 URL 承接**：直接深度升级原页面（`/`、`/year/2027/`、`/rankings/comprehensive/`、`/rankings/stable/`、`/rankings/cheap/`、`/rankings/value/`、`/rankings/dedicated/`、`/rankings/monthly/`、`/methodology/`、`/knowledge/clash-guide/` & `/knowledge/shadowrocket-guide/`），完整保留历史收录资产。
- **10 个真实内容缺口 → 新建 10 篇拟人化深度专题（全部独立 Title/H1/FAQ/内链）**：

| # | 新增 URL | 独立目标关键词 | 正文字数 | 站内入链 | Schema |
| :---: | :--- | :--- | ---: | ---: | :--- |
| 1 | `/knowledge/beginner-airport-guide/` | 新手机场推荐 | 2,906 | 13 | `Article` + `HowTo` + `FAQPage` |
| 2 | `/knowledge/vless-trojan-hysteria2-comparison/` | VLESS Trojan Hysteria2 协议区别 | 2,326 | 9 | `Article` + `FAQPage` |
| 3 | `/knowledge/sing-box-client-guide/` | sing-box 客户端入门教程 | 2,262 | 11 | `Article` + `HowTo` + `FAQPage` |
| 4 | `/knowledge/android-client-guide/` | 安卓手机机场客户端教程 | 2,133 | 9 | `Article` + `HowTo` + `FAQPage` |
| 5 | `/knowledge/ai-tools-airport-guide/` | ChatGPT Claude Gemini 机场选节点 | 1,996 | 8 | `Article` + `FAQPage` |
| 6 | `/knowledge/streaming-unlock-guide/` | 流媒体解锁与原生 IP 区别 | 1,883 | 8 | `Article` + `FAQPage` |
| 7 | `/knowledge/traffic-multiplier-explained/` | 机场流量倍率是什么意思 | 1,855 | 8 | `Article` + `FAQPage` |
| 8 | `/knowledge/airport-runaway-risk-guide/` | 怎么降低机场跑路风险 | 1,768 | 8 | `Article` + `FAQPage` |
| 9 | `/knowledge/monthly-vs-annual-vs-onetime/` | 机场月付年付不限时流量包怎么选 | 1,727 | 9 | `Article` + `FAQPage` |
| 10 | `/knowledge/multi-device-router-guide/` | 多设备与软路由怎么选机场 | 1,699 | 7 | `Article` + `FAQPage` |

## 三、质量审计与重复内容检查结果

- **Astro 静态构建**：`npm.cmd run build` 成功，生成 **73** 页，Pagefind 全站搜索已同步重建。
- **技术 SEO 审计（`scripts/seo-audit.mjs`）**：
  - `duplicateTitles`: **0**
  - `duplicateDescriptions`: **0**
  - `h1Issues`: **0**
  - `canonicalIssues`: **0**
  - `jsonLdErrors`: **0**
  - `thinPagesUnder1000Chars`: **0**
  - `lowInlinkPagesUnder3`: **0**
  - `missingAltImgs`: **0**
  - `highSimilarityPairs`（重复/高度相似内容对）: **0**
- **Bing 爬虫静态巡检（`bing-blog-seo/scripts/check.mjs`）**：`html: 72`, `reachable: 72`, `xmlFiles: 1`, `mappedFiles: 72`, `issues: []`。

## 四、Google Search Console 与 Bing Webmaster 后续核查清单

1. **IndexNow**：本次已对 10 篇新增专题 URL + 9 个核心升级 URL 提交 IndexNow 通知（提示：通知接收 `200 OK` 不等于立即收录）。
2. **Google Search Console**：在「站点地图」确认 `https://airportrank.blog/sitemap.xml` 已识别最新 72 个 URL，并优先使用「网址检查」抽查 `/year/2027/`、`/rankings/comprehensive/`、`/methodology/` 与 `/knowledge/beginner-airport-guide/`。
3. **Bing Webmaster Tools**：7 天后复查新增 10 篇专题抓取记录，28 天后观察 8 大核心词与长尾词曝光趋势。
