# 04 · 外部跳转链接与站内内链结构审计报告

- **巡检日期**：2026-12-29

## 一、12 家品牌 14 条外部官方入口实时验证结果

| 品牌 | 入口地址 | HTTP 状态 | `rel` 合规状态 | 备注 |
| :--- | :--- | :--- | :--- | :--- |
| 边缘节点 (01) | `https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 边缘节点 (02) | `https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 边缘节点 (03) | `https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 极连云 | `https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 光年梯 | `https://gnt001.gntvipaff.cc/#/?code=MGibKzrz` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 速界 | `https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 快狸 | `https://yj2081.kuailiaff.com/#/register?code=531W9eSU` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 可信云 | `https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 云界线 | `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 大佬云 | `https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 环球梯 | `https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 闪电鼠 | `https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |
| 榴莲云 | `http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v` | **308** | `nofollow sponsored noopener noreferrer` | 按要求保留原始 HTTP，永久重定向 |
| 神行加速 | `https://fugui0077.shenxingaff.com/#/?code=5L345JjO` | **200** | `nofollow sponsored noopener noreferrer` | 正常 |

### 外链修复汇总
1. 全站所有已有商业链接（`BrandAlbum.astro`、`EdgeNovaSpotlight.astro`、`brands/[slug].astro`、`rankings/[slug].astro`）均已补齐 `sponsored` 属性，源码扫描确认遗漏数为 **0**。
2. 补齐此前缺少直达购买入口的页面：`HomeComparisonMatrix.astro`（首页 12 家总表）、`PricingLab.astro`（套餐研究室）、`/year/2027/`、`/plans/monthly/`、`/plans/annual/`、`/plans/onetime/` 均已补齐对应官方入口按钮，未篡改任何推广参数或优惠码。

## 二、内部链接与主题集群升级

- **可达性验证**：`bing-blog-seo/scripts/check.mjs` 验证 `62 / 62` 正式页面均可通过静态 HTML 链接发现，**孤立页面数 = 0**，**入链数 < 3 页面数 = 0**。
- **重点页面入链数提升**：
  - `/year/2027/`：133 → **211**（新增来自 12 家品牌页、19 篇售后页、8 篇知识文章、榜单中心与套餐页的相关锚文本）
  - `/guides/2026-2027-airport-guide/`：205 → **225**
  - `/knowledge/clash-guide/`：8 → **49**
  - `/knowledge/shadowrocket-guide/`：5 → **25**
  - `/knowledge/subscription-failed/`：4 → **24**
  - `/brands/edgenova/`：320 → **325**
