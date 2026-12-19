# 性能与 Lighthouse 审计报告（reports/08-PERFORMANCE-AUDIT.md）

> 审计时间：2026-12-19 | 测试环境：本地 `astro preview` (`http://localhost:4321/`) + `chrome-devtools` MCP Lighthouse（Mobile）

## 一、Lighthouse 实测结果（首页 `/`）

- **Accessibility**：**100 / 100**（修复了珊瑚色按钮文字对比度由 2.32 提升至 ≥ 4.5:1，以及 Header `aria-label` 与可见文本一致性）
- **Best Practices**：**100 / 100**（补齐 SVG `favicon` 消除了 `/favicon.ico` 404 控制台报错）
- **SEO**：**100 / 100**
- **Agentic Browsing**：**100 / 100**
- **Passed / Failed**：**58 passed / 0 failed**（总耗时 4459.24ms）

## 二、静态资源与渲染优化

- 全站采用 Astro 5.5.5 纯静态生成，核心榜单、10 字段对比表、品牌资料与 FAQ 全部内嵌于初始 HTML，无客户端渲染阻塞。
- 折叠区域以下插画与品牌徽标使用 `loading="lazy"`；Pagefind 搜索资源仅在用户点击搜索弹窗时按需加载。
- **待补充项**：真实线上 Core Web Vitals（LCP / INP / CLS）字段数据需生产部署后通过 PageSpeed Insights / GSC CrUX 实测。
