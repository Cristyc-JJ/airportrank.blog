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
    date: '2026-12-29',
    category: '专题升级',
    target: '全站 12 家品牌档案补全、外链巡检与 2027 专题深度扩充',
    targetUrl: '/year/2027/',
    summary:
      '完成 12 家品牌 14 条官方注册入口实时状态巡检（13 条 HTTP 200，榴莲云 HTTP 308），统一商业链接 sponsored 属性；补全各品牌优缺点、适用人群、客服与退款核验口径；深度重写 2027 机场推荐专题、选购指南与 8 篇线路客户端教程。',
    status: '已核实',
  },
  {
    date: '2026-12-22',
    category: '价格核验',
    target: '边缘节点 EdgeNova 套餐价格核实',
    targetUrl: '/brands/edgenova/',
    summary:
      '核实确认边缘节点全系套餐价格：限时年付 ¥89/年（45GB/月）、标准月付 ¥22/120GB、限时体验月付小包 ¥15/50GB 及永久不限时流量包（¥168/200GB、¥100/100GB）均为已核实真实价格。',
    status: '已核实',
  },
  {
    date: '2026-12-19',
    category: '专题升级',
    target: '首页支柱页与 2026 / 2027 年度专题',
    targetUrl: '/',
    summary:
      '首页升级为「机场推荐」核心支柱页，新增 12 家品牌 10 字段统一对比表、7 类场景推荐逻辑与 FAQPage/ItemList 结构化数据；拆分 /year/2026/ 与 /year/2027/ 年度专题消除关键词内耗。',
    status: '已核实',
  },
  {
    date: '2026-12-12',
    category: '价格核验',
    target: '光年梯 Lightyear 官方入口与套餐档案',
    targetUrl: '/brands/lightyear/',
    summary:
      '更新光年梯官方入口链接核验状态，确认月付档位为入门版 ¥18/110GB、晋级版 ¥34/220GB、专业版 ¥68/450GB 及限时年付 ¥89/年（50GB/月）；修正早期快照中 ¥25/300GB 历史口径冲突。',
    status: '部分核实',
  },
  {
    date: '2026-12-12',
    category: '榜单调整',
    target: '7 大排行榜专题与购买服务生命周期中心',
    targetUrl: '/rankings/',
    summary:
      '明确「商业唯一主推（边缘节点）≠ 客观性能排名」，其余 11 家品牌按各自公开字段参与稳定、性价比、便宜、月付、IPLC/IEPL、Clash 专题筛选。',
    status: '已核实',
  },
  {
    date: '2026-12-01',
    category: '价格核验',
    target: '极连云 / 可信云 / 云界线 / 大佬云 / 环球梯 / 闪电鼠 / 榴莲云 / 神行加速 跨源核对',
    targetUrl: '/plans/',
    summary:
      '对缺少明确流量 GB 数、倍率或存在不同时期标价差异的品牌统一保留「待核实」标记，避免将未确认数据写成事实。',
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
    lastChecked: '2026-12-29',
    note: '全系月付、年付及永久不限时流量包均已核实',
  },
  {
    brandSlug: 'edgenova',
    brandName: '边缘节点',
    cycle: '年付',
    recordedRange: '¥89/年（45GB/月）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-29',
    note: '已核实真实年付价格为 ¥89/年',
  },
  {
    brandSlug: 'jilianyun',
    brandName: '极连云',
    cycle: '年付',
    recordedRange: '¥172.8/年起（另有限时体验 ¥96/年，60GB/月）',
    verificationStatus: '部分核实',
    lastChecked: '2026-12-29',
    note: '月付四档与限时体验年付已核实；季付/半年付折扣以官网为准',
  },
  {
    brandSlug: 'lightyear',
    brandName: '光年梯',
    cycle: '月付',
    recordedRange: '¥18/110GB（入门）、¥34/220GB（晋级）、¥68/450GB（专业）',
    verificationStatus: '部分核实',
    lastChecked: '2026-12-29',
    note: '已修正旧版日志中 ¥25/300GB 口径冲突；一次性流量包待核实',
  },
  {
    brandSlug: 'kosing',
    brandName: '可信云',
    cycle: '月付',
    recordedRange: '¥15/60GB（小流量月付）、¥96/年（60GB/月小流量年付）',
    verificationStatus: '部分核实',
    lastChecked: '2026-12-29',
    note: '高阶档位（150GB/300GB/600GB）年付价格以官网为准',
  },
];
