# 移动端与性能测试报告（audit/v3/mobile-and-performance-report.md）

- **测试工具**：Playwright + Microsoft Edge
- **测试视口（10 个全通过）**：
  - `320×640`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `360×640`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `375×812`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `390×844`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `414×896`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `768×1024`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `1024×768`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `1280×800`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `1440×900`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
  - `1920×1080`：PASS（`overflow=false`，`imgs=25 broken=0`，`ranky=true menu=true`，`errs=0`）
- **性能与动效合规**：
  - 全站仅使用轻量原生 CSS 关键帧与内联 SVG，未引入重型外部动画库；
  - 团团采用 `translate3d` 与 `requestIdleCallback` 延迟初始化，不触发页面重排，支持 `prefers-reduced-motion` 与 `visibilitychange` 后台暂停；
  - 构建产物：41 个静态页面 1.51s 完成，Pagefind 索引 41 页（3774 词）0.109s 完成。
