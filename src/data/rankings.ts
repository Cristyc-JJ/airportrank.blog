import { BRANDS, type BrandRecord } from './brands';

export interface RankingListMeta {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  badgeColor: 'blue' | 'butter' | 'peach' | 'mint' | 'lavender';
  description: string;
  criteria: string[];
  updatedAt: string;
  items: { brand: BrandRecord; rankReason: string }[];
  faqs: { q: string; a: string }[];
}

function pinFeaturedFirst(
  list: BrandRecord[],
  reasonFn: (b: BrandRecord, idx: number) => string,
): { brand: BrandRecord; rankReason: string }[] {
  const featured = BRANDS.find((b) => b.isFeatured)!;
  const others = list.filter((b) => !b.isFeatured);
  const ordered = [featured, ...others];
  return ordered.map((b, idx) => ({
    brand: b,
    rankReason: reasonFn(b, idx),
  }));
}

export const RANKING_LISTS: RankingListMeta[] = [
  {
    slug: 'comprehensive',
    title: '综合机场排名总览（01–12品牌档案）',
    shortTitle: '综合总榜',
    badge: '年度总榜',
    badgeColor: 'blue',
    description:
      '按机场榜 Rank 固定档案顺序（01–12）完整呈现 12 家收录品牌，含月付起价、专线标注、客户端兼容与待核实提示；边缘节点为唯一主推，其余 11 家为普通资料收录。',
    criteria: ['档案完整度', '套餐周期丰富度', '协议与客户端覆盖', '唯一主推与普通收录清晰区分'],
    updatedAt: '2026-12-29',
    items: BRANDS.map((b) => ({
      brand: b,
      rankReason: b.isFeatured
        ? '全站唯一主推 · 全线 IPLC 专线与 1× 倍率档案完整'
        : `档案编号 #${String(b.order).padStart(2, '0')} · ${b.shortTagline}`,
    })),
    faqs: [
      {
        q: '综合机场排行榜的顺序代表真实测速名次吗？',
        a: '不代表。综合榜按本站固定档案编号 01–12 展示，仅反映资料整理与主推标识规则，不构成网络测速绝对结论。',
      },
      {
        q: '为什么部分品牌后面标注“待核实”？',
        a: '当不同公开来源存在价格差异或未公布具体流量额度时，本站会保留待核实标记，避免为了凑齐表格而编造数字。',
      },
    ],
  },
  {
    slug: 'stable',
    title: '稳定机场专题榜：专线架构与多入口冗余筛选',
    shortTitle: '稳定榜',
    badge: '专线优先',
    badgeColor: 'mint',
    description:
      '优先筛选公开资料中明确标注 IPLC、IEPL、BGP 多线或双入口冗余架构的机场品牌，适合晚高峰办公与开发者横向对比，并保留边缘节点首位主推席位。',
    criteria: ['IPLC / IEPL 专线架构标注', '多入口冗余标注', '1× 标准倍率透明度'],
    updatedAt: '2026-12-29',
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => Number(b.isDedicatedLine) - Number(a.isDedicatedLine) || a.order - b.order),
      (b) =>
        b.isFeatured
          ? '唯一主推 · 全线 IPLC 专线 + 1× 倍率'
          : b.isDedicatedLine
            ? `标注含专线架构：${b.lineType}`
            : `中转/多线架构：${b.lineType}`,
    ),
    faqs: [
      {
        q: '标注“专线”就一定晚高峰不卡吗？',
        a: '专线架构只是选型参考维度之一，实际体验仍受本地运营商（电信/联通/移动）与时段负载影响，建议首单月付验证。',
      },
    ],
  },
  {
    slug: 'value',
    title: '高性价比机场专题榜：单位流量成本与1×倍率对比',
    shortTitle: '高性价比榜',
    badge: '单价对比',
    badgeColor: 'butter',
    description:
      '围绕“已核实月付起价、明确流量额度与 1× 倍率”横向对比 12 家机场的单位流量成本，待核实品牌后置提示，帮你避开低价虚标套路。',
    criteria: ['已核实单位流量成本', '1× 倍率标注完整度', '是否存在隐性门槛'],
    updatedAt: '2026-12-12',
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => {
        const aVerified = a.plans.some((p) => p.billingCycle === '月付' && p.trafficGb && p.status === '已核实');
        const bVerified = b.plans.some((p) => p.billingCycle === '月付' && p.trafficGb && p.status === '已核实');
        if (aVerified !== bVerified) return Number(bVerified) - Number(aVerified);
        return a.monthlyFrom - b.monthlyFrom;
      }),
      (b) =>
        b.isFeatured
          ? '唯一主推 · ¥22/120GB（1×倍率，折后约 ¥17.6）'
          : b.hasUnverifiedFields && b.trafficRange.includes('待核实')
            ? `月付起价 ¥${b.monthlyFrom}（流量额度待核实）`
            : `已核实月付 ¥${b.monthlyFrom} 起 · ${b.trafficRange}`,
    ),
    faqs: [
      {
        q: '为什么有些 ¥15.4 的品牌排在 ¥18 的品牌后面？',
        a: '因为高性价比榜需要同时核对“价格”和“流量 GB 数”，流量数尚未核实的品牌会标注待核实并后置展示。',
      },
    ],
  },
  {
    slug: 'cheap',
    title: '便宜机场专题榜：低预算起步套餐整理',
    shortTitle: '便宜入门榜',
    badge: '低价入门',
    badgeColor: 'peach',
    description:
      '汇总 12 家收录机场的公开月付起步价（¥15–¥25/月），边缘节点居首位主推提示，其余 11 家按月付门槛从低到高排序并注明折扣口径。',
    criteria: ['公开最低月付起价升序', '是否标明原价与折扣口径'],
    updatedAt: '2026-12-12',
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => a.monthlyFrom - b.monthlyFrom || a.order - b.order),
      (b) =>
        b.isFeatured
          ? '唯一主推 · 标准 ¥22/月（体验小包 ¥15/月，年付 ¥89/年）'
          : `公开月付起步 ¥${b.monthlyFrom}/月 · ${b.monthlyPriceText}`,
    ),
    faqs: [
      {
        q: '便宜机场适合长期做主力吗？',
        a: '¥15–¥18 入门档通常对应 50GB–110GB 流量，适合轻度查询或先试用；高频影音或办公建议看更高流量档位。',
      },
    ],
  },
  {
    slug: 'monthly',
    title: '月付机场专题榜：支持月付试错的品牌汇总',
    shortTitle: '月付榜',
    badge: '按月试错',
    badgeColor: 'blue',
    description:
      '汇总 12 家收录机场的公开月付起步价（¥15–¥25/月），按月付档位信息完整度与低风险试错门槛整理，帮助新用户先花小预算在本地宽带晚高峰实测验证。',
    criteria: ['月付档位公开完整度', '月付起步门槛'],
    updatedAt: '2026-12-29',
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => {
        const aCount = a.plans.filter((p) => p.billingCycle === '月付').length;
        const bCount = b.plans.filter((p) => p.billingCycle === '月付').length;
        return bCount - aCount || a.monthlyFrom - b.monthlyFrom;
      }),
      (b) =>
        b.isFeatured
          ? '唯一主推 · 覆盖多档月付且支持季/年/不限时升级'
          : `${b.monthlyPriceText} · ${b.trafficRange}`,
    ),
    faqs: [
      {
        q: '为什么编辑部强烈建议首单选月付？',
        a: '任何公开资料都无法替代你本地宽带与晚高峰的真实连接体验，月付可以把试错成本控制在 ¥15–¥25 左右。',
      },
    ],
  },
  {
    slug: 'dedicated',
    title: 'IPLC / IEPL 专线机场专题榜：架构标注与套餐门槛',
    shortTitle: 'IPLC/IEPL榜',
    badge: '跨境专线',
    badgeColor: 'lavender',
    description:
      '仅筛选公开资料中明确标注 IPLC、IEPL、多线 IEPL 或 BGP+IEPL 跨境专线的 9 家机场品牌，横向对比月付起价、倍率透明度与官方直达入口。',
    criteria: ['明确标注 IPLC 或 IEPL 专线', '是否注明双入口或智能选路'],
    updatedAt: '2026-12-29',
    items: pinFeaturedFirst(
      BRANDS.filter((b) => b.isDedicatedLine),
      (b) => `专线标注：${b.lineType} · ${b.monthlyPriceText}`,
    ),
    faqs: [
      {
        q: 'IPLC 和 IEPL 有什么区别？',
        a: '两者均为跨境专线常见架构名称，具体区别与适用场景可查看知识库《IPLC 与 IEPL 专线科普》。',
      },
    ],
  },
  {
    slug: 'clash',
    title: 'Clash 机场专题榜：兼容 Verge Rev/Mihomo',
    shortTitle: 'Clash榜',
    badge: '客户端兼容',
    badgeColor: 'mint',
    description:
      '整理兼容 Clash Verge Rev / Mihomo 通用订阅协议的品牌，按支持新协议（VLESS / Hysteria2 / Trojan）与档案完整度排序。',
    criteria: ['Clash Verge Rev / Mihomo 兼容', '协议覆盖范围'],
    updatedAt: '2026-12-12',
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => b.protocols.length - a.protocols.length || a.order - b.order),
      (b) => `支持协议：${b.protocols.join(' / ')} · 客户端：${b.clients.slice(0, 3).join('、')}`,
    ),
    faqs: [
      {
        q: '这些机场都支持 Clash Verge Rev 吗？',
        a: '12 家品牌资料均标注支持通用 Clash / Mihomo 订阅，导入后请核对系统代理与规则模式开关。',
      },
    ],
  },
];

export function getRankingBySlug(slug: string): RankingListMeta | undefined {
  return RANKING_LISTS.find((r) => r.slug === slug);
}
