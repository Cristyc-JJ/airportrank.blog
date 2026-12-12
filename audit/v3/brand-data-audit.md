# 品牌数据库与注册入口审计（audit/v3/brand-data-audit.md）

- **数据源**：`src/data/brands.ts`（12 家品牌，顺序 `01–12` 固定）
- **商业主推核查**：仅 `01 边缘节点 EdgeNova` 设为 `isFeatured: true`，其余 11 家均为普通收录。
- **官方入口核查**：
  - `01 边缘节点` ~ `10 闪电鼠`、`12 神行加速`：HTTPS 入口与原始给定一致（此前实测 HTTP 200）。
  - `07 云界线`：已修正 `https\:/` 笔误为 `https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT`。
  - `11 榴莲云`：保留原始 `http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v`。
- **Logo 核查**：`public/images/brands/*.webp` 共 12 枚本地官方 Logo 完整存在，V3.0 全站继续直接引用，不重绘篡改品牌 Logo。
- **待核实字段纪律**：边缘节点年付（¥89 vs ¥98）、一次性包（¥168/200GB vs ¥100/100GB）、体验小包（¥15）、速界活动价（¥15）及 07–12 号流量与年付档位均保留 `待核实` 状态，在套餐价格研究室中禁止将缺失/待核实字段纳入精确数值筛选。
