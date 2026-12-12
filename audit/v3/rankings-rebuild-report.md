# 排行榜与全站模板重建报告（audit/v3/rankings-rebuild-report.md）

- **八大专题地图**（`src/components/RankingTopicMap.astro`）：采用 12 栅格不对称大小专题卡片（6 栏宽幅与 3 栏标准混排）配 8 枚专属插画，分别链接至 8 个独立专题路由。
- **全站页面模板差异化**：
  - 排行榜详情页（`src/pages/rankings/[slug].astro`）：漫画杂志专题横条布局 + 搜索意图 + 榜单依据 + FAQ + 相关专题；
  - 品牌详情页（`src/pages/brands/[slug].astro`）：独立封面 + 三章式杂志档案正文 + 右侧速查栏；
  - 知识文章页（`src/pages/knowledge/[slug].astro`）：暖白阅读模式 + 顶部阅读进度条 + 文章目录 + 关联品牌与延伸阅读。
