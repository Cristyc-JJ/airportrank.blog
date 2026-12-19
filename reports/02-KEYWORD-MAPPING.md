# 关键词映射与内耗消除报告（reports/02-KEYWORD-MAPPING.md）

> 对应台账：[docs/KEYWORD-MAPPING.md](file:///c:/Users/Administrator/Desktop/airportrank.blog/docs/KEYWORD-MAPPING.md) | 审计时间：2026-12-19

## 一、核心关键词分工结果

| 关键词 | 修复前承接页（存在内耗） | 修复后唯一/主承接页 | 处理方式 |
|---|---|---|---|
| `机场推荐` | 11 个页面（`/`、`/guides/2026-2027-airport-guide/`、`/rankings/`、6 个 `/rankings/*`、`/faq/`、`/knowledge/iplc-explained/`） | `/`（首页核心支柱页） | 剥离 `/rankings/*`、`/faq/`、`/guides/`、`/knowledge/` Title/H1 中的「机场推荐」竞争词 |
| `2026–2027机场推荐` | 2 个页面（`/` 与 `/guides/2026-2027-airport-guide/`） | `/`（主）+ 指南页转型「机场怎么选择」 | 保留原 URL `/guides/2026-2027-airport-guide/`，Title/H1 转向「机场怎么选择：四步核验法与选购避坑清单」 |
| `2026机场推荐` | 无独立承接页 | `/year/2026/` | 新建 2026 年度回顾与价格变化专题 |
| `2027机场推荐` | 无独立承接页 | `/year/2027/` | 新建 2027 年度选购标准与核验专题 |
| `机场排行榜` / `机场排名` | `/rankings/` 与 `/` 混杂 | `/rankings/` 与 `/rankings/comprehensive/` | `/rankings/` 聚焦榜单中心，`/rankings/comprehensive/` 聚焦综合机场排名 |
| `月付机场` | `/plans/monthly/` 与 `/rankings/monthly/` | `/rankings/monthly/`（选型）与 `/plans/monthly/`（纯价格表） | `/plans/monthly/` Title 改为「机场月付套餐价格汇总表」 |

## 二、仍保留的正常意图关联

`npm run audit` 复测显示：`机场推荐` 仅在 `/`、`/year/2026/`、`/year/2027/` 出现（分别对应总词、2026 年度词、2027 年度词），内耗已降至最低。
