import { BRANDS, type BrandRecord } from './brands';

export interface RankingSection {
  heading: string;
  paragraphs: string[];
}

export interface RankingListMeta {
  slug: string;
  seoTitle: string;
  title: string;
  shortTitle: string;
  badge: string;
  badgeColor: 'blue' | 'butter' | 'peach' | 'mint' | 'lavender';
  description: string;
  criteria: string[];
  updatedAt: string;
  editorialSections: RankingSection[];
  riskNotice: string;
  relatedLinks: { label: string; href: string }[];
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
    seoTitle: '2027机场排行榜：12家机场品牌综合排名与完整档案总览',
    title: '2027 综合机场排行榜（01–12 品牌档案总览）',
    shortTitle: '2027综合总榜',
    badge: '年度总榜',
    badgeColor: 'blue',
    description:
      '2027 机场排行榜综合总览：按机场榜 Rank 固定档案编号（01–12）完整呈现 12 家收录品牌，涵盖月付起价、线路架构、协议兼容与适用场景，商业主推与普通收录严格区分。',
    criteria: ['档案完整度', '套餐周期丰富度', '协议与客户端覆盖', '唯一主推与普通收录清晰区分'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '怎么看懂这份 2027 综合机场排行榜？',
        paragraphs: [
          '市面上大多数“机场排行榜”喜欢直接排出第一名到第十名，再配上一堆看不出测试环境的千兆测速图。但凡用过两年以上机场的老用户都知道，这种单一分数榜单参考价值很有限——电信、联通、移动在不同省市连同一家机场的表现可能完全不同，一个轻度查资料的学生和一个重度看 4K 的开发者，需要的套餐结构也完全不一样。',
          '因此，机场榜 Rank 的综合排行榜采取“固定档案序号 + 透明字段对照”的方式：01 号为本站唯一商业重点推荐品牌边缘节点（EdgeNova），02–12 号按统一模板收录极连云、光年梯、速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云与神行加速。你可以先在这里一眼扫完 12 家的月付门槛和线路定位，再点击进入细分专题或品牌独立档案深挖。',
        ],
      },
      {
        heading: '12 家收录品牌的三大梯队格局',
        paragraphs: [
          '把 12 家品牌按公开套餐透明度和定位拆开看，大概可以分成三类：第一类是**多周期与明码流量型**，包括边缘节点（全线 IPLC、1×倍率、不限设备，月付/年付/不限时全覆盖）、极连云（IEPL 专线、100GB–1TB 阶梯 + 600GB 不限时）、光年梯（VLESS/Hysteria2 新协议、110GB–900GB）与速界（150GB–1200GB 大流量全周期）。',
          '第二类是**低预算轻度入门型**，代表是快狸（¥15/50GB 起）和可信云（¥15/60GB、¥96/年小包），非常适合每月只用 50–60GB 查资料、用文字 AI 工具的新手。第三类是**7 折入门 IEPL / 多线专线备选型**，涵盖云界线、大佬云、环球梯、闪电鼠、榴莲云与神行加速，起步月付落在 ¥15.4–¥16.8（原价 ¥22–¥24），适合先登录官网核对实时流量档位后再按月试错。',
        ],
      },
    ],
    riskNotice:
      '本综合总榜顺序按本站固定档案编号展示，商业主推标识不代表客观测速名次。无论选择哪一家，均建议首单先买月付并在本地宽带晚高峰（20:00–23:00）连测三天。',
    relatedLinks: [
      { label: '阅读 2027 机场推荐年度总榜', href: '/year/2027/' },
      { label: '查看机场推荐评测标准', href: '/methodology/' },
      { label: '新手机场推荐入门指南', href: '/knowledge/beginner-airport-guide/' },
    ],
    items: BRANDS.map((b) => ({
      brand: b,
      rankReason: b.isFeatured
        ? '全站唯一主推 · 全线 IPLC 专线与 1× 倍率档案完整'
        : `档案编号 #${String(b.order).padStart(2, '0')} · ${b.shortTagline}`,
    })),
    faqs: [
      {
        q: '2027 综合机场排行榜的顺序代表真实测速名次吗？',
        a: '不代表。综合榜按本站固定档案编号 01–12 展示，仅反映资料整理与主推标识规则，不构成网络测速绝对结论。',
      },
      {
        q: '新手看总榜不知道选哪家，应该怎么缩小范围？',
        a: '先确定每月预算和流量：轻度 50–60GB 看快狸、可信云或边缘节点 ¥15 体验小包；主力 100–200GB 且看重专线看边缘节点、极连云、光年梯。',
      },
      {
        q: '为什么所有品牌都强调先买月付？',
        a: '不同省市的电信、联通、移动宽带到机场入口的路由差异很大，首单花 ¥15–¥25 月付在晚高峰实测，是最省钱的避坑办法。',
      },
    ],
  },
  {
    slug: 'stable',
    seoTitle: '稳定机场推荐（2027）：IPLC/IEPL 专线与多入口冗余筛选榜',
    title: '稳定机场推荐专题：专线架构、多入口冗余与晚高峰选型',
    shortTitle: '稳定机场推荐',
    badge: '专线优先',
    badgeColor: 'mint',
    description:
      '2027 稳定机场推荐专题：优先筛选明确标注 IPLC、IEPL、BGP 多线或双入口冗余架构的机场品牌，拆解晚高峰不卡顿的真实前提、跨网排查法与低风险试错步骤。',
    criteria: ['IPLC / IEPL 专线架构标注', '多入口 / BGP 冗余标注', '1× 标准倍率透明度'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '大家口中的“稳定机场”，到底稳在哪些环节？',
        paragraphs: [
          '很多人问“有没有最稳定的机场推荐”，但很少停下来拆解“不稳定”是怎么发生的。从你打开网页到内容加载出来，数据要经过三段：本地宽带到国内入口机房、国内入口到海外落地机房、海外落地到目标网站。只要任何一段在晚 20:00–23:00 发生丢包或维护，体感就是转圈和断流。',
          '因此，判断一家机场值不值得放进“稳定候选池”，至少要看三项硬件架构特征：第一，跨境段是否采用 **IPLC 或 IEPL 专线** 以避开民用国际出口拥堵；第二，国内入口是否具备 **BGP 多线接入或双入口冗余**，防止单家运营商跨网绕路或单机房割接时全线失联；第三，节点负载是否健康、没有靠超低价疯狂超售。',
        ],
      },
      {
        heading: '本专题收录的稳定向品牌特点与使用建议',
        paragraphs: [
          '在本站 12 家收录品牌中，明确标注专线架构的共有 9 家：边缘节点（全线 IPLC 专线 + 1× 倍率 + 不限设备数，且提供 3 组官方入口与永久不限时包）、极连云（IEPL 专线 + 1× 倍率）、光年梯（多线融合/专线 + VLESS/Hysteria2），以及云界线、大佬云（多线 IEPL）、环球梯（BGP + IEPL）、闪电鼠（IEPL 双入口）、榴莲云（IPLC/IEPL 组合）与神行加速（IEPL 智能选路）。',
          '需要保持清醒的是，**架构标注只是入场券，不是免死金牌**。如果你靠跨境网络写代码、开远程会议或高频使用 AI 工具，最稳妥的配置不是赌某一家永远零维护，而是“主力月付专线 + 一个永久不限时流量包”双通道备份——平时只走主力，万一遇到上游机房临时割接，3 秒切到备用包就能无缝续上。',
        ],
      },
    ],
    riskNotice:
      '没有任何机场能保证 365 天零波动。本站不伪造晚高峰测速截图，建议重点在工作日晚 20:00–23:00 分别用家庭 Wi-Fi 和手机 5G 热点做 3 天对照实测。',
    relatedLinks: [
      { label: '晚高峰卡顿 5 步排查法', href: '/knowledge/peak-hour-lag/' },
      { label: 'BGP 三网接入优化原理', href: '/knowledge/bgp-explained/' },
      { label: '一次性不限时备用流量包', href: '/plans/onetime/' },
    ],
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => Number(b.isDedicatedLine) - Number(a.isDedicatedLine) || a.order - b.order),
      (b) =>
        b.isFeatured
          ? '唯一主推 · 全线 IPLC 专线 + 1× 倍率 + 不限设备'
          : b.isDedicatedLine
            ? `专线架构：${b.lineType} · ${b.monthlyPriceText}`
            : `中转/多线架构：${b.lineType}`,
    ),
    faqs: [
      {
        q: '标注“专线”就一定晚高峰不卡吗？',
        a: '不一定。专线主要解决跨境公网出口拥塞，但实际体验仍受专线带宽冗余、在线人数及你本地宽带（电信/联通/移动）到国内入口路由影响，首单月付实测最可靠。',
      },
      {
        q: '移动宽带用户选稳定机场有什么特别需要注意的？',
        a: '部分省市移动宽带在晚高峰连单线电信入口容易丢包，建议优先关注标注 BGP 多线、多入口或全线专线的品牌，并在晚高峰用手机 5G 与家庭宽带对照测试。',
      },
    ],
  },
  {
    slug: 'value',
    seoTitle: '性价比机场推荐（2027）：每 GB 真实单价与 1× 倍率对比榜',
    title: '性价比机场推荐专题：单位流量成本与 1× 倍率核算',
    shortTitle: '性价比机场推荐',
    badge: '单价对比',
    badgeColor: 'butter',
    description:
      '2027 高性价比机场推荐：按已核实月付起价、明确流量 GB 数与 1× 流量倍率折算真实每 GB 成本，帮你识破“低价高倍率”和“年付折算月均价”文字陷阱。',
    criteria: ['已核实单位流量成本', '1× 倍率标注完整度', '是否存在隐性门槛'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '算清真正的“性价比”：别只看标价，要算每 GB 实际成本',
        paragraphs: [
          '挑性价比机场最容易掉进两个误区：一是只看月付总额（觉得 ¥12 一定比 ¥22 划算），二是只看标称流量（觉得 200GB 一定比 120GB 划算）。把真实账算一遍你就会发现，决定性价比的公式其实很简单：**实际每 GB 单价 = 实际月付价格 ÷（标称流量 ÷ 常用节点倍率）**。',
          '举个例子：如果某家低价机场月付 ¥15 给 150GB，但好用的香港、日本节点全是 3× 倍率，那你实际可用的干净流量只有 50GB，折合 ¥0.30/GB；而如果一家全系 1× 倍率的专线机场月付 ¥22 给 120GB（用优惠码折后约 ¥17.6），折合仅 ¥0.15–¥0.18/GB，而且晚高峰体验更稳，哪一个性价比更高一目了然。',
        ],
      },
      {
        heading: '不同流量段的高性价比代表品牌怎么挑？',
        paragraphs: [
          '如果你每月用量在 **100GB–150GB 左右**，已核实明码标价的代表包括：边缘节点标准档（¥22/120GB，全线 IPLC + 1× 倍率 + 不限设备，优惠码 `xk808` 折后约 ¥17.6）、极连云基础档（¥18/100GB，IEPL 专线 1× 倍率）、光年梯入门版（¥18/110GB，支持 VLESS/Hysteria2）以及速界极速版（¥25/150GB）。',
          '如果你每月用量超过 **200GB–500GB**，可以重点对比极连云旗舰档（¥61/500GB，约 ¥0.12/GB）、光年梯专业版（¥68/450GB）或速界超速版（¥50/300GB）。而对于每月只用 50–60GB 的轻度用户，别为了追求“单价低”去买用不完的 300GB 大包，选 ¥15/50–60GB 小包或实测后转 ¥89–¥96/年小流量年付才是真省钱。',
        ],
      },
    ],
    riskNotice:
      '本榜优先把明确公布流量 GB 数与 1× 倍率的品牌前置展示；其余按官网实时档位计费的 7 折入门品牌后置提示，下单前请先在官网面板核对具体 GB 数再折算单价。',
    relatedLinks: [
      { label: '机场流量倍率 1×/2× 计算避坑', href: '/knowledge/traffic-multiplier-explained/' },
      { label: '打开套餐价格筛选器', href: '/plans/' },
      { label: '月付/年付/不限时怎么选', href: '/knowledge/monthly-vs-annual-vs-onetime/' },
    ],
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => {
        const aHasGb = a.plans.some((p) => p.billingCycle === '月付' && p.trafficGb !== null);
        const bHasGb = b.plans.some((p) => p.billingCycle === '月付' && p.trafficGb !== null);
        if (aHasGb !== bHasGb) return Number(bHasGb) - Number(aHasGb);
        return a.monthlyFrom - b.monthlyFrom;
      }),
      (b) =>
        b.isFeatured
          ? '唯一主推 · ¥22/120GB（全线 IPLC 1×倍率，折后约 ¥17.6）'
          : b.plans.some((p) => p.trafficGb !== null)
            ? `已核实明码流量 · ¥${b.monthlyFrom}/月起 · ${b.trafficRange}`
            : `月付起价 ¥${b.monthlyFrom}（具体 GB 数以官网实时档位为准）`,
    ),
    faqs: [
      {
        q: '为什么有些 ¥15.4 的品牌排在 ¥18 的品牌后面？',
        a: '因为性价比对比必须同时具备“价格”和“明确流量 GB 数”。公开资料暂未列出固定 GB 数的品牌无法直接折算每 GB 单价，因此后置展示并提醒在官网面板核对。',
      },
      {
        q: '年付折合每月 ¥7–¥8 算不算最高性价比？',
        a: '仅在两个前提下成立：一是每月 45–60GB 确实够你用；二是你已经先用月付验证过晚高峰稳定性。没实测就买年付，一旦不合本地宽带胃口反而最不划算。',
      },
    ],
  },
  {
    slug: 'cheap',
    seoTitle: '便宜机场推荐（2027）：¥15 起步低预算套餐整理与避坑指南',
    title: '便宜机场推荐专题：低预算起步套餐（¥15–¥25）与防踩坑清单',
    shortTitle: '便宜机场推荐',
    badge: '低价入门',
    badgeColor: 'peach',
    description:
      '2027 便宜机场推荐：汇总 12 家收录机场的公开月付起步价（¥15–¥25/月），拆解超低价机场背后的带宽成本逻辑，帮预算有限的轻度用户稳妥挑到靠谱入门档。',
    criteria: ['公开最低月付起价升序', '是否标明原价与折扣口径', '入门流量与倍率透明度'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '为什么不建议盲目追“3 元、5 元无限流量”的极低价机场？',
        paragraphs: [
          '搜“便宜机场推荐”时，经常能看到各种 ¥5/月、¥8/月甚至标榜“无限流量”的广告。做个最基础的成本常识题就能看穿：无论是国内中转机房带宽、跨境 IPLC/IEPL 专线还是海外原生落地 IP，机房都是按流量和带宽实打实收钱的。远低于合理成本线的报价，往往只有三种消化方式——严重超售导致晚高峰根本打不开、偷偷把常用节点改成 3×–5× 倍率扣费，或者靠卖一波年付直接关站跑路。',
          '因此，本站把“理性便宜”的合理门槛划在 **¥15–¥18/月**（或实测后转 ¥89–¥96/年小流量年付）：既能把每月开销压在一杯奶茶的价格，又让商家有正常的带宽维持成本，使用体验和生存周期比几块钱的野鸡站稳妥得多。',
        ],
      },
      {
        heading: '¥15–¥18 低预算区间的实用选法',
        paragraphs: [
          '如果你每月流量需求在 **50GB–60GB** 以内（日常 Google 搜索、学术文献、GitHub、文字 AI 对话），可以直接从这几档已核实起步价里挑：**快狸（¥15/50GB）**、**可信云（¥15/60GB，支持 VLESS/Trojan，且有 ¥96/年小包）**，以及本站主推的 **边缘节点限时体验月付小包（¥15/50GB，全线 IPLC 1×倍率）**。',
          '如果愿意多加 3 块钱预算到 **¥18/月**，流量直接翻倍到 100GB–110GB，可对比 **极连云（¥18/100GB）** 和 **光年梯（¥18/110GB）**。至于标着 7 折起步 ¥15.4–¥16.8 的 6 家 IEPL 品牌，下单前请重点看清两件事：7 折是不是仅限首月新购、次月续费恢复原价 ¥22–¥24 后是否还在你的预算内。',
        ],
      },
    ],
    riskNotice:
      '便宜档位通常对应 50GB–110GB 轻中度流量，下单前请确认客户端开启「规则（Rule）」模式，避免国内视频和网盘备份走代理把小流量包瞬间烧光。',
    relatedLinks: [
      { label: '查看月付套餐价格汇总表', href: '/plans/monthly/' },
      { label: '新手机场推荐避坑指南', href: '/knowledge/beginner-airport-guide/' },
      { label: '如何降低机场跑路风险', href: '/knowledge/airport-runaway-risk-guide/' },
    ],
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => a.monthlyFrom - b.monthlyFrom || a.order - b.order),
      (b) =>
        b.isFeatured
          ? '唯一主推 · 体验小包 ¥15/50GB、标准 ¥22/120GB、限时年付 ¥89/年'
          : `公开月付起步 ¥${b.monthlyFrom}/月 · ${b.monthlyPriceText}`,
    ),
    faqs: [
      {
        q: '¥15/月的便宜机场够平时看视频吗？',
        a: '50GB–60GB 套餐用来刷网页、查资料和聊 AI 非常充裕，偶尔看 720P/1080P 视频也没问题；但如果每天看 2 小时以上 1080P/4K 视频，建议直接选 120GB–200GB 档位。',
      },
      {
        q: '便宜机场是不是更容易跑路？怎么防？',
        a: '价格极低的野鸡站风险确实高。防损的核心不是听信承诺，而是坚持“按月付费、不囤多年付、保留官方防失联入口”，哪怕换品牌损失也只限当月十几块钱。',
      },
    ],
  },
  {
    slug: 'monthly',
    seoTitle: '月付机场推荐（2027）：支持按月试错的 12 家机场品牌汇总',
    title: '月付机场推荐专题：首单低风险按月试错品牌整理',
    shortTitle: '月付机场推荐',
    badge: '按月试错',
    badgeColor: 'blue',
    description:
      '2027 月付机场推荐：全站 12 家品牌均支持月付入门。本专题按月付档位完整度与起步价格整理，讲解首月 3 天晚高峰实测清单与月付转年付时机判断。',
    criteria: ['月付档位公开完整度', '月付起步门槛', '续费与升级灵活度'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '为什么资深编辑总是把“支持月付”放在第一条？',
        paragraphs: [
          '选机场和买宽带一样，有极强的本地网络相关性。哪怕同一座城市，电信、联通、移动不同小区宽带连到同一家机场的体验都可能不一样。有些机场故意取消月付、只卖季付或年付，本质上是把试错风险全部转嫁给了消费者。',
          '坚持首单月付的好处非常实在：花 ¥15–¥25 买一个月，你就有整整 30 天时间去验证它在工作日晚高峰（20:00–23:00）稳不稳、AI 工具跳不跳风控、客服工单回不回得及时。满意再续费或升季付/年付，不满意到期直接止损，完全没有心理负担。',
        ],
      },
      {
        heading: '拿到首月订阅后，建议怎么用好这 30 天？',
        paragraphs: [
          '前三天重点做晚高峰实测：分别在家里 Wi-Fi 和手机 5G 下测试香港、日本、新加坡的中后段节点；第二周观察面板剩余流量消耗速度，看看自己一个月真实消耗是 40GB、100GB 还是 200GB，顺便核对是不是全系 1× 扣费；等到第 25 天左右，如果整体顺手，再去对比 <a href="/plans/annual/">年付套餐榜</a> 或继续按月续费。',
        ],
      },
    ],
    riskNotice:
      '注意核对套餐到期按“30 天滚动制”还是“自然月重置”，以及支付方式是否开启了自动续费，详情可参考站内《到期日计算指南》。',
    relatedLinks: [
      { label: '查看月付套餐价格对比表', href: '/plans/monthly/' },
      { label: '套餐到期日与重置日计算', href: '/service-lifecycle/plan-dates-calculation/' },
      { label: '月付/年付/不限时搭配策略', href: '/knowledge/monthly-vs-annual-vs-onetime/' },
    ],
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => {
        const aCount = a.plans.filter((p) => p.billingCycle === '月付').length;
        const bCount = b.plans.filter((p) => p.billingCycle === '月付').length;
        return bCount - aCount || a.monthlyFrom - b.monthlyFrom;
      }),
      (b) =>
        b.isFeatured
          ? '唯一主推 · 覆盖 ¥15 体验到 ¥100 高阶多档月付，支持转年付/不限时'
          : `${b.monthlyPriceText} · ${b.trafficRange}`,
    ),
    faqs: [
      {
        q: '月付到期没用完的流量会结转到下个月吗？',
        a: '绝大多数月付周期套餐在到期或重置日都会清零当月剩余流量，只有专门的“永久不限时流量包”才会持续保留。',
      },
    ],
  },
  {
    slug: 'dedicated',
    seoTitle: '专线机场推荐（2027）：IPLC / IEPL 跨境专线机场筛选与架构对比',
    title: '专线机场推荐专题：IPLC / IEPL / BGP+IEPL 架构标注与门槛对比',
    shortTitle: '专线机场推荐',
    badge: '跨境专线',
    badgeColor: 'lavender',
    description:
      '2027 专线机场推荐：筛选 9 家明确标注 IPLC、IEPL、多线 IEPL 或 BGP+IEPL 跨境专线的机场品牌，解析全线专线与混合中转的区别、倍率核对点及适用场景。',
    criteria: ['明确标注 IPLC 或 IEPL 专线', '是否注明双入口或 BGP 多线', '1× 倍率与月付门槛'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '专线机场和普通中转机场，值不值得多花这部分钱？',
        paragraphs: [
          '如果你平时只在白天偶尔查几条外文资料，普通公网中转机场其实够用；但只要你的使用时间集中在晚 20:00–23:00，或者你在跑 SSH 终端、远程桌面、跨境语音会议和持续对话的 AI 编程工具，专线机场的价值就会立刻体现出来。',
          'IPLC（国际私用出租线路）和 IEPL（国际以太网专线）都属于运营商跨境专线通道，数据从国内入口机房直接点对点送到海外落地机房，不挤民用国际出口，晚高峰的丢包率和延迟抖动普遍比普通公网中转小得多。',
        ],
      },
      {
        heading: '筛选 2027 专线机场必须问清楚的三个问题',
        paragraphs: [
          '第一，**是“全线专线”还是“仅少量香港节点专线”**？有些混合机场只在列表里放两三条专线节点充门面，其余全走普通公网。本专题收录的 9 家品牌中，边缘节点明确标注全线 IPLC 专线与全系 1× 倍率；极连云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速均标注 IEPL 或 IPLC/IEPL 组合架构；光年梯标注多线融合/专线并支持 VLESS/Hysteria2。',
          '第二，**专线节点是不是 1× 扣费**？高倍率（2×–5×）会让专线套餐的实际可用流量大幅缩水。第三，**入口侧有没有 BGP 多线或双入口冗余**？单一入口遇到运营商维护时容易全线中断，具备双入口或多组地区节点的订阅容错率高得多。',
        ],
      },
    ],
    riskNotice:
      '专线带宽采购成本高于普通公网，请理性看待报价区间（常规月付多在 ¥15.4–¥25+），不要轻信违背带宽成本的“超低价无限流量专线”宣传。',
    relatedLinks: [
      { label: '深度阅读：IPLC 专线原理与避坑', href: '/knowledge/iplc-explained/' },
      { label: '深度阅读：IEPL 与双入口解析', href: '/knowledge/iepl-explained/' },
      { label: '查看边缘节点（全线 IPLC）档案', href: '/brands/edgenova/' },
    ],
    items: pinFeaturedFirst(
      BRANDS.filter((b) => b.isDedicatedLine),
      (b) => `专线架构：${b.lineType} · ${b.monthlyPriceText}`,
    ),
    faqs: [
      {
        q: 'IPLC 和 IEPL 专线哪个更快？',
        a: '两者同属跨境专线，物理路径相近时延迟差别极小。实际流畅度更取决于国内入口距离、专线带宽冗余以及晚高峰共享负载，详细对比见知识库《IPLC 与 IEPL 解析》。',
      },
      {
        q: '专线机场需要装特殊客户端吗？',
        a: '不需要。专线是底层传输线路，客户端依然使用通用的 Clash Verge Rev、Shadowrocket、v2rayN 或 sing-box 导入订阅即可。',
      },
    ],
  },
  {
    slug: 'clash',
    seoTitle: 'Clash 机场推荐（2027）：兼容 Clash Verge Rev / Mihomo 品牌汇总',
    title: 'Clash 机场推荐专题：兼容 Verge Rev / Mihomo 与新协议品牌',
    shortTitle: 'Clash 机场推荐',
    badge: '客户端兼容',
    badgeColor: 'mint',
    description:
      '2027 Clash 机场推荐：整理 12 家原生兼容 Clash Verge Rev（Mihomo 内核）通用订阅的机场品牌，按 VLESS、Hysteria2、Trojan 协议支持度排序并附配置避坑指南。',
    criteria: ['Clash Verge Rev / Mihomo 兼容', '新协议（VLESS / Hysteria2 / Trojan）支持', '多设备与通用订阅规范度'],
    updatedAt: '2026-12-29',
    editorialSections: [
      {
        heading: '原 Clash 停更后，选 Clash 机场重点看什么？',
        paragraphs: [
          '现在桌面端大家说的“Clash 机场”，实际指的是兼容 **Mihomo（原 Clash.Meta）内核** 的通用 YAML 订阅，最常用的免费开源客户端是 **Clash Verge Rev**。选 Clash 机场时，不需要再担心老版 Clash for Windows 兼容性，反而应该优先看两点：一是订阅链接能否直接一键导入或一键复制 YAML 链接、不用装商家私有的闭源壳客户端；二是是否支持 Trojan、VLESS 或 Hysteria2 等更抗干扰的新协议。',
          '机场榜 Rank 收录的 12 家品牌全部支持 Clash Verge Rev / Mihomo 通用订阅。其中光年梯与可信云明确支持 VLESS（光年梯另支持 Hysteria2），边缘节点与极连云支持 Shadowsocks / Trojan / V2Ray 多协议通用订阅，跨电脑、手机和平板导入都非常省心。',
        ],
      },
    ],
    riskNotice:
      '请务必仅从开源项目官方 Release 页面下载 Clash Verge Rev，切勿通过搜索引擎广告站下载来路不明的第三方打包程序。',
    relatedLinks: [
      { label: 'Clash Verge Rev 上手与排障教程', href: '/knowledge/clash-guide/' },
      { label: 'sing-box 全平台内核入门', href: '/knowledge/sing-box-client-guide/' },
      { label: '订阅更新失败 4 步排查', href: '/knowledge/subscription-failed/' },
    ],
    items: pinFeaturedFirst(
      [...BRANDS].sort((a, b) => b.protocols.length - a.protocols.length || a.order - b.order),
      (b) => `支持协议：${b.protocols.join(' / ')} · 客户端：${b.clients.slice(0, 3).join('、')}`,
    ),
    faqs: [
      {
        q: '这些机场都支持 Clash Verge Rev 和手机端小火箭吗？',
        a: '是的，12 家品牌均支持通用订阅格式，桌面端可用 Clash Verge Rev / Mihomo，iOS 可用 Shadowrocket，Android 可用 Clash Meta for Android 或 sing-box。',
      },
    ],
  },
];

export function getRankingBySlug(slug: string): RankingListMeta | undefined {
  return RANKING_LISTS.find((r) => r.slug === slug);
}
