export interface UpdateLogItem {
  date: string;
  category: '品牌档案' | '价格核验' | '榜单调整' | '专题升级';
  target: string;
  targetUrl: string;
  summary: string;
  status: '已核实';
}

export const UPDATE_LOGS: UpdateLogItem[] = [
  {
    date: '2026-12-31',
    category: '品牌档案',
    target: '全站机场品牌数据库升级至 16 家已核实档案（新增云镜、云图、鲲鹏加速、瞬云）',
    targetUrl: '/brands/',
    summary:
      '依据 2026-12-31 品牌资料总档与最新后台截图，全面更新边缘节点（¥23.50/120GB 码 by668、¥89/年 45GB/月、¥168 永久 200GB、新增菲律宾/土耳其节点）及云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速全部明码套餐，并新增云镜、云图、鲲鹏加速、瞬云 4 家已核实档案，全站所有公开品牌字段均已核实。',
    status: '已核实',
  },
  {
    date: '2026-12-29',
    category: '专题升级',
    target: '2027 机场推荐年度专题与客户端/线路教程扩充',
    targetUrl: '/year/2027/',
    summary:
      '完成全站外链巡检与商业链接 sponsored 属性统一，深度升级 2027 机场推荐专题、选购指南与线路客户端教程。',
    status: '已核实',
  },
  {
    date: '2026-12-19',
    category: '专题升级',
    target: '首页支柱页与 2026 / 2027 年度专题分工',
    targetUrl: '/',
    summary:
      '首页升级为「机场推荐」核心支柱页，配备全站统一字段对比表、7 类场景选型逻辑与 FAQPage/ItemList 结构化数据；拆分 /year/2026/ 与 /year/2027/ 年度专题消除关键词内耗。',
    status: '已核实',
  },
  {
    date: '2026-12-12',
    category: '榜单调整',
    target: '7 大排行榜专题与购买服务生命周期中心',
    targetUrl: '/rankings/',
    summary:
      '明确「商业唯一主推（边缘节点）≠ 客观性能排名」，其余收录品牌均按各自已核实公开字段参与稳定、性价比、便宜、月付、IPLC/IEPL、Clash 专题筛选。',
    status: '已核实',
  },
];

export interface PriceChangeRecord {
  brandSlug: string;
  brandName: string;
  cycle: '月付' | '年付' | '一次性';
  recordedRange: string;
  verificationStatus: '已核实';
  lastChecked: string;
  note: string;
}

export const PRICE_HISTORY_RECORDS: PriceChangeRecord[] = [
  {
    brandSlug: 'edgenova',
    brandName: '边缘节点',
    cycle: '月付',
    recordedRange: '¥23.50/月（120GB，码 by668 8折）；历史旧档曾记录 ¥22/月',
    verificationStatus: '已核实',
    lastChecked: '2026-12-31',
    note: '按 2026-12-31 最新后台截图更新，新增菲律宾/土耳其节点',
  },
  {
    brandSlug: 'edgenova',
    brandName: '边缘节点',
    cycle: '年付',
    recordedRange: '¥89/年（45GB/月，码 xk808 8折）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-31',
    note: '每月 45GB 额度，优惠码 xk808 享 8 折',
  },
  {
    brandSlug: 'edgenova',
    brandName: '边缘节点',
    cycle: '一次性',
    recordedRange: '¥168 / 200GB 一次性总量（码 xk808 8折）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-31',
    note: '主推永久不限时套餐，不自动重置',
  },
  {
    brandSlug: 'jilianyun',
    brandName: '极连云',
    cycle: '年付',
    recordedRange: '¥183.60/年（100GB/月）至 ¥1468.80/年（1000GB/月）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-31',
    note: '月付、季付、半年付、年付四档全量核实',
  },
  {
    brandSlug: 'lightyear',
    brandName: '光年梯',
    cycle: '月付',
    recordedRange: '¥18/110GB（入门）、¥34/220GB（晋级）、¥68/450GB（专业）、¥89/年（50GB/月）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-31',
    note: '全周期价格与独享私人专线档位均已核实',
  },
  {
    brandSlug: 'yunjiexian',
    brandName: '云界线',
    cycle: '月付',
    recordedRange: '¥19.88/100GB 起（首单码 yjx888 8折约 ¥15.91）；¥96/年（60GB/月）',
    verificationStatus: '已核实',
    lastChecked: '2026-12-31',
    note: '月付、年付与 4 档一次性不限时包全量补齐',
  },
];
