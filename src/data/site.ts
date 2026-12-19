export const SITE = {
  domain: 'airportrank.blog',
  url: 'https://airportrank.blog',
  zhName: '机场榜 Rank',
  enName: 'AirportRank',
  titleSuffix: '机场榜 Rank',
  tagline: '2026–2027 机场推荐排行榜与品牌资料对比站',
  updatedDate: '2026-12-12',
  mascotName: '团团 Ranky',
  description:
    '机场榜 Rank（airportrank.blog）是 2026–2027 机场推荐排行榜与品牌资料对比站，持续整理 12 家机场品牌档案、套餐价格对比、线路百科与选购指南。',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; tag?: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '/' },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '综合机场榜', href: '/rankings/comprehensive/', tag: '主榜' },
      { label: '2026 机场推荐', href: '/year/2026/', tag: '年度' },
      { label: '2027 机场推荐', href: '/year/2027/', tag: '年度' },
      { label: '稳定机场专题', href: '/rankings/stable/' },
      { label: '高性价比机场', href: '/rankings/value/' },
      { label: '便宜机场专题', href: '/rankings/cheap/' },
      { label: '月付机场专题', href: '/rankings/monthly/' },
      { label: 'IPLC / IEPL 专题', href: '/rankings/dedicated/' },
      { label: 'Clash 机场专题', href: '/rankings/clash/' },
    ],
  },
  {
    label: '品牌档案',
    href: '/brands/',
    children: [
      { label: '边缘节点', href: '/brands/edgenova/', tag: '主推' },
      { label: '极连云', href: '/brands/jilianyun/' },
      { label: '光年梯', href: '/brands/lightyear/' },
      { label: '全部品牌（12家）', href: '/brands/' },
    ],
  },
  { label: '套餐价格', href: '/plans/' },
  {
    label: '购买与服务',
    href: '/service-lifecycle/',
    children: [
      { label: '购买与服务档案（19篇）', href: '/service-lifecycle/', tag: '新' },
      { label: '到期日计算与工单工具', href: '/service-lifecycle/#lifecycle-tools' },
      { label: '2026–2027 选购指南', href: '/guides/2026-2027-airport-guide/' },
    ],
  },
  { label: '线路知识', href: '/knowledge/' },
  { label: 'FAQ', href: '/faq/' },
  { label: '关于我们', href: '/about/' },
];
