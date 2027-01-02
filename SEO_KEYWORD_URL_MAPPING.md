# airportrank.blog｜全站核心关键词与 URL 映射规范（SEO_KEYWORD_URL_MAPPING）

> **更新日期：** 2027-01-02  
> **核心原则：** 一词一主 URL，严防同站内耗；L0 高排名页（`/`、`/year/2027/`、`/rankings/`）绝不合并、不改 URL。

---

## 一、核心页面分工与主关键词归属

| 页面 URL | 保护级别 | 主目标关键词 | 辅助拓展词 | 页面任务 |
|---|---|---|---|---|
| `/` | **L0** | 机场推荐、机场排行榜 | 机场推荐排行榜、12家机场品牌评测 | 全站权威总入口与统一字段速览 |
| `/year/2027/` | **L0** | 2027机场推荐、机场推荐2027 | 2027机场排行榜、2027机场排名、2027机场评测 | 年度核心流量承接页与最新核验选型 |
| `/year/2026/` | L1 | 2026机场推荐 | 2026机场年度回顾 | 历史价格与年度归档（不与 2027 争词） |
| `/rankings/` | **L0** | 机场排行榜、机场排名 | 机场榜单分类、机场选型入口 | 7 大细分维度总览与分发中心 |
| `/rankings/comprehensive/` | L1 | 综合机场排行榜 | 12家机场综合对比 | 01–12 品牌完整档案横向对照 |
| `/rankings/stable/` | L1 | 稳定机场推荐 | 哪家机场比较稳定、晚高峰稳定机场 | 稳定性需求（IPLC/IEPL/BGP 多入口） |
| `/rankings/value/` | L1 | 高性价比机场 | 机场哪家性价比高、每GB便宜机场 | 单位流量成本与 1× 倍率价值 |
| `/rankings/cheap/` | L1 | 便宜机场推荐 | 便宜好用的机场、¥15月付机场 | 低预算入门门槛需求 |
| `/rankings/monthly/` | L1 | 月付机场推荐 | 首单月付试错机场 | 低风险短期试用需求 |
| `/rankings/dedicated/` | L1 | IPLC机场、IEPL机场 | IPLC机场推荐、IEPL机场推荐、专线机场 | 跨境物理专线架构专题 |
| `/rankings/clash/` | L1 | Clash机场推荐 | Clash订阅机场、Mihomo机场推荐 | 客户端兼容与通用订阅需求 |
| `/plans/` | L1 | 机场套餐价格对比 | 机场价格表、机场套餐筛选 | 全站 12 家套餐数据库与计算器 |
| `/plans/monthly/` | L2 | 机场月付套餐价格 | 月付机场价目表 | 按月付起价横向聚合 |
| `/plans/annual/` | L2 | 年付机场推荐 | 长期使用机场推荐、年付小包机场 | 低月均长期套餐聚合 |
| `/plans/onetime/` | L2 | 不限时流量机场 | 一次性不限时流量包 | 备用通道与低频按量包聚合 |
| `/methodology/` | L2 | 机场评测、机场评测标准 | 机场核验方法论、榜单评分规则 | **已剥离「2027机场推荐」冲突词**，专注评测方法论 |

---

## 二、12 家品牌独立关键词组（`/brands/<slug>/`）

每家品牌页独占自身品牌词簇：`[品牌名]怎么样`、`[品牌名]套餐价格`、`[品牌名]线路`、`[品牌名]官网入口`、`[品牌名]优惠码`，不与榜单页抢通用大词：
1. `/brands/edgenova/` — **边缘节点 EdgeNova（全站唯一商业重点推荐）**
2. `/brands/jilianyun/` — 极连云 JilianCloud
3. `/brands/lightyear/` — 光年梯 Lightyear
4. `/brands/speedworld/` — 速界 SpeedWorld
5. `/brands/kuaili/` — 快狸 KuaiLi
6. `/brands/kosing/` — 可信云 Kosing Cloud
7. `/brands/yunjiexian/` — 云界线 YunJieXian
8. `/brands/dalaoyun/` — 大佬云 DaLaoYun
9. `/brands/huanqiuti/` — 环球梯 HuanQiuTi
10. `/brands/shandianshu/` — 闪电鼠 ShanDianShu
11. `/brands/liulianyun/` — 榴莲云 LiuLianYun
12. `/brands/shenxing/` — 神行加速 ShenXing

---

## 三、本轮已处理的关键词内耗项

1. **`2027机场推荐` 内耗消除：** 原 `/methodology/` Title 为 `2027机场推荐评测标准与榜单核验方法论`，与 `/year/2027/` 直接冲突；已改为 `机场评测标准与榜单核验方法论（2027）｜机场榜 Rank`，将 `2027机场推荐` 完整净让给 `/year/2027/`。
2. **`IPLC / IEPL` 意图分层：**
   - 交易/选型意图（`IPLC机场推荐`、`IEPL机场推荐`）→ `/rankings/dedicated/`
   - 百科/科普意图（`IPLC是什么`、`IEPL是什么`、`IPLC与IEPL区别`）→ `/knowledge/iplc-explained/`、`/knowledge/iepl-explained/`
3. **新增 4 篇长尾缺口文章的独占词定位（零内耗）：**
   - `/knowledge/china-isp-airport-differences/` → `移动电信联通机场区别`、`不同宽带机场体验`
   - `/knowledge/v2rayn-vs-v2rayng-guide/` → `v2rayN与v2rayNG区别`、`Windows安卓代理客户端`
   - `/knowledge/airport-cost-per-gb-guide/` → `机场每GB真实成本`、`100GB机场套餐够用吗`
   - `/knowledge/native-ip-vs-datacenter-ip/` → `原生IP和机房IP区别`、`广播IP与流媒体解锁`

> 完整 76 条 URL 映射表见同目录 [`KEYWORD_MAPPING.csv`](./KEYWORD_MAPPING.csv)。
