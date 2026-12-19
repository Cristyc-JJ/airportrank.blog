# 搜索意图审计报告（reports/03-SEARCH-INTENT-AUDIT.md）

> 审计时间：2026-12-19 | 覆盖页面：62 个可索引页面

## 一、搜索意图分类与页面匹配

| 搜索意图类型 | 代表词 | 承接页面 | 首屏满足度 |
|---|---|---|---|
| 商业选型总览 | 机场推荐、机场推荐排行榜 | `/` | 已升级：10 字段对比总表 + 7 类场景推荐 + 12 家品牌档案 + FAQ |
| 年度时效选型 | 2026机场推荐、2027机场推荐 | `/year/2026/`、`/year/2027/` | 2026 聚焦年度回顾与价差日志，2027 聚焦 5 项选型标准与实操路线 |
| 场景筛选 | 稳定/性价比/便宜/月付/IPLC/Clash | `/rankings/{stable,value,cheap,monthly,dedicated,clash}/` | 各自按明确字段排序与筛选，含 `ItemList` + `FAQPage` |
| 品牌口碑与核验 | `{品牌名}怎么样` | `/brands/{slug}/`（12 页） | 含价格表、跨源口径提示、核验来源、协议与客户端兼容性 |
| 价格对比与计算 | 机场套餐价格、不限时流量 | `/plans/`、`/plans/{monthly,annual,onetime}/` | 支持周期/流量/价格筛选器，明确区分月付与年付 |
| 方法论与排障 | 机场怎么选择、IPLC/Clash/售后 | `/guides/2026-2027-airport-guide/`、`/knowledge/*`、`/service-lifecycle/*` | 全部采用 Answer First 结论前置与步骤清单 |
