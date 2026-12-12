# 团团 Ranky 原创宠物角色设计文档（audit/v3/ranky-character-spec.md）

- **角色**：团团（Ranky），原创云朵小鼯鼠（无任何机械眼、显示屏、天线或机器人外壳）。
- **造型**：奶油白圆润身体、淡紫灰肚皮、莓果紫耳尖小圆耳、薄荷绿额毛、蓬松彩带尾、珊瑚橙 Rank 星标围巾与可展开薄荷绿滑翔膜。
- **10 种动作库**（实现于 `src/components/RankyMascot.astro`）：`idle`、`run`、`jump`、`glide`、`peek`、`sleep`、`celebrate`、`inspect`、`wave`、`surprised`。
- **交互与性能**：
  - 鼠标靠近：头部轻微转向观察；
  - 单击：弹跳 + 气泡 + 展开快捷菜单（机场排行榜 / 重点推荐 / 品牌档案 / 套餐对比 / 最新文章）；
  - 双击：触发开心庆祝（`celebrate`）；
  - 支持静态模式、收起/唤醒、`prefers-reduced-motion` 与 `visibilitychange` 后台暂停；文章页降低巡游频率且不遮挡正文。
