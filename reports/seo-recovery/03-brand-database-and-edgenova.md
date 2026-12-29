# 03 · 品牌数据库修复与边缘节点主推体系报告

- **数据源**：`src/data/brands.ts`、`src/data/updates.ts`
- **核验日期**：2026-12-29
- **覆盖品牌**：全部 12 家收录品牌

## 一、品牌数据库字段补全与一致性修复

1. **新增结构化字段（12/12 家全部补全）**：
   - `pros`（客观资料亮点）
   - `cons`（局限与核对提醒）
   - `suitableFor`（适用人群参考）
   - `supportChannel`（客服渠道，未公开确认的统一标注待核实）
   - `refundPolicy`（退款政策，如实标注以官网实时服务条款为准）
2. **修复的跨文件数据冲突（4 处）**：
   - 修正 `光年梯 Lightyear` 在 `HomeComparisonMatrix.astro`、`updates.ts`、`year/2027.astro`、`guides/2026-2027-airport-guide.astro` 中的 `¥25/300GB` 旧口径冲突，统一对齐 `brands.ts` 的 `¥18/110GB`、`¥34/220GB`、`¥68/450GB`。
   - 修正 `HomeComparisonMatrix.astro` 中“飞速世界”笔误为“速界（SpeedWorld）”。
   - 修正 `HomeComparisonMatrix.astro` 中“边缘节点体验档（待核实）”为“边缘节点体验小包（¥15/50GB，已核实）”。
   - 修正 `src/data/faq.ts` 中“榜宝 RankBot”称谓为全站统一的“团团 Ranky”。

## 二、12 家品牌核验状态汇总（严禁虚构）

| # | 品牌 | 核验状态 | 需人工在官网二次确认的待核实项 |
| :--- | :--- | :--- | :--- |
| 01 | **边缘节点 EdgeNova**（唯一主推） | **全系主力档已核实** | 客服响应时段与具体退款细则以官网条款为准 |
| 02 | 极连云 JilianCloud | 部分待核实 | 季付/半年付具体折扣、同时在线设备上限、退款条款 |
| 03 | 光年梯 Lightyear | 部分待核实 | 一次性流量包、部分节点倍率、设备上限与退款条款 |
| 04 | 速界 SpeedWorld | 部分待核实 | 外部 ¥15 活动起步对应流量、一次性流量包、设备上限 |
| 05 | 快狸 KuaiLi | 部分待核实 | 季付/年付/一次性价格、设备上限与退款条款 |
| 06 | 可信云 Kosing Cloud | 部分待核实 | 高阶档位年付价、一次性流量包、设备上限与退款条款 |
| 07 | 云界线 YunJieXian | 待核实项较多 | 具体月流量 GB 数、倍率、设备上限、年付/一次性价、7 折是否仅限首月 |
| 08 | 大佬云 DaLaoYun | 待核实项较多 | 具体月流量 GB 数、倍率、设备上限、年付/一次性价、7 折是否仅限首月 |
| 09 | 环球梯 HuanQiuTi | 待核实项较多 | 具体月流量 GB 数、倍率、设备上限、年付/一次性价 |
| 10 | 闪电鼠 ShanDianShu | 待核实项较多 | 具体月流量 GB 数、倍率、设备上限、年付/一次性价 |
| 11 | 榴莲云 LiuLianYun | 待核实项较多 | 具体月流量 GB 数、倍率、设备上限、年付/一次性价（保留原始 HTTP 308 入口） |
| 12 | 神行加速 ShenXing | 待核实项较多 | 具体月流量 GB 数、倍率、设备上限、年付/一次性价 |

## 三、边缘节点 EdgeNova 主推品牌体系

- **统一资料源**：全部页面读取 `brands.ts` 首条 `edgenova` 记录（3 组官方注册入口均实测 HTTP 200，优惠码 `xk808` 原样保留未篡改）。
- **已有机关联页面**：首页 Spotlight + 12 家总表 + 收藏册、`/year/2027/`、`/guides/2026-2027-airport-guide/`、`/rankings/*`（7 大专题）、`/plans/*`（全部/月付/年付/一次性）、`/brands/edgenova/`（独立深度档案含优缺点与 4 问 FAQ）、`/knowledge/iplc-explained/`、`/knowledge/clash-guide/`、`/knowledge/peak-hour-lag/`。
- **合规透明声明**：全站坚持标注「商业重点推荐不代表客观性能排名」，不向无关文章机械硬插广告。
