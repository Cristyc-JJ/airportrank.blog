# airportrank.blog｜全站内部链接与主题集群规划（INTERNAL_LINK_PLAN）

> **更新日期：** 2027-01-02  
> **审计基线：** 全站 76 个公开页（原 72 页 + 本轮新增 4 篇知识文章），0 条站内死链，0 个孤立页（所有页面入链 ≥ 3）。

---

## 一、核心权重传递链路（Hub & Spoke 模型）

```
首页 `/`（全站权威入口）
  ├──▶ 年度核心专题 `/year/2027/`（2027机场推荐主承接页，73+ 全站入链）
  │      ├──▶ 7 大细分榜单 `/rankings/{comprehensive,stable,value,cheap,monthly,dedicated,clash}/`
  │      ├──▶ 12 家品牌档案 `/brands/<slug>/`（唯一商业主推：`/brands/edgenova/`）
  │      └──▶ 套餐价格研究室 `/plans/`（`/plans/{monthly,annual,onetime}/`）
  ├──▶ 线路与客户端百科 `/knowledge/`（22 篇深度文章）
  │      └── 双向互链：每篇文章底部关联 4 篇上下游科普 + 4 家品牌 + 回指 `/year/2027/` 或对应细分榜单
  └──▶ 购买与售后生命周期 `/service-lifecycle/`（19 篇排障文档）
         └── 回指 `/plans/`、`/rankings/monthly/`、`/knowledge/airport-rugpull-risk-signals/`
```

---

## 二、重点保护与强化节点：`/year/2027/`

1. **首页到 `/year/2027/` 的入口位置：** 顶部导航「机场排行榜 → 2027 机场推荐」下拉首位、首页内容区与全站页脚均保留清晰静态 HTML `<a href="/year/2027/">` 入口（不依赖 JS 跳转，确保 Bingbot 一次抓取直达）。
2. **锚文本自然多样化（防过度优化）：**
   - 主语义锚文本：`2027 机场推荐年度专题`、`2027 机场推荐年度总览`
   - 场景化锚文本：`查看 2027 年 12 家品牌核验对比`、`2027 年度选型指南`
   - 禁止全站机械重复单一锚文本堆砌。
3. **本轮新增 4 篇文章的双向内链布局：**
   - `/knowledge/china-isp-airport-differences/` ↔ `/rankings/stable/`、`/knowledge/bgp-explained/`、`/knowledge/peak-hour-lag/`、`/year/2027/`
   - `/knowledge/v2rayn-vs-v2rayng-guide/` ↔ `/knowledge/android-client-guide/`、`/knowledge/clash-guide/`、`/knowledge/sing-box-client-guide/`、`/year/2027/`
   - `/knowledge/airport-cost-per-gb-guide/` ↔ `/plans/`、`/rankings/value/`、`/knowledge/traffic-multiplier-explained/`、`/knowledge/monthly-vs-annual-vs-onetime/`
   - `/knowledge/native-ip-vs-datacenter-ip/` ↔ `/knowledge/ai-tools-airport-guide/`、`/knowledge/streaming-unlock-guide/`、`/knowledge/how-to-choose-nodes/`、`/year/2027/`

---

## 三、站内链接合规红线

- **尾斜线统一：** 所有站内链接必须以 `/` 结尾（匹配 `astro.config.mjs` 的 `trailingSlash: 'always'`），杜绝 `/plans` 这类无尾斜线内部链接产生 301 跳转损耗。
- **商业外链隔离：** 12 家品牌推广入口统一标记 `rel="sponsored nofollow noopener"`，普通知识页内链与官方工具参考文档严禁误标 `sponsored`。
- **定期巡检：** 每次新增文章后运行 `npm run build && npm run audit` 与 `bing-blog-seo/scripts/check.mjs`，确保 0 死链、0 孤立页。
