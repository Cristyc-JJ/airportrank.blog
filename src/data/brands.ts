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
  pros: string[];
  cons: string[];
  suitableFor: string;
  supportChannel: string;
  refundPolicy: string;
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
    urlNote: 'HTTPS 官方注册入口（3 组线路随机跳转，2026-12-29 实测全部 HTTP 200）',
    shortTagline: '全线 IPLC 专线 · 1× 倍率 · 不限同时在线设备',
    summary:
      '机场榜 Rank 全站唯一主推品牌。公开资料显示其主打全线 IPLC 专线架构、全系 1× 流量倍率与不限同时在线设备数，完整覆盖月付、季付、半年付、年付及永久不限时流量包，各主力档位价格均已核实。',
    editorialNotes: [
      '作为本站唯一重点推荐品牌，边缘节点在档案完整度与计费周期覆盖度上表现突出：标准月付档为 ¥22/月（120GB，1× 倍率），使用优惠码 xk808 折后约 ¥17.6/月；同时提供 ¥15/月（50GB）限时体验月付小包降低首次试错门槛。',
      '全系套餐价格已核实确认：包含限时体验月付小包 ¥15/月（50GB）、标准月付 ¥22/月（120GB）、进阶/高级月付 ¥35–¥100/月（200GB–499GB）、限时年付 ¥89/年（45GB/月）以及永久不限时流量包（¥100/100GB、¥168/200GB）。',
      '协议与客户端方面兼容 Shadowsocks、Trojan、V2Ray 通用订阅，适配 Clash Verge Rev、Mihomo、Shadowrocket、v2rayN 与 sing-box，适合电脑、手机与平板多终端同时在线使用。',
    ],
    pros: [
      '全线 IPLC 专线架构与全系 1× 流量倍率，免去高倍率节点隐性扣费顾虑',
      '不限同时在线设备数，对手机、电脑、平板多终端日常挂机用户友好',
      '月付、年付（¥89/年）与永久不限时流量包（¥100/100GB、¥168/200GB）全部核实，可按需组合主力或备用',
      '提供 3 组官方注册镜像入口，降低单域名临时访问受阻概率',
    ],
    cons: [
      '标准主力档 ¥22/120GB 相比纯低价中转机场门槛略高，若仅需极低预算可先从 ¥15/50GB 体验小包起步',
      '公开协议列表暂未标注 Hysteria2，偏好纯新协议折腾的用户需提前确认',
      '商业重点推荐不代表替代本地实测，不同省市运营商晚高峰体验仍建议首单月付验证',
    ],
    suitableFor: '注重全线 IPLC 专线、1× 透明倍率与多设备并发的日常办公/开发者/AI 工具用户，以及需要永久不限时流量包作第二通道的备用用户。',
    supportChannel: '官网用户面板工单系统（具体客服响应时段以官方面板公告为准）',
    refundPolicy: '以官网实时服务条款与工单说明为准（建议首次购买先选 ¥15 或 ¥22 月付试错，降低决策风险）',
    monthlyFrom: 22,
    monthlyPriceText: '¥22/月起（体验小包 ¥15/月；优惠码 xk808 折后约 ¥17.6）',
    annualPriceText: '¥89/年（45GB/月，已核实）',
    onetimePriceText: '¥100/100GB、¥168/200GB（已核实）',
    trafficRange: '45GB–1000GB/月（另含永久不限时流量包）',
    multiplier: '1×',
    lineType: '全线 IPLC 专线',
    isDedicatedLine: true,
    regions: ['香港', '台湾', '日本', '新加坡', '美国', '韩国', '马来西亚'],
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray'],
    clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN', 'sing-box'],
    devices: '不限同时在线设备数',
    updatedAt: '2026-12-29',
    sources: ['官方套餐核验', '公开品牌档案快照', '2026-12-29 入口可达性巡检'],
    hasUnverifiedFields: false,
    plans: [
      { name: '限时体验月付小包', billingCycle: '月付', priceText: '¥15', priceValue: 15, traffic: '50 GB/月', trafficGb: 50, multiplier: '1×', status: '已核实', note: '低门槛入门体验档' },
      { name: '极界·标准套餐', billingCycle: '月付', priceText: '¥22', priceValue: 22, traffic: '120 GB/月', trafficGb: 120, multiplier: '1×', status: '已核实', note: '主力月付档，优惠码 xk808 折后约 ¥17.6' },
      { name: '极界·专享/进阶/高级', billingCycle: '月付', priceText: '¥35–¥100', priceValue: 35, traffic: '200GB–499GB/月', trafficGb: 200, multiplier: '1×', status: '已核实', note: '适合中高流量与流媒体场景' },
      { name: '限时年付套餐', billingCycle: '年付', priceText: '¥89/年', priceValue: 89, traffic: '45GB/月', trafficGb: 45, multiplier: '1×', status: '已核实', note: '已核实真实年付价格，适合轻度长期使用' },
      { name: '永久不限时流量包', billingCycle: '一次性', priceText: '¥100/100GB、¥168/200GB', priceValue: 100, traffic: '100GB / 200GB', trafficGb: 100, multiplier: '1×', status: '已核实', note: '不按月清零，适合第二通道应急备用' },
    ],
    faqs: [
      { q: '边缘节点为什么是机场榜 Rank 的唯一主推？', a: '本站商业展示规则明确仅设边缘节点为唯一主推品牌，不设第二、第三商业主推。同时其全线 IPLC 专线、1× 倍率与多周期套餐档案完整且价格均已核实，但商业主推不等于客观性能排名，仍建议新用户先月付体验。' },
      { q: '边缘节点支持哪些 Clash 和移动端客户端？', a: '支持标准通用订阅，桌面端推荐使用开源 Clash Verge Rev（Mihomo 内核）或 v2rayN，iOS 端推荐使用正版 Shadowrocket，Android 端可使用 Clash Meta for Android 或 sing-box。' },
      { q: '优惠码 xk808 适用于所有套餐吗？', a: '公开记录显示标准月付 ¥22/120GB 使用优惠码 xk808 折后约 ¥17.6，限时特价包或年付包是否叠加优惠码请以官网结算页实时校验为准。' },
      { q: '边缘节点的永久不限时流量包会按月清零吗？', a: '永久不限时流量包（¥100/100GB、¥168/200GB）不按自然月重置，适合已有主力机场但需要应急备份或低频查询的用户；购买前可在面板确认长期未登录保留规则。' },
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: 'IEPL 专线标注 · 100GB–1TB 阶梯月付 + 600GB 不限时包',
    summary:
      '普通收录品牌。资料显示极连云提供 ¥18/月（100GB）起的四档月付套餐，并配备 ¥96/年限时体验年付以及 ¥399/600GB 不限时流量包，明确标注 IEPL 专线与 1× 倍率。',
    editorialNotes: [
      '极连云的月付阶梯从 100GB（¥18）延伸至 1.0TB（¥122），并明确标注 1× 流量倍率，对有明确大流量跨度需求的用户很直观。',
      '季付与半年付具体折扣金额在部分来源中标注“以官网为准”，下单前建议直接在用户面板核对实时结算价。',
    ],
    pros: [
      '月付流量阶梯完整（100GB / 200GB / 500GB / 1TB），起步 ¥18/100GB 单位成本透明',
      '明确标注 IEPL 专线与 1× 倍率，同时提供 ¥96/年体验年付和 ¥399/600GB 大容量不限时包',
    ],
    cons: [
      '同时在线设备数上限与季付/半年付折扣在公开资料中未完全列明，需在官网面板确认',
      '不限时流量包起步门槛为 ¥399/600GB，单次投入高于小容量备用包',
    ],
    suitableFor: '月流量在 100GB–500GB 之间、看重清晰阶梯报价与 IEPL 专线标注的中重度用户。',
    supportChannel: '官网用户面板工单系统（其他渠道以官网公告为准，待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实；建议首单选 ¥18 月付验证）',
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
    devices: '多设备同时在线（具体上限以官网为准）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    hasUnverifiedFields: true,
    plans: [
      { name: '极连云·基础套餐', billingCycle: '月付', priceText: '¥18', priceValue: 18, traffic: '100 GB/月', trafficGb: 100, multiplier: '1×', status: '已核实' },
      { name: '极连云·进阶套餐', billingCycle: '月付', priceText: '¥32', priceValue: 32, traffic: '200 GB/月', trafficGb: 200, multiplier: '1×', status: '已核实' },
      { name: '极连云·旗舰套餐', billingCycle: '月付', priceText: '¥61', priceValue: 61, traffic: '500 GB/月', trafficGb: 500, multiplier: '1×', status: '已核实' },
      { name: '限时年付套餐体验', billingCycle: '年付', priceText: '¥96/年', priceValue: 96, traffic: '60 GB/月', trafficGb: 60, multiplier: '1×', status: '已核实' },
      { name: '极连云·不限时套餐', billingCycle: '一次性', priceText: '¥399', priceValue: 399, traffic: '600 GB 不限时', trafficGb: 600, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '极连云有没有不限时流量包？', a: '公开资料收录了一档 ¥399 / 600GB 的不限时套餐，具体是否支持叠加及长期保留规则请以官网实时说明为准。' },
      { q: '极连云的 ¥96 限时年付适合什么人？', a: '该档位为 60GB/月重置，适合已经通过月付测试确认本地网络流畅、且日常用量较轻的用户。' },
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: 'VLESS / Hysteria2 协议支持 · ¥18/110GB 起步',
    summary:
      '普通收录品牌。光年梯公开资料覆盖 ¥18/月（110GB）至 ¥130/月（900GB）四档月付、¥89 限时年付，并明确支持 VLESS 与 Hysteria2 等新协议。',
    editorialNotes: [
      '相比常见仅标注 SS/Trojan 的品牌，光年梯在参考资料中明确列出了 VLESS 与 Hysteria2 支持，适合使用支持新协议客户端（如 Clash Verge Rev、sing-box、新版 Shadowrocket）的用户。',
      '资料中另包含 ¥680/月的独享私人专线档位，普通个人用户通常从 ¥18 入门版月付开始验证即可；一次性流量包信息目前标为待核实。',
    ],
    pros: [
      '明确支持 VLESS、Trojan 与 Hysteria2 新协议，客户端技术栈较新',
      '入门月付 ¥18/110GB，同时提供 ¥89/年（50GB/月）低门槛限时年付',
    ],
    cons: [
      '部分节点倍率及一次性流量包信息标注“以面板/官网为准”，下单前需在面板核对',
      '使用 Hysteria2 需确保本地客户端已升级到较新内核版本（旧版客户端无法识别）',
    ],
    suitableFor: '熟悉 Clash Verge Rev / sing-box、希望体验 VLESS 或 Hysteria2 新协议的中轻度至重度流量用户。',
    supportChannel: '官网用户面板工单系统（其他渠道以官网公告为准，待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实；建议首单选 ¥18 入门月付验证）',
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
    devices: '多平台兼容（具体上限以官网为准）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    hasUnverifiedFields: true,
    plans: [
      { name: '光年梯 入门版', billingCycle: '月付', priceText: '¥18', priceValue: 18, traffic: '110 GB/月', trafficGb: 110, multiplier: '1×', status: '已核实' },
      { name: '光年梯 晋级版', billingCycle: '月付', priceText: '¥34', priceValue: 34, traffic: '220 GB/月', trafficGb: 220, multiplier: '1×', status: '已核实' },
      { name: '光年梯 专业版', billingCycle: '月付', priceText: '¥68', priceValue: 68, traffic: '450 GB/月', trafficGb: 450, multiplier: '1×', status: '已核实' },
      { name: '年付限时套餐', billingCycle: '年付', priceText: '¥89/年', priceValue: 89, traffic: '50 GB/月', trafficGb: 50, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '光年梯支持 Hysteria2 吗？', a: '参考资料标注其支持 VLESS、Trojan 与 Hysteria2，使用前请确认本地 Clash Verge Rev、Shadowrocket 或 sing-box 已升级至支持相应协议的新版本。' },
      { q: '光年梯的入门版 ¥18 有多少流量？', a: '公开资料核实为 110GB/月，进阶档为 ¥34/220GB 与 ¥68/450GB。' },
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: '月/季/半年/年全周期完整 · 150GB–1200GB 大流量档',
    summary:
      '普通收录品牌。速界的月付、季付、半年付、年付价格体系在参考资料中较为完整，常规起步档为 ¥25/月（150GB），另有活动起步 ¥15 口径待核实。',
    editorialNotes: [
      '速界套餐流量起步较高（150GB/月），最高延展到 1200GB/月（跃迁版），且季付（¥71）、半年付（¥135）、年付（¥255）金额清晰。',
      '部分来源提到存在 ¥15 活动起步价，但未给出固定对应流量档位，本站已如实标注待核实。',
    ],
    pros: [
      '常规档位月/季/半年/年价格完整公开，大流量上限延展至 1200GB/月',
      '起步即 150GB/月，折合每 GB 成本在 1× 倍率下较有竞争力',
    ],
    cons: [
      '常规起步月付 ¥25 略高于轻度小包品牌，对每月仅用 30–50GB 的用户容易造成流量闲置',
      '外部口径提到的 ¥15 活动档未标明对应流量，且线路未明确标注全线 IPLC/IEPL 专线',
    ],
    suitableFor: '每月稳定消耗 150GB 以上、看重季付/年付明码标价的中重度影音与办公用户。',
    supportChannel: '官网用户面板工单系统（其他渠道以官网公告为准，待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实；建议首单选 ¥25 月付验证）',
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
    devices: '多平台兼容（具体上限以官网为准）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    conflictNotice: '活动起步 ¥15 口径与常规 ¥25/150GB 档存在差异，待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: '极速版', billingCycle: '月付', priceText: '¥25', priceValue: 25, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '极速版（季付）', billingCycle: '季付', priceText: '¥71', priceValue: 71, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '极速版（年付）', billingCycle: '年付', priceText: '¥255', priceValue: 255, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '超速版', billingCycle: '月付', priceText: '¥50', priceValue: 50, traffic: '300 GB/月', trafficGb: 300, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '速界适合小流量轻度用户吗？', a: '其常规起步档就是 150GB/月（¥25），更偏向中度及以上流量需求用户；若仅需 50–60GB，可对比快狸、可信云或边缘节点体验小包。' },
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: '¥15/50GB 低门槛月付入门 · 4 档月付结构清晰',
    summary:
      '普通收录品牌。快狸以低门槛月付为特点，提供 ¥15（50GB）、¥22（100GB）、¥35（250GB）与 ¥95（500GB）四档月付方案。',
    editorialNotes: [
      '在已核实起步月付价的品牌中，快狸与可信云并列 ¥15 低入门门槛，适合预算敏感型用户先按月试用。',
      '季付、半年付、年付价格在公开资料中未统一列明，标注“以官网为准”。',
    ],
    pros: [
      '月付起步门槛低至 ¥15/50GB，四档月付（50GB/100GB/250GB/500GB）结构一目了然',
      '适合低预算新手先花 ¥15 完成首月本地网络验证',
    ],
    cons: [
      '年付与一次性流量包价格未在公开资料中披露，标为待核实',
      '线路标注为中转/优化线路，晚高峰抗拥堵能力需结合本地宽带实测确认',
    ],
    suitableFor: '每月预算 ¥15–¥22、主要用来网页检索、文档阅读与文字 AI 对话的轻度用户。',
    supportChannel: '官网用户面板工单系统（其他渠道以官网公告为准，待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实；建议首单选 ¥15 小包试用）',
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
    devices: '多平台兼容（具体上限以官网为准）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: '¥15/60GB 月付 · ¥96/年小流量包 · VLESS / Trojan',
    summary:
      '普通收录品牌。可信云提供 ¥15/月（60GB）与 ¥96/年（60GB/月）两档小流量入门方案，同时向上覆盖 150GB–600GB 月付档，协议支持 VLESS 与 Trojan。',
    editorialNotes: [
      '可信云的小流量包兼顾月付（¥15）与年付（¥96），对轻量备用或固定办公查资料用户较友好；协议支持 VLESS 与 Trojan。',
      '高阶档位（150GB/300GB/600GB）的年付价格未在公开资料中完全展开，标注以官网为准。',
    ],
    pros: [
      '兼顾 ¥15/60GB 月付试错与 ¥96/年（60GB/月）轻度年付，折算门槛清晰',
      '支持 VLESS 与 Trojan 协议，适配 Clash Verge Rev、Shadowrocket 与 sing-box',
    ],
    cons: [
      '高阶大流量档位年付及一次性包信息待核实',
      '标注为中转/多线架构，未标注全线 IPLC/IEPL 专线',
    ],
    suitableFor: '每月 60GB 以内的轻度查询用户，以及偏好 VLESS/Trojan 协议且预算控制在百元内年付的读者。',
    supportChannel: '官网用户面板工单系统（其他渠道以官网公告为准，待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实；建议先月付 ¥15 实测后再决定是否转 ¥96 年付）',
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
    devices: '多平台兼容（具体上限以官网为准）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    hasUnverifiedFields: true,
    plans: [
      { name: '月付小流量包', billingCycle: '月付', priceText: '¥15', priceValue: 15, traffic: '60 GB/月', trafficGb: 60, multiplier: '1×', status: '已核实' },
      { name: '小流量包（年付）', billingCycle: '年付', priceText: '¥96/年', priceValue: 96, traffic: '60 GB/月', trafficGb: 60, multiplier: '1×', status: '已核实' },
      { name: '基础版', billingCycle: '月付', priceText: '¥25', priceValue: 25, traffic: '150 GB/月', trafficGb: 150, multiplier: '1×', status: '已核实' },
      { name: '标准版', billingCycle: '月付', priceText: '¥50', priceValue: 50, traffic: '300 GB/月', trafficGb: 300, multiplier: '1×', status: '已核实' },
    ],
    faqs: [
      { q: '可信云的 ¥96 年付包每月有多少流量？', a: '公开资料标注为 60GB/月重置，折合每月 ¥8，适合轻度日常访问；建议先买一个月 ¥15 小包实测晚高峰再考虑年付。' },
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
    urlNote: 'HTTPS 官方入口（已修正原始协议前缀，2026-12-29 实测 HTTP 200）',
    shortTagline: 'IEPL 专线标注 · 7 折月付起步 ¥15.4（原价 ¥22）',
    summary:
      '云界线（YunJieXian）为机场榜 Rank 普通收录品牌，公开资料将其归类为 IEPL 专线方案，当前已确认的月付参考口径为 7 折起步 ¥15.4/月（原价 ¥22），具体流量 GB 数、倍率与年付档位仍待官方核实。',
    editorialNotes: [
      '入口可用性核验记录：原始档案提供的网址存在协议前缀笔误（https\\:/），编辑部已修正为标准 HTTPS 地址，并在 2026-12-29 巡检中确认返回 HTTP 200。',
      '已核实与待核实边界：当前可确认项为「IEPL 专线标注」「7 折月付 ¥15.4（原价 ¥22）」「兼容 Shadowsocks / Trojan 通用订阅」；尚未核实项包括各档位月流量额度、是否存在高倍率节点、设备并发上限以及季/年付价格。',
    ],
    pros: [
      '标注 IEPL 专线方案且 7 折起步月付门槛 ¥15.4（原价 ¥22），首单试错成本较低',
      '支持 Shadowsocks 与 Trojan 通用订阅，兼容主流 Clash Verge Rev 与 Shadowrocket',
    ],
    cons: [
      '公开参考源缺失具体月流量 GB 数、流量倍率、设备并发数与年付价格（均标待核实）',
      '7 折起步口径是否仅限首月新用户，需在官网结账页二次确认',
    ],
    suitableFor: '正在对比 15 元档位 IEPL 专线入门方案、愿意先注册登录官网核对真实流量后再月付试水的用户。',
    supportChannel: '官网用户面板工单系统（待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实）',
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
    devices: '多平台兼容（具体上限待核实）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    conflictNotice: '具体月流量额度、流量倍率与年付档位公开资料缺失，已标待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IEPL 基础方案（7折口径）', billingCycle: '月付', priceText: '¥15.4（原价 ¥22）', priceValue: 15.4, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '为什么云界线的流量额度标为待核实？', a: '本站严格遵守不虚构未核实数据的原则，公开来源仅记录了 IEPL 基础方案的 7 折起步价，未给出明确 GB 数，因此如实标为待核实。' },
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: '多线 IEPL 标注 · 7 折月付起步 ¥16.1（原价 ¥23）',
    summary:
      '大佬云（DaLaoYun）为机场榜 Rank 普通收录品牌，公开资料标注其主打「多线 IEPL」方案，月付原价口径 ¥23/月、7 折起步价 ¥16.1/月，具体流量与长周期规则以官网实时页为准。',
    editorialNotes: [
      '架构特点解读：与单一“IEPL 专线”表述不同，大佬云公开资料强调「多线 IEPL」定位，通常用于覆盖不同网络环境下的跨境转发需求，但实际冗余程度与晚高峰表现仍须在本地宽带中亲自验证。',
      '价格与待核实清单：目前仅收录 7 折起步档 ¥16.1/月（原价 ¥23）；其月流量 GB 数、1×/高倍率规则、同时在线设备数及年付/一次性流量包均尚缺公开跨源证据，保持待核实状态。',
    ],
    pros: [
      '公开标注「多线 IEPL」架构，兼容 Shadowsocks 与 Trojan 通用订阅',
      '官方注册入口巡检稳定返回 HTTP 200，首单 7 折口径 ¥16.1 便于月付试水',
    ],
    cons: [
      '具体月流量额度、扣费倍率与年付价格缺失公开资料，下单前必须登录官网核对',
      '原价 ¥23 略高于同批 ¥22 原价档品牌，需重点核对续费原价与实际 GB 数',
    ],
    suitableFor: '关注多线 IEPL 备选、计划先登录官网查清流量与续费规则后再首单月付体验的用户。',
    supportChannel: '官网用户面板工单系统（待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实）',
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
    devices: '多平台兼容（具体上限待核实）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: 'BGP + IEPL 架构标注 · 7 折月付起步 ¥15.4（原价 ¥22）',
    summary:
      '环球梯（HuanQiuTi）在公开资料中采用「BGP + IEPL」组合架构表述，面向电信、联通、移动三网混合接入场景；当前收录 7 折月付起步口径 ¥15.4/月（原价 ¥22），具体流量与长周期档位待核实。',
    editorialNotes: [
      '为什么值得关注 BGP 维度：很多跨网用户（例如移动宽带或不同省市电信）在晚高峰遭遇丢包，根源常在国内入口侧路由不佳。环球梯资料侧重标明「BGP + IEPL」组合，理论关注点在于优化三网接入入口。',
      '已核实信息 vs 缺失字段：已核实项为 HTTPS 官方注册入口可达（HTTP 200）、7 折起步价口径 ¥15.4/月（原价 ¥22）及 Shadowsocks/Trojan 双协议兼容；缺失项为各档位流量 GB 数、流量倍率与年付/不限时方案。',
    ],
    pros: [
      '明确标注「BGP + IEPL」组合架构，对跨运营商宽带与移动 5G 切换场景有一定参考意义',
      '7 折月付起步口径 ¥15.4（原价 ¥22），试错门槛不高',
    ],
    cons: [
      '各套餐月流量 GB 数、倍率与年付价格暂未在公开资料中核实',
      '实际三网接入表现仍须在本地宽带与手机热点晚高峰对比验证',
    ],
    suitableFor: '家中宽带与手机卡分属不同运营商、想重点验证 BGP 多线入口 + IEPL 架构的月付试错用户。',
    supportChannel: '官网用户面板工单系统（待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实）',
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
    devices: '多平台兼容（具体上限待核实）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: 'IEPL 双入口标注 · 7 折月付起步 ¥15.4（原价 ¥22）',
    summary:
      '闪电鼠（ShanDianShu）主打「IEPL 双入口」主线架构标注，重点在于为单入口故障或维护场景留出切换路径；参考起步月付为 7 折 ¥15.4/月（原价 ¥22），详细套餐流量与倍率待核实。',
    editorialNotes: [
      '“双入口”对普通用户的实际含义：当某一国内入口机房因网络维护或突发拥塞不可用时，具备双入口配置的订阅通常可以通过更新或切换节点改走备用入口。',
      '信息透明度说明：目前公开来源已确认其 HTTPS 入口可用（HTTP 200）、¥15.4 起步口径（原价 ¥22）及 Clash Verge Rev / Shadowrocket / v2rayN 兼容，但暂未提供各套餐流量 GB 数、倍率与季/年付明细，编辑部不做主观臆测。',
    ],
    pros: [
      '公开标注「IEPL 双入口」冗余思路，在单入口波动时便于手动切组',
      '7 折月付入门口径 ¥15.4（原价 ¥22），适配主流通用订阅客户端',
    ],
    cons: [
      '具体月流量 GB 数、流量倍率与年付价格缺失公开资料，标为待核实',
      '导入订阅后需亲自核对节点列表是否实际下发了多组不同入口地区',
    ],
    suitableFor: '在意入口冗余备份、习惯手动切换节点组且愿意先月付验证的进阶用户。',
    supportChannel: '官网用户面板工单系统（待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实）',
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
    devices: '多平台兼容（具体上限待核实）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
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
    urlNote: '保留原始 HTTP 入口（2026-12-29 实测返回 308 永久重定向）',
    shortTagline: 'IPLC / IEPL 组合标注 · 7 折月付起步 ¥16.8（原价 ¥24）',
    summary:
      '普通收录品牌。资料标注为 IPLC / IEPL 组合方案，7 折起步价为 ¥16.8/月（原价 ¥24），入口按要求保留原始 HTTP 地址。',
    editorialNotes: [
      '按项目合规要求，榴莲云入口链接保留原始 HTTP 协议（2026-12-29 巡检实测服务器返回 308 永久重定向），访问时浏览器会自动跳转至目标地址。',
      '具体流量档位、倍率及年付套餐目前标为待核实，建议登录官方注册页核对实时说明后再决定。',
    ],
    pros: [
      '公开资料标注为 IPLC / IEPL 双专线组合方案，兼容主流 Shadowsocks / Trojan 客户端',
      '入口跳转链路经巡检确认有效（308 重定向）',
    ],
    cons: [
      '原价 ¥24/月（7 折 ¥16.8）在同批未披露流量品牌中起步价略高',
      '具体月流量 GB 数、扣费倍率与长周期套餐均暂缺公开资料，标为待核实',
    ],
    suitableFor: '对比 IPLC/IEPL 混合专线方案、愿意在官方面板核对详细流量与倍率后再下单的用户。',
    supportChannel: '官网用户面板工单系统（待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实）',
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
    devices: '多平台兼容（具体上限待核实）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    conflictNotice: '保留原始 HTTP 入口；流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IPLC/IEPL 组合档（7折口径）', billingCycle: '月付', priceText: '¥16.8（原价 ¥24）', priceValue: 16.8, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '榴莲云的入口为什么是 http:// 开头？', a: '本站按原始给定入口保留 HTTP 协议并在巡检中确认返回 308 永久重定向状态，浏览器访问时会自动跳转。' },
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
    urlNote: 'HTTPS 官方注册入口（2026-12-29 实测 HTTP 200）',
    shortTagline: 'IEPL 智能选路标注 · 7 折月付起步 ¥16.1（原价 ¥23）',
    summary:
      '普通收录品牌。资料标注为 IEPL 智能选路方案，7 折起步价为 ¥16.1/月（原价 ¥23），具体流量与长周期价格待核实。',
    editorialNotes: [
      '公开资料显示神行加速主打 IEPL 智能选路与 Shadowsocks/Trojan 双协议支持，适配主流 Clash Verge Rev 与 Shadowrocket 客户端。',
      '详细流量 GB 数、倍率与年付价格保留待核实标记，下单前请以官网面板为准。',
    ],
    pros: [
      '标注 IEPL 智能选路架构，兼容主流桌面与移动端订阅客户端',
      'HTTPS 官方注册入口巡检返回 HTTP 200，7 折起步 ¥16.1 便于首月体验',
    ],
    cons: [
      '月流量额度、倍率规则与年付档位暂缺公开资料，需登录官网面板逐项核对',
      '需在结账页确认 7 折优惠是否仅限首月新购',
    ],
    suitableFor: '关注 IEPL 智能选路方案、计划对比多家专线入门档的月付试错用户。',
    supportChannel: '官网用户面板工单系统（待核实）',
    refundPolicy: '以官网实时服务条款为准（待核实）',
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
    devices: '多平台兼容（具体上限待核实）',
    updatedAt: '2026-12-29',
    sources: ['参考站公开档案交叉比对', '2026-12-29 入口可达性巡检'],
    conflictNotice: '具体流量额度、倍率与年付信息待核实。',
    hasUnverifiedFields: true,
    plans: [
      { name: 'IEPL 智能选路档（7折口径）', billingCycle: '月付', priceText: '¥16.1（原价 ¥23）', priceValue: 16.1, traffic: '待核实', trafficGb: null, multiplier: '待核实', status: '待核实' },
    ],
    faqs: [
      { q: '神行加速如何查看最新套餐流量？', a: '请通过本页官方入口进入注册或登录界面，以官网实时展示的套餐档位与倍率说明为准。' },
    ],
  },
];

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.slug === slug);
}
