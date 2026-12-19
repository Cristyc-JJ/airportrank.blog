# 结构化数据（JSON-LD）审计报告（reports/07-STRUCTURED-DATA-AUDIT.md）

> 审计时间：2026-12-19 | 校验结果：`jsonLdErrors: []`（63/63 全部通过 JSON 解析校验）

| 页面 / 模板 | 输出的 Schema 类型 | 一致性与合规说明 |
|---|---|---|
| 全站基础模板 `BaseLayout.astro` | `Organization`、`WebSite`、`BreadcrumbList` | 与页面可见面包屑和站点名称一致 |
| 首页 `/` | `ItemList`（12 家品牌）+ `FAQPage`（4 条首页可见问答） | 仅包含首屏与 FAQ 模块实际展示的内容 |
| 7 大榜单 `/rankings/[slug]/` | `ItemList` + `FAQPage` | 条目顺序与页面展示一致 |
| 12 家品牌档案 `/brands/[slug]/` | `Article` + `FAQPage` | 已移除无评分的 `Review` Schema，避免伪造评分风险 |
| `/year/2026/`、`/year/2027/`、`/guides/2026-2027-airport-guide/` | `Article`（指南页含 `FAQPage`） | 标注真实 `dateModified` |
| `/faq/`、`/knowledge/[slug]/`、`/service-lifecycle/[slug]/` | `FAQPage` / `Article` | 与正文完全一致 |
