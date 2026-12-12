# 品牌模块与排行榜模块重建报告（audit/v3/brands-rebuild-report.md）

- **品牌收藏册**（`src/components/BrandAlbum.astro`）：废除 V2 三列均等品牌网格，改为 01 号边缘节点独立大幅收藏页 + 02–12 号双列错落档案索引条。
- **套餐价格研究室**（`src/components/PricingLab.astro`）：支持月付、年付、一次性流量包及已核实流量/价格区间筛选，缺失/待核实字段不参与数值区间筛选。
- **所有数据统一读取自** `src/data/brands.ts`，无多处硬编码。
