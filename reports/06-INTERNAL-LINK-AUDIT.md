# 站内链接与孤岛审计报告（reports/06-INTERNAL-LINK-AUDIT.md）

> 审计时间：2026-12-19 | 数据来源：`audit/seo-audit-raw.json`

## 一、全站内链连通性结论

- **孤岛页面数**：**0**（`lowInlinkPagesUnder3: []`）。全站 62 个可索引页面均至少拥有 3 个以上站内入链。
- **核心链路闭环**：
  - 首页 `/` → 12 家品牌档案 `/brands/{slug}/`、7 大榜单专题 `/rankings/{slug}/`、`/year/2026/`、`/year/2027/`、`/plans/`、`/guides/2026-2027-airport-guide/`、`/knowledge/*`、`/faq/`、`/methodology/`。
  - Header 导航与 Footer 全站覆盖 `/year/2026/`、`/year/2027/` 与 `/rankings/`。
  - HTML 站点地图 `/sitemap/` 收录全部 62 个可索引路径。
- **外链规范**：所有商业外链（`officialUrl`）均标注 `target="_blank" rel="noopener noreferrer nofollow"`。
