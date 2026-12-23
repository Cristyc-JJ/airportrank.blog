export interface PlanItem {
  name: string;
  billingCycle: '月付' | '季付' | '半年付' | '年付' | '一次性';
  priceText: string;
  priceValue: number | null;
  traffic: string;
  trafficGb: number | null;
  multiplier: string;
  status: '已核实' | '待核实';
  note?: string;
}

export interface BrandFaq {
  q: string;
  a: string;
}

export interface BrandRecord {
  order: number;
  slug: string;
  zhName: string;
  enName: string;
  isFeatured: boolean;
  featuredLabel?: string;
  logo: string;
  logoAlt: string;
  officialUrl: string;
  officialUrls?: string[];
  urlNote: string;
  shortTagline: string;
  summary: string;
  editorialNotes: string[];
  monthlyFrom: number;
  monthlyPriceText: string;
  annualPriceText: string;
  onetimePriceText: string;
  trafficRange: string;
  multiplier: string;
  lineType: string;
  isDedicatedLine: boolean;
  regions: string[];
  protocols: string[];
  clients: string[];
  devices: string;
  updatedAt: string;
  sources: string[];
  conflictNotice?: string;
  hasUnverifiedFields: boolean;
  plans: PlanItem[];
  faqs: BrandFaq[];
}

export const BRANDS: BrandRecord[] = [
  {
    order: 1,
    slug: 'edgenova',
    zhName: '边缘节点',
    enName: 'EdgeNova',
    isFeatured: true,
    featuredLabel: '全站唯一主推',
    logo: '/images/brands/edgenova.webp',
    logoAlt: '边缘节点 EdgeNova 品牌徽标',
    officialUrl: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    officialUrls: [
      'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9',
      'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9',
    ],
    urlNote: 'HTTPS 官方注册入口（3 组线路随机跳转）',
    shortTagline: '全线 IPLC 专线 · 1× 倍率 · 不限同时在线设备',
    summary:
      '机场榜 Rank 全站唯一主推品牌。公开资料显示其主打全线 IPLC 专线架构、全系 1× 流量倍率与不限同时在线设备数，覆盖月付、季付、半年付、年付及永久不限时流量包。',
    editorialNotes: [
      '作为本站唯一重点推荐品牌，边缘节点在档案完整度与计费周期丰富度上均较突出，标准月付档为 ¥22/月（120GB，1×倍率），使用优惠码 xk808 折后约 ¥17.6/月。',
      '全系套餐价格已于 2026-12-22 核实确认：包含限时体验月付小包 ¥15/月（50GB）、标准月付 ¥22/月（120GB）、进阶/高级月付 ¥35–¥100/月、限时年付 ¥89/年（45GB/月）以及永久不限时流量包（¥168/200GB、¥100/100GB）。',
      '协议与客户端方面兼容 Shadowsocks、Trojan、V2Ray，适配 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN 与 sing-box。',
    ],
    monthlyFrom: 22,
    monthlyPriceText: '¥22/月起（体验小包 ¥15/月；优惠码折后约 ¥17.6）',
    annualPriceText: '¥89/年（已核实）',
    onetimePriceText: '¥168/200GB、¥100/100GB（已核实）',
    trafficRange: '45GB–1000GB/月（另含不限时流量包）',
    multiplier: '1×',
    lineType: '全线 IPLC 专线',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国', '马来西亚'],
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    devices: '不限同时在线设备数',
    updatedAt: '2026-12-22',
    sources: ['官方套餐核验', '公开品牌档案快照'],
    hasUnverifiedFields: false,
    plans: [
      { name: '极界·标准套餐', billingCycle: '月付', priceText: '¥22', priceValue: 22, traffic: '120 GB/月', trafficGb: 120, multiplier: '1×', status: '已核实', note: '主力月付档，优惠码 xk808 折后约 ¥17.6' },
      { name: '限时体验月付小包', billingCycle: '月付', priceText: '¥15', priceValue: 15, traffic: '50 GB/月', trafficGb: 50, multiplier: '1×', status: '已核实', note: '入门体验档' },
      { name: '极界·专享/进阶/高级', billingCycle: '月付', priceText: '¥35–¥100', priceValue: 35, traffic: '200GB–499GB/月', trafficGb: 200, multiplier: '1×', status: '已核实' },
      { name: '限时年付套餐', billingCycle: '年付', priceText: '¥89/年', priceValue: 89, traffic: '45GB/月', trafficGb: 45, multiplier: '1×', status: '已核实', note: '已核实真实年付价格' },
      { name: '永久不限时流量包', billingCycle: '一次性', priceText: '¥168/200GB、¥100/100GB', priceValue: 168, traffic: '200GB / 100GB', trafficGb: 200, multiplier: '1×', status: '已核实', note: '不按月重置，适合备用' },
    ],
    faqs: [
      { q: '边缘节点为什么是机场榜 Rank 的唯一主推？', a: '本站商业展示规则明确仅设边缘节点为唯一主推品牌，其全线 IPLC 专线、1× 倍率与多周期套餐档案完整且价格已核实（年付 ¥89/年、标准月付 ¥22/120GB），仍建议新用户先月付体验。' },
      { q: '边缘节点支持哪些 Clash 客户端？', a: '支持通用订阅，兼容 Clash Verge Rev、Mihomo 内核客户端、Shadowrocket、v2rayN 与 sing-box。' },
    ],
  },
  {
    order: 2,
    slug: 'jilianyun',
    zhName: '极连云',
    enName: 'JilianCloud',
    isFeatured: false,
    logo: '/images/brands/jilianyun.webp',
    logoAlt: '极连云 JilianCloud 品牌徽标',
    officialUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: 'IEPL 专线标注 · 100GB–1TB 阶梯月付 + 600GB 不限时包',
    summary:
      '普通收录品牌。资料显示极连云提供 ¥18/月（100GB）起的四档月付套餐，并配备 ¥96/年限时体验年付以及 ¥399/600GB 不限时流量包。',
    editorialNotes: [
      '极连云的月付阶梯从 100GB（¥18）延伸至 1.0TB（¥122），并明确标注 1× 流量倍率，适合对月流量跨度要求明确的用户。',
      '季付与半年付具体折扣金额在部分来源中标注“以官网为准”，下单前建议直接在用户面板核对实时结算价。',
    ],
    monthlyFrom: 18,
    monthlyPriceText: '¥18/月起（100GB）',
    annualPriceText: '¥172.8/年起（另有限时体验 ¥96/年）',
    onetimePriceText: '¥399 / 600GB 不限时',
    trafficRange: '60GB–1.0TB/月（含 600GB 不限时）',
    multiplier: '1×',
    lineType: 'IEPL 专线（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    devices: '多设备同时在线（以官网为准）',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    hasUnverifiedFields: true,
    plans: [
      { name: '极连云·基础套餐', billingCycle: '月付', priceText: '¥18', priceValue: 18, traffic: '100 GB/月', trafficGb: 100, multiplier: '1×', status: '已核实' },
      { name: '极连云·进阶套餐', billingCycle: '月付', priceText: '¥32', priceValue: 32, traffic: '200 GB/月', trafficGb: 200, multiplier: '1×', status: '已核实' },
      { name: '极连云·旗舰套餐', billingCycle: '月付', priceText: '¥61', priceValue: 61, traffic: '500 GB/月', trafficGb: 500, multiplier: '1×', status: '已核实' },
      { name: '限时年付套餐体验', billingCycle: '年付', priceText: '¥96/年', priceValue: 96, traffic: '60 GB/月', trafficGb: 60, multiplier: '1×', status: '已核实' },
      { name: '极连云·不限时套餐', billingCycle: '一次性', priceText: '¥399', priceValue: 399, traffic: '600 GB 不限时', trafficGb: 600, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '极连云有没有不限时流量包？', a: '公开资料收录了一档 ¥399 / 600GB 的不限时套餐，具体是否支持叠加请以官网实时说明为准。' },
    ],
  },
  {
    order: 3,
    slug: 'lightyear',
    zhName: '光年梯',
    enName: 'Lightyear',
    isFeatured: false,
    logo: '/images/brands/lightyear.webp',
    logoAlt: '光年梯 Lightyear 品牌徽标',
    officialUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: 'VLESS / Hysteria2 协议支持 · ¥18/110GB 起步',
    summary:
      '普通收录品牌。光年梯公开资料覆盖 ¥18/月（110GB）至 ¥130/月（900GB）四档月付、¥89 限时年付，并支持 VLESS 与 Hysteria2 等较新协议。',
    editorialNotes: [
      '相比常见仅标注 SS/Trojan 的品牌，光年梯在参考资料中明确列出了 VLESS 与 Hysteria2 支持，适合使用支持新协议客户端（如 Clash Verge Rev、sing-box）的用户。',
      '资料中另包含 ¥680/月的独享私人专线档位，普通个人用户通常从 ¥18 入门版月付开始验证即可。',
    ],
    monthlyFrom: 18,
    monthlyPriceText: '¥18/月起（110GB）',
    annualPriceText: '¥172.8/年起（另有限时 ¥89/年）',
    onetimePriceText: '以官网为准（待核实）',
    trafficRange: '50GB–900GB/月',
    multiplier: '1×（部分节点以面板为准）',
    lineType: '多线融合 / 专线（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['VLESS', 'Trojan', 'Hysteria2'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    devices: '多平台兼容',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    hasUnverifiedFields: true,
    plans: [
      { name: '光年梯 入门版', billingCycle: '月付', priceText: '¥18', priceValue: 18, traffic: '110 GB/月', trafficGb: 110, multiplier: '1×', status: '已核实' },
      { name: '光年梯 晋级版', billingCycle: '月付', priceText: '¥34', priceValue: 34, traffic: '220 GB/月', trafficGb: 220, multiplier: '1×', status: '已核实' },
      { name: '光年梯 专业版', billingCycle: '月付', priceText: '¥68', priceValue: 68, traffic: '450 GB/月', trafficGb: 450, multiplier: '1×', status: '已核实' },
      { name: '年付限时套餐', billingCycle: '年付', priceText: '¥89/年', priceValue: 89, traffic: '50 GB/月', trafficGb: 50, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '光年梯支持 Hysteria2 吗？', a: '参考资料标注其支持 VLESS、Trojan 与 Hysteria2，使用前请确认本地客户端内核版本已升级至支持相应协议的版本。' },
    ],
  },
  {
    order: 4,
    slug: 'speedworld',
    zhName: '速界',
    enName: 'SpeedWorld',
    isFeatured: false,
    logo: '/images/brands/speedworld.webp',
    logoAlt: '速界 SpeedWorld 品牌徽标',
    officialUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: '月/季/半年/年全周期完整 · 150GB–1200GB 大流量档',
    summary:
      '普通收录品牌。速界的月付、季付、半年付、年付价格体系在参考资料中较为完整，常规起步档为 ¥25/月（150GB），另有活动起步 ¥15 口径待核实。',
    editorialNotes: [
      '速界套餐流量起步较高（150GB/月），最高延展到 1200GB/月（跃迁版），且季付（¥71）、半年付（¥135）、年付（¥255）金额清晰。',
      '部分来源提到存在 ¥15 活动起步价，但未给出固定对应流量档位，本站已标注待核实。',
    ],
    monthlyFrom: 25,
    monthlyPriceText: '¥25/月起（150GB；活动起步 ¥15 待核实）',
    annualPriceText: '¥255/年起',
    onetimePriceText: '以官网为准（待核实）',
    trafficRange: '150GB–1200GB/月',
    multiplier: '1×（资料标注）',
    lineType: '多线中转 / 专线（资料标注）',
    isDedicatedLine: false,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['V2Ray', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    devices: '多平台兼容',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '活动起步 ¥15 口径与常规 ¥25/150GB 档存在差异，待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: '极速版', billingCycle: '月付', priceText: '¥25', priceValue: 25, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '极速版（季付）', billingCycle: '季付', priceText: '¥71', priceValue: 71, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '极速版（年付）', billingCycle: '年付', priceText: '¥255', priceValue: 255, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '超速版', billingCycle: '月付', priceText: '¥50', priceValue: 50, traffic: '300 GB/月', trafficGb: 300, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '速界适合小流量轻度用户吗？', a: '其常规起步档就是 150GB/月（¥25），更偏向中度及以上流量需求用户；若仅需 50–60GB，可对比快狸或可信云。' },
    ],
  },
  {
    order: 5,
    slug: 'kuaili',
    zhName: '快狸',
    enName: 'KuaiLi',
    isFeatured: false,
    logo: '/images/brands/kuaili.webp',
    logoAlt: '快狸 KuaiLi 品牌徽标',
    officialUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: '¥15/50GB 低门槛月付入门 · 4 档月付结构清晰',
    summary:
      '普通收录品牌。快狸以低门槛月付为特点，提供 ¥15（50GB）、¥22（100GB）、¥35（250GB）与 ¥95（500GB）四档月付方案。',
    editorialNotes: [
      '在已核实起步月付价的品牌中，快狸与可信云并列 ¥15 最低入门门槛，适合预算敏感型用户先按月试用。',
      '季付、半年付、年付价格在公开资料中未统一列明，标注“以官网为准”。',
    ],
    monthlyFrom: 15,
    monthlyPriceText: '¥15/月起（50GB）',
    annualPriceText: '以官网为准（待核实）',
    onetimePriceText: '以官网为准（待核实）',
    trafficRange: '50GB–500GB/月',
    multiplier: '1×（资料标注）',
    lineType: '中转 / 优化线路（资料标注）',
    isDedicatedLine: false,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['V2Ray', 'Shadowsocks'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    hasUnverifiedFields: true,
    plans: [
      { name: '月猩小包', billingCycle: '月付', priceText: '¥15', priceValue: 15, traffic: '50 GB/月', trafficGb: 50, multiplier: '1×', status: '已核实' },
      { name: '小狸基础版', billingCycle: '月付', priceText: '¥22', priceValue: 22, traffic: '100 GB/月', trafficGb: 100, multiplier: '1×', status: '已核实' },
      { name: '灵狸标准版', billingCycle: '月付', priceText: '¥35', priceValue: 35, traffic: '250 GB/月', trafficGb: 250, multiplier: '1×', status: '已核实' },
      { name: '夜狸强化版', billingCycle: '月付', priceText: '¥95', priceValue: 95, traffic: '500 GB/月', trafficGb: 500, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '快狸 ¥15 套餐够日常使用吗？', a: '50GB/月适合网页检索、社交沟通与 AI 文本工具等中轻度场景；若有大量高清视频需求，建议看 100GB–250GB 档位。' },
    ],
  },
  {
    order: 6,
    slug: 'kosing',
    zhName: '可信云',
    enName: 'Kosing Cloud',
    isFeatured: false,
    logo: '/images/brands/kosing.webp',
    logoAlt: '可信云 Kosing Cloud 品牌徽标',
    officialUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: '¥15/60GB 月付 · ¥96/年小流量包 · VLESS / Trojan',
    summary:
      '普通收录品牌。可信云提供 ¥15/月（60GB）与 ¥96/年（60GB/月）两档小流量入门方案，同时向上覆盖 150GB–600GB 月付档。',
    editorialNotes: [
      '可信云的小流量包兼顾月付（¥15）与年付（¥96），对轻量备用或固定办公查资料用户较友好；协议支持 VLESS 与 Trojan。',
      '高阶档位（150GB/300GB/600GB）的年付价格未在公开资料中完全展开，标注以官网为准。',
    ],
    monthlyFrom: 15,
    monthlyPriceText: '¥15/月起（60GB）',
    annualPriceText: '¥96/年（60GB/月小流量包）',
    onetimePriceText: '以官网为准（待核实）',
    trafficRange: '60GB–600GB/月',
    multiplier: '1×（资料标注）',
    lineType: '中转 / 多线架构（资料标注）',
    isDedicatedLine: false,
    regions: ['香港', '台湾', '日本', '新加坡', '美国'],
    protocols: ['VLESS', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN', 'sing-box'],
    devices: '多平台兼容',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    hasUnverifiedFields: true,
    plans: [
      { name: '月付小流量包', billingCycle: '月付', priceText: '¥15', priceValue: 15, traffic: '60 GB/月', trafficGb: 60, multiplier: '1×', status: '已核实' },
      { name: '小流量包（年付）', billingCycle: '年付', priceText: '¥96/年', priceValue: 96, traffic: '60 GB/月', trafficGb: 60, multiplier: '1×', status: '已核实' },
      { name: '基础版', billingCycle: '月付', priceText: '¥25', priceValue: 25, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '标准版', billingCycle: '月付', priceText: '¥50', priceValue: 50, traffic: '300 GB/月', trafficGb: 300, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '可信云的 ¥96 年付包每月有多少流量？', a: '公开资料标注为 60GB/月重置，折合每月 ¥8，适合轻度日常访问。' },
    ],
  },
  {
    order: 7,
    slug: 'yunjiexian',
    zhName: '云界线',
    enName: 'YunJieXian',
    isFeatured: false,
    logo: '/images/brands/yunjiexian.webp',
    logoAlt: '云界线 YunJieXian 品牌徽标',
    officialUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    urlNote: 'HTTPS 官方入口（已修正原始协议前缀并验证 HTTP 200）',
    shortTagline: 'IEPL 专线标注 · 7 折月付起步 ¥15.4（原价 ¥22）',
    summary:
      '云界线（YunJieXian）为机场榜 Rank 普通收录品牌，公开资料将其归类为 IEPL 专线方案，当前已确认的月付参考口径为 7 折起步 ¥15.4/月（原价 ¥22），具体流量 GB 数、倍率与年付档位仍待官方核实。',
    editorialNotes: [
      '入口可用性核验记录：原始档案提供的网址存在协议前缀笔误（https\\:/），编辑部已修正为标准 HTTPS 地址，并在本地核验记录中确认返回 HTTP 200。',
      '已核实与待核实边界：当前可确认项为「IEPL 专线标注」「7 折月付 ¥15.4（原价 ¥22）」「兼容 Shadowsocks / Trojan 通用订阅」；尚未核实项包括各档位月流量额度、是否存在高倍率节点、设备并发上限以及季/年付价格。',
      '适用人群与选型提醒：如果你正在对比 15 元档位的 IEPL 专线入门品牌，可将云界线列入备选清单，但务必先注册登录后在官网套餐页确认真实流量，并坚持首单月付试错。',
    ],
    monthlyFrom: 15.4,
    monthlyPriceText: '¥15.4/月起（原价 ¥22，7折口径）',
    annualPriceText: '待核实',
    onetimePriceText: '待核实',
    trafficRange: '以官网实时档位为准（待核实）',
    multiplier: '待核实',
    lineType: 'IEPL 专线（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国（待核实）'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-22',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '具体月流量额度、流量倍率与年付档位公开资料缺失，已标待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IEPL 基础方案（7折口径）', billingCycle: '月付', priceText: '¥15.4（原价 ¥22）', priceValue: 15.4, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '为什么云界线的流量额度标为待核实？', a: '本站严格遵守不虚构未核实数据的原则，参考站仅记录了 IEPL 基础方案的 7 折起步价，未给出明确 GB 数，因此标为待核实。' },
      { q: '云界线官网链接打不开怎么办？', a: '请确保使用本站修正后的标准 HTTPS 链接访问；若后续品牌更换域名，可先参考站内《域名更换核验指南》再登录老账号核对订单记录。' },
    ],
  },
  {
    order: 8,
    slug: 'dalaoyun',
    zhName: '大佬云',
    enName: 'DaLaoYun',
    isFeatured: false,
    logo: '/images/brands/dalaoyun.webp',
    logoAlt: '大佬云 DaLaoYun 品牌徽标',
    officialUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: '多线 IEPL 标注 · 7 折月付起步 ¥16.1（原价 ¥23）',
    summary:
      '大佬云（DaLaoYun）为机场榜 Rank 普通收录品牌，公开资料标注其主打「多线 IEPL」方案，月付原价口径 ¥23/月、7 折起步价 ¥16.1/月。相比 ¥15.4 档位门槛略高 ¥0.7，具体流量与长周期规则以官网实时页为准。',
    editorialNotes: [
      '架构特点解读：与单一“IEPL 专线”表述不同，大佬云公开资料强调「多线 IEPL」定位，通常用于覆盖不同网络环境下的跨境转发需求，但实际冗余程度与晚高峰表现仍须在本地宽带中亲自验证。',
      '价格与待核实清单：目前仅收录 7 折起步档 ¥16.1/月（原价 ¥23），略高于同批 ¥15.4 起步品牌；其月流量 GB 数、1×/高倍率规则、同时在线设备数及年付/一次性流量包均尚缺公开跨源证据，保持待核实状态。',
      '客户端与下单建议：支持 Shadowsocks 与 Trojan 协议，可配合 Clash Verge Rev、Shadowrocket 与 v2rayN 导入通用订阅；新用户下单前应优先确认折扣是一次性首单优惠还是长期续费价。',
    ],
    monthlyFrom: 16.1,
    monthlyPriceText: '¥16.1/月起（原价 ¥23，7折口径）',
    annualPriceText: '待核实',
    onetimePriceText: '待核实',
    trafficRange: '以官网实时档位为准（待核实）',
    multiplier: '待核实',
    lineType: '多线 IEPL（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国（待核实）'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-22',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '具体流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: '多线 IEPL 起步档（7折口径）', billingCycle: '月付', priceText: '¥16.1（原价 ¥23）', priceValue: 16.1, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '大佬云适合什么客户端？', a: '资料显示兼容 Clash Verge Rev、Shadowrocket 与 v2rayN 等主流开源/第三方订阅客户端。' },
      { q: '大佬云标注的 ¥16.1 是长期续费价吗？', a: '公开参考口径为原价 ¥23 的 7 折起步价，是否仅限首月新用户折扣请在结算页二次核对。' },
    ],
  },
  {
    order: 9,
    slug: 'huanqiuti',
    zhName: '环球梯',
    enName: 'HuanQiuTi',
    isFeatured: false,
    logo: '/images/brands/huanqiuti.webp',
    logoAlt: '环球梯 HuanQiuTi 品牌徽标',
    officialUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: 'BGP + IEPL 架构标注 · 7 折月付起步 ¥15.4（原价 ¥22）',
    summary:
      '环球梯（HuanQiuTi）在公开资料中采用「BGP + IEPL」组合架构表述，面向电信、联通、移动三网混合接入场景；当前收录 7 折月付起步口径 ¥15.4/月（原价 ¥22），具体流量与长周期档位待核实。',
    editorialNotes: [
      '为什么值得关注 BGP 维度：很多跨网用户（例如移动宽带或不同省市电信）在晚高峰遭遇丢包，根源常在国内入口侧路由不佳。环球梯资料侧重标明「BGP + IEPL」组合，理论关注点在于优化三网接入入口。',
      '已核实信息 vs 缺失字段：已核实项为 HTTPS 官方注册入口可达（HTTP 200）、7 折起步价口径 ¥15.4/月（原价 ¥22）及 Shadowsocks/Trojan 双协议兼容；缺失项为各档位流量 GB 数、流量倍率、节点总数量与年付/不限时方案。',
      '理性的选购检验方法：即使页面标注 BGP 多线，也建议先月付并在家庭宽带与手机 5G 网络下分别对比同一晚高峰时段（20:00–23:00）的网页加载稳定性。',
    ],
    monthlyFrom: 15.4,
    monthlyPriceText: '¥15.4/月起（原价 ¥22，7折口径）',
    annualPriceText: '待核实',
    onetimePriceText: '待核实',
    trafficRange: '以官网实时档位为准（待核实）',
    multiplier: '待核实',
    lineType: 'BGP + IEPL（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国（待核实）'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-22',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '具体流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'BGP+IEPL 入门档（7折口径）', billingCycle: '月付', priceText: '¥15.4（原价 ¥22）', priceValue: 15.4, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '环球梯的 BGP+IEPL 是什么意思？', a: '通常指入口侧利用 BGP 多线优化国内三网接入，跨境段采用 IEPL 专线传输，具体节点分布以官网面板为准。' },
      { q: '没有公开流量额度前如何和其它机场比性价比？', a: '建议先登录后记下对应价格的实际 GB 数与流量倍率，再前往本站「高性价比机场榜」横向折算每 GB 单价。' },
    ],
  },
  {
    order: 10,
    slug: 'shandianshu',
    zhName: '闪电鼠',
    enName: 'ShanDianShu',
    isFeatured: false,
    logo: '/images/brands/shandianshu.webp',
    logoAlt: '闪电鼠 ShanDianShu 品牌徽标',
    officialUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: 'IEPL 双入口标注 · 7 折月付起步 ¥15.4（原价 ¥22）',
    summary:
      '闪电鼠（ShanDianShu）主打「IEPL 双入口」主线架构标注，重点在于为单入口故障或维护场景留出切换路径；参考起步月付为 7 折 ¥15.4/月（原价 ¥22），详细套餐流量与倍率待核实。',
    editorialNotes: [
      '“双入口”对普通用户的实际含义：当某一国内入口机房因网络维护或突发拥塞不可用时，具备双入口配置的订阅通常可以通过更新或切换节点改走备用入口。闪电鼠是本批档案中明确写出「双入口」字样的品牌之一。',
      '信息透明度说明：目前公开来源已确认其 HTTPS 入口可用（HTTP 200）、¥15.4 起步口径（原价 ¥22）及 Clash Verge Rev / Shadowrocket / v2rayN 兼容，但暂未提供各套餐流量 GB 数、倍率与季/年付明细，编辑部不做主观臆测。',
      '排查与使用建议：导入订阅后可在节点列表中留意是否真的下发了多组不同入口前缀的地区节点；遇到单组节点断流时，先切换到备用入口组再考虑提交工单。',
    ],
    monthlyFrom: 15.4,
    monthlyPriceText: '¥15.4/月起（原价 ¥22，7折口径）',
    annualPriceText: '待核实',
    onetimePriceText: '待核实',
    trafficRange: '以官网实时档位为准（待核实）',
    multiplier: '待核实',
    lineType: 'IEPL 双入口（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国（待核实）'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-22',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '具体流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IEPL 双入口主线档（7折口径）', billingCycle: '月付', priceText: '¥15.4（原价 ¥22）', priceValue: 15.4, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '闪电鼠目前有明确流量数吗？', a: '公开参考资料未列出具体 GB 数，已如实标注待核实，请点击官方入口查看实时套餐详情。' },
      { q: '双入口节点在客户端里怎么切换？', a: '通常在 Clash Verge Rev 或 Shadowrocket 的节点列表里会以不同序号或地区入口标识区分，某一条波动时直接点选另一条即可。' },
    ],
  },
  {
    order: 11,
    slug: 'liulianyun',
    zhName: '榴莲云',
    enName: 'LiuLianYun',
    isFeatured: false,
    logo: '/images/brands/liulianyun.webp',
    logoAlt: '榴莲云 LiuLianYun 品牌徽标',
    officialUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    urlNote: '保留原始 HTTP 入口（实测返回 308 Permanent Redirect）',
    shortTagline: 'IPLC / IEPL 组合标注 · 7 折月付起步 ¥16.8（原价 ¥24）',
    summary:
      '普通收录品牌。资料标注为 IPLC / IEPL 组合方案，7 折起步价为 ¥16.8/月（原价 ¥24），入口按要求保留原始 HTTP 地址。',
    editorialNotes: [
      '按项目合规要求，榴莲云入口链接保留原始 HTTP 协议（实测服务器返回 308 永久重定向），访问时浏览器会自动跳转至目标地址。',
      '具体流量档位、倍率及年付套餐目前标为待核实。',
    ],
    monthlyFrom: 16.8,
    monthlyPriceText: '¥16.8/月起（原价 ¥24，7折口径）',
    annualPriceText: '待核实',
    onetimePriceText: '待核实',
    trafficRange: '以官网实时档位为准（待核实）',
    multiplier: '待核实',
    lineType: 'IPLC / IEPL 组合（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国（待核实）'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '保留原始 HTTP 入口；流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IPLC/IEPL 组合档（7折口径）', billingCycle: '月付', priceText: '¥16.8（原价 ¥24）', priceValue: 16.8, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '榴莲云的入口为什么是 http:// 开头？', a: '本站按原始给定入口保留 HTTP 协议并在巡检中记录了 308 重定向状态，访问时可正常跳转。' },
    ],
  },
  {
    order: 12,
    slug: 'shenxing',
    zhName: '神行加速',
    enName: 'ShenXing',
    isFeatured: false,
    logo: '/images/brands/shenxing.webp',
    logoAlt: '神行加速 ShenXing 品牌徽标',
    officialUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    urlNote: 'HTTPS 官方注册入口（HTTP 200 已核验）',
    shortTagline: 'IEPL 智能选路标注 · 7 折月付起步 ¥16.1（原价 ¥23）',
    summary:
      '普通收录品牌。资料标注为 IEPL 智能选路方案，7 折起步价为 ¥16.1/月（原价 ¥23），具体流量与长周期价格待核实。',
    editorialNotes: [
      '公开资料显示神行加速主打 IEPL 智能选路与 Shadowsocks/Trojan 双协议支持，适配主流 Clash 与 Shadowrocket 客户端。',
      '详细流量 GB 数、倍率与年付价格保留待核实标记，下单前请以官网面板为准。',
    ],
    monthlyFrom: 16.1,
    monthlyPriceText: '¥16.1/月起（原价 ¥23，7折口径）',
    annualPriceText: '待核实',
    onetimePriceText: '待核实',
    trafficRange: '以官网实时档位为准（待核实）',
    multiplier: '待核实',
    lineType: 'IEPL 智能选路（资料标注）',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国（待核实）'],
    protocols: ['Shadowsocks', 'Trojan'],
    clients: ['Clash Verge Rev', 'Shadowrocket', 'v2rayN'],
    devices: '多平台兼容',
    updatedAt: '2026-12-12',
    sources: ['参考站公开档案交叉比对'],
    conflictNotice: '具体流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IEPL 智能选路档（7折口径）', billingCycle: '月付', priceText: '¥16.1（原价 ¥23）', priceValue: 16.1, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '神行加速如何查看最新套餐流量？', a: '请通过本页官方入口进入注册或登录界面，以官网实时展示的套餐档位为准。' },
    ],
  },
];

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
