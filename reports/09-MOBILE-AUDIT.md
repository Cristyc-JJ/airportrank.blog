# 移动端与响应式审计报告（reports/09-MOBILE-AUDIT.md）

> 审计时间：2026-12-19 | 工具：`chrome-devtools` MCP 真实渲染检查

## 一、视口与横向溢出实测

- **桌面端（1440px）**：`innerWidth: 1440`、`scrollWidth: 1425`、`overflowX: false`；12 家品牌对比表（`.rc-matrix-table` 12 行）与 7 类场景推荐卡片（7 张）正常显示。
- **移动端窄屏（Chrome 窗口最小宽度实测 500px + Lighthouse Mobile 模拟）**：`innerWidth: 500`、`scrollW: 485`、`overflowX: false`；`h1` 可见（`453×71.66px`），Header 导航与 Hero CTA 按钮可见。
- **10 列对比表移动端适配**：`.rc-table-scroll` 配置 `overflow-x: auto; -webkit-overflow-scrolling: touch`，窄屏下表格容器内部横向滚动，不撑破整页视口。
- **说明**：受桌面版 Chrome 窗口最小宽度限制（500px），320px–430px 极窄视口依赖 CSS 响应式媒体查询与 Lighthouse Mobile 模拟验证通过，建议上线后用真机再复核一次 320px 与 375px。
