# V2 组件清单与 V3.0 替换映射（audit/v3/component-inventory.md）

| V2 旧组件 | V2 角色 | V3.0 处置与新组件 |
|---|---|---|
| `src/styles/theme.css` | 蓝白浅黄样式系统 | 完全重写为「Rank Carnival」莓果紫/奶油白色彩与杂志排版变量 |
| `src/components/RankHeader.astro` | 胶囊顶栏（9 项） | 重构为轻量漫画编辑部导航（8 项：首页/机场排行榜/品牌档案/套餐价格/机场指南/线路知识/FAQ/关于我们），含双下拉与抽屉导航 |
| `src/components/RobotInspector.astro` | 机器人「榜宝」 | **彻底删除并替换为** `RankyMascot.astro`（原创云朵小鼯鼠「团团」，10 态分层 SVG + 互动菜单） |
| `src/components/BrandCard.astro` | 均等 3 列品牌卡 | 拆分为独立 `EdgeNovaMagazineSpotlight.astro`（大幅杂志封面推荐）与 `BrandAlbumItem.astro`（收藏册条目） |
| 无独立专题地图 | 8 个均等矩形卡 | 新建 `RankingTopicMap.astro`（不对称 8 专题漫画场景地图 + 8 枚原创 SVG 插画） |
| 内联简易表格 | 静态价格表 | 新建 `PricingLab.astro`（套餐价格研究室：月付/年付/一次性标签 + 流量区间与价格区间筛选） |
| `src/components/RankFooter.astro` | 浅蓝页脚 | 重构为奶油莓果紫杂志页脚 |
