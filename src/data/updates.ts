export interface UpdateLogItem {
  date: string;
  category: '品牌档案' | '价格核验' | '榜单调整' | '专题升级';
  target: string;
  targetUrl: string;
  summary: string;
  status: '已核实' | '部分核实' | '待核实';
}

export const UPDATE_LOGS: UpdateLogItem[] = [
  {
    date: '2026-12-22',
    category: '价格核验',
    target: '边缘节点 EdgeNova 套餐价格核实',
    targetUrl: '/brands/edgenova/',
    summary: '核实确认边缘节点全系套餐价格：限时年付 ¥89/年（45GB/月）、标准月付 ¥22/120GB、限时体验月付小包 ¥15/50GB 及永久不限时流量包（¥168/200GB、¥100/100GB）均为已核实真实价格。',
    status: '已核实',
  },
  {
    date: '2026-12-19',
    category: '专题升级',
    target: '首页支柱页与 2026 / 2027 年度专题',
    targetUrl: '/',
    summary: '首页升级为「机场推荐」核心支柱页，新增 12 家品牌 10 字段统一对比表、7 类场景推荐逻辑与 FAQPage/ItemList 结构化数据；拆分 /year/2026/ 与 /year/2027/ 年度专题消除关键词内耗。',
    status: '已核实',
  },
  {
    date: '2026-12-12',
    category: '价格核验',
    target: '光年梯 Lightyear 官方入口与套餐档案',
    targetUrl: '/brands/lightyear/',
    summary: '更新光年梯官方入口链接核验状态，保留月付 ¥25/300GB 与年付跨源价差提示（待核实）。',
    status: '部分核实',
  },
  {
    date: '2026-12-12',
    category: '品牌档案',
    target: '边缘节点 EdgeNova 档案复核',
    targetUrl: '/brands/edgenova/',
    summary: '确认标准月付 ¥22/120GB（1×倍率、不限设备）为多源一致档位；限时体验小包 ¥15/50GB、限时年付 ¥89/年与永久不限时包已于 2026-12-22 全部核实。',
    status: '已核实',
  },
  {
    date: '2026-12-12',
    category: '榜单调整',
    target: '8 大排行榜专题与购买服务生命周期中心',
    targetUrl: '/rankings/',
    summary: '明确「商业唯一主推（边缘节点）≠ 客观性能排名」，其余 11 家品牌按各自公开字段参与稳定、性价比、便宜、月付、IPLC/IEPL、Clash 专题筛选。',
    status: '已核实',
  },
  {
    date: '2026-12-01',
    category: '价格核验',
    target: '可信云 / 极连云 / 闪电鼠 / 榴莲云 跨源口径核对',
    targetUrl: '/plans/',
    summary: '标记可信云（¥15/60GB vs ¥20/100GB）、极连云（年付 ¥138 vs ¥160）、闪电鼠与榴莲云等存在不同来源标价差异的字段为「待核实」。',
    status: '待核实',
  },
];

export interface PriceChangeRecord {
  brandSlug: string;
  brandName: string;
  cycle: '月付' | '年付' | '一次性';
  recordedRange: string;
  verificationStatus: '已核实' | '部分核实' | '待核实';
  lastChecked: string;
  note: string;
}

export const PRICE_HISTORY_RECORDS: PriceChangeRecord[] = [
  {
    brandSlug: 'edgenova',
    brandName: '边缘节点',
    cycle: '月付',
    recordedRange: '¥22/月（120GB）；优惠码 xk808 折后约 ¥17.6；体验小包 ¥15/月（50GB）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-22',
    note: '全系月付档位均已核实',
  },
  {
    brandSlug: 'edgenova',
    brandName: '边缘节点',
    cycle: '年付',
    recordedRange: '¥89/年（45GB/月）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-22',
    note: '已核实真实年付价格为 ¥89/年',
  },
  {
    brandSlug: 'jilianyun',
    brandName: '极连云',
    cycle: '年付',
    recordedRange: '¥138/年 vs ¥160/年（100GB/月档）',
    verificationStatus: '待核实',
    lastChecked: '2026-12-12',
    note: '不同参考源记录的年付门槛不一致',
  },
  {
    brandSlug: 'kosing',
    brandName: '可信云',
    cycle: '月付',
    recordedRange: '¥15/60GB vs ¥20/100GB',
    verificationStatus: '待核实',
    lastChecked: '2026-12-12',
    note: '入门月付档位在不同时期快照存在差异',
  },
  {
    brandSlug: 'lightyear',
    brandName: '光年梯',
    cycle: '月付',
    recordedRange: '¥25/300GB（主力月付档）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-12',
    note: '官方入口已于 2026-12-12 复核更新',
  },
];
