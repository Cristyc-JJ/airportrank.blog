# 首页重建报告（audit/v3/homepage-rebuild-report.md）

- **新旧对比截图**：`audit/v3/home-v2-before.png` vs `audit/v3/home-v3-after.png`
- **结构彻底重构**：
  1. 废除 V2 双栏卡片 Hero，改为 `HeroCover.astro` 漫画杂志封面式 Hero（超大 `2026–2027` 标题、大型滑翔团团、漂浮奖牌与弧形排行丝带）；
  2. 独立「本期编辑部重点推荐」模块 `EdgeNovaSpotlight.astro`（官方 Logo + 领奖台场景 + 4 枚不规则信息标签）；
  3. 严格按 12 段序列编排：Hero → 边缘节点重点推荐 → 八大专题地图 → 十二家品牌收藏册 → 套餐价格研究室 → 选购指南 → 线路知识 → 资料更新 → 原创文章 → FAQ → 方法论 → 页脚。
