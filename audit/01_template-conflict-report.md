# 模板与组件冲突检查报告（01_template-conflict-report.md）

> 检查范围：11 个可访问本地项目 + 3 个参考网站（`jichangbang.cc`、`fanqiangjichang.cc`、`jichangssr.vip`）  
> 目标：确保 `airportrank.blog` 在 HTML 骨架、CSS 变量体系、导航结构、Hero 布局、卡片组件与吉祥物交互上零照搬。

---

## 一、导航与信息架构冲突检查

| 参考/旧项目 | 现有导航与结构特征 | `airportrank.blog` 规避与创新方案 |
|---|---|---|
| `airportlab.mom` | 左侧固定目录轨 + 右侧品牌栏（维基风） | 不使用三栏百科轨；采用**顶部悬浮胶囊导航栏 + 榜单快捷标签带** |
| `2027jichangtuijian.blog` | 暗夜深蓝背景 + JSON 表格评审风 | 彻底避开深色背景；采用**浅奶白画布 `#FFFDF9` / `#F5FAFF` + 马卡龙微拟物圆角** |
| `fanqiangjichang.cc` | 暖米白纸感 + 焦糖橙 + 传统博客侧栏 | 避开焦糖橙与双栏文章列表；首页以**Hero 榜单中枢 + 主推卡 + 巡检播报条 + Top 12 排行卡**为核心 |
| `airportpro.pro` | 蓝青紫渐变 + 右下角固定停靠猫形 `Milo` | 避开固定停靠猫形；改用**全站安全区随机巡游的几何圆润小机器人「榜宝」**，带物理避障与状态巡检面板 |
| `jichangbang.cc` | “监测/方法论/排名/搜索”与八维 AI 评分叙事 | 借鉴其**榜单透明感与方法论入口**，但明确声明“站内编辑部资料整理”，**绝不虚构晚高峰三网实测与 AI 打分** |

---

## 二、组件命名与样式隔离清单

为避免任何代码级复用痕迹，`airportrank.blog` 全站采用全新 `ar-`（AirportRank）语义前缀与微拟物软萌组件体系：

1. `RankHeader.astro`：悬浮圆角胶囊顶栏，内置品牌徽标、9 项主导航（含榜单下拉）、Pagefind 搜索触发器与「榜宝」开关。
2. `HeroRankCenter.astro`：双区漫画编辑部 Hero（左侧 2026–2027 排行榜主视觉与实时巡检状态牌 + 右侧「边缘节点 EdgeNova」唯一主推立体奖牌卡）。
3. `RobotInspector.astro`：全站随机巡游机器人组件（独立 SVG 几何软萌造型 + 巡游状态机 + 避让正文检测 + `prefers-reduced-motion` 降级）。
4. `RankingBoard.astro`：可切换榜单预览面板（综合榜 / 稳定榜 / 高性价比榜 / 月付榜 / 专线榜 / Clash 榜 / 价格榜），支持动态排序与筛选。
5. `PlanPriceBoard.astro`：马卡龙色系套餐价格对比卡组，清晰区分月付、年付、一次性流量包及 `待核实` 字段。
6. `BrandDossierCard.astro`：圆角微拟物品牌档案卡，展示名次奖牌、Logo、核心标签、起价摘要、核验徽章与双入口（档案详情 + 官方入口）。

---

## 三、严禁复用项核查表

- [x] 不复制任何旧站 `global.css` / `tokens.css` 色值组合
- [x] 不复用 `airportpro.pro` 的 `MascotBot.astro` SVG 与停靠逻辑
- [x] 不复用 `fanqiangjichang.cc`、`jichangssr.vip`、`jichangbang.cc` 的页面文案、FAQ 问答与文章正文
- [x] 不使用“八维 AI 实测”“三网探针实时监控”等虚假宣传表述
