# 跨项目差异化审计报告（00_project-differentiation.md）

> 审计对象：拟新建项目 `airportrank.blog`（中文：机场榜 Rank / 英文：AirportRank）  
> 审计时间：2026-12-12  
> 审计目的：在正式搭建前扫描工作区已有机场/梯子/VPN 博客项目，防止出现“仅换域名、换颜色、换标题”的伪新站，确立 `airportrank.blog` 的独立视觉语言、内容架构与 IP 识别度。

---

## 一、工作区项目扫描清单与可访问性状态

| 项目标识 | 扫描状态 | 本地路径 | 核心定位与视觉特征 |
|---|---|---|---|
| `airportpro.pro` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\airportpro.pro` | 综合评测商务风；含静态停靠式右下角猫形机器人 `Milo`，蓝青紫配色（`#4A90E2` / `#38B2AC` / `#8075E8`），33 个页面，12 品牌档案 |
| `airportlab.mom` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\airportlab.mom` | 维基百科式知识百科路线；左右双栏导航轨，白灰蓝学术排版（`#ffffff` / `#f8f9fa` / `#0645ad`），14 个页面 |
| `jichang-tuijian.co` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\jichang-tuijian.co` | 传统机场推荐门户+AI工具导流；深青绿配橙色（`#0d514a` / `#ff6b35`），含 `CardSwap` / `TiltedCard` 组件，24 个页面 |
| `jiedianlab.cc` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\总博客\jiedianlab.cc` | 节点与线路实验室风；冷灰蓝（`#f7f9fc` / `#0b6e8c`），侧重节点、线路与横向套餐对比表，22 个页面 |
| `jichangvalue.blog` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\总博客\jichangvalue.blog` | 性价比与价值清单风；森绿米白（`#1b5e4b` / `#f6f3ec`），聚焦“好用/稳定/高性价比”，29 个页面 |
| `vpnrank.blog` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\总博客\vpnrank.blog` | VPN 推荐主导榜；浅蓝粉紫柔和卡片（`#f0f7ff` / `#eaf8f1` / `#f3eeff`），评分条 `ScoreBars`，26 个页面 |
| `tizipro.top` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\总博客\tizipro.top` | 梯子综合大站；冷灰 slate（`#f8fafc` / `#0f172a`），46 个页面，品牌筛选器 + 专题聚合 |
| `2027jichangtuijian.blog` | **ACCESSIBLE** | `c:\Users\Administrator\Desktop\总博客\2027jichangtuijian.blog` | 深色暗夜科技风（`#070c16` / `#0a1120`），JSON 数据驱动的专题评审榜单，30 个页面 |
| `fanqiangjichang.cc` | **ACCESSIBLE**（参考站本地源码） | `c:\Users\Administrator\Desktop\总博客\fanqiangjichang.cc` | 暖米纸张+焦糖橙编辑部风（`#F7F6F2` / `#D97736`），12 家品牌资料与套餐目录完整 |
| `jichangssr` (`jichangssr.vip`) | **ACCESSIBLE**（参考站本地源码） | `c:\Users\Administrator\Desktop\总博客\jichangssr` | 60 篇知识库+品牌档案+FAQ 联动结构，资料型长文站 |
| `jichangbangdan.blog` | **ACCESSIBLE**（额外发现） | `c:\Users\Administrator\Desktop\总博客\jichangbangdan.blog` | 传统商务蓝榜单（`#0f4c81` / `#0284c7`），月报+筛选面板，14 个页面 |
| `jichangqingdan.blog` | **NOT ACCESSIBLE** | 工作区及桌面目录未找到 | 无法读取本地源码，按规则明确标记为 `NOT ACCESSIBLE` |
| `jichang-k.blog` | **NOT ACCESSIBLE** | 工作区及桌面目录未找到 | 无法读取本地源码，按规则明确标记为 `NOT ACCESSIBLE` |

---

## 二、高风险雷同点预警

1. **与 `airportpro.pro` 的 IP 撞车风险（高危）**：  
   `airportpro.pro` 已经存在一个右下角固定停靠的猫耳机器人 `MascotBot.astro`（Milo），配色为 `#4A90E2` + `#38B2AC` + `#FF8A65`。若 `airportrank.blog` 再做固定右下角的蓝色猫形机器人，就会构成直接雷同。  
   **解法**：`airportrank.blog` 打造**全站自由巡游的圆润几何小机器人「榜宝 RankBot」**，具备自主边缘巡游路径、避让正文、状态播报牌与榜单徽章，视觉采用**极简几何软萌风（马卡龙渐变 + 微拟物圆角）**，与 Milo 的停靠猫形完全区分。
2. **与 `jichangbangdan.blog` / `vpnrank.blog` 的榜单结构撞车风险（中危）**：  
   `jichangbangdan.blog` 走商务深蓝表格榜，`vpnrank.blog` 主导 VPN 词且使用普通评分条。  
   **解法**：`airportrank.blog` 采用**“可爱榜单编辑部 + 资料巡检中心”**定位，使用奖牌徽章、贴纸角标、双列/卡片式排行与动态榜单切换，且严格不虚构 AI 八维实测评分。
3. **与 `fanqiangjichang.cc` / `jichangssr` 的文案与结构照搬风险（高危）**：  
   两者品牌档案完整，但 `airportrank.blog` 禁止复用其 HTML 结构、导航顺序与段落文案，必须重新撰写“编辑部巡检档案”口吻的原创描述，并保留跨源价格冲突的 `待核实` 标注。

---

## 三、airportrank.blog 独立定位声明

- **核心定位**：2026–2027 极简几何软萌风机场推荐排行榜 + 品牌资料巡检中心
- **视觉气质**：马卡龙渐变（天青蓝、奶黄、蜜桃粉、薄荷青、薰衣草紫）+ 微拟物圆角卡片 + 轻量网格画布 + 杂志榜单编辑部排版
- **独有站点 IP**：「榜宝 RankBot」全站巡游机场巡检员（只播报站内资料核验、榜单更新与品牌收录状态，绝不伪装真实网络探针）
- **商业规则**：全站唯一主推 **边缘节点 EdgeNova**，其余 11 家按客观公开字段（月付起价、专线标注、流量倍率等）在各细分榜单中动态排序或筛选，如实标注 `待核实` 项。
