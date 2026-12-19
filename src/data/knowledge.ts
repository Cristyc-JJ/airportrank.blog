export interface KnowledgeArticle {
  slug: string;
  category: '线路与节点' | '协议百科' | '客户端教程' | '选购与排障';
  title: string;
  summary: string;
  updatedAt: string;
  readTime: string;
  badgeColor: 'blue' | 'mint' | 'lavender' | 'peach';
  sections: { heading: string; paragraphs: string[] }[];
  relatedLinks: { label: string; href: string }[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'iplc-explained',
    category: '线路与节点',
    title: 'IPLC 是什么？专线架构特点与机场选购核对点',
    summary: '用通俗语言拆解 IPLC 跨境专线的传输特点、适用场景与选购时的理性核对点。',
    updatedAt: '2026-12-19',
    readTime: '6 分钟',
    badgeColor: 'lavender',
    sections: [
      {
        heading: '1. 核心结论与 IPLC 专线概念',
        paragraphs: [
          'Answer First：IPLC（International Private Leased Circuit，国际私用出租线路）指通过运营商点对点跨境专线转发流量，相比普通公网直连更能减少国际出口拥塞带来的波动，但实际体验仍取决于入口带宽冗余与用户本地网络。',
          '在机场资料介绍中，IPLC 常被用于标注“专线架构”。需要区分“全线 IPLC”与“部分主力节点 IPLC + 其余节点公网中转”，两者在成本和晚高峰表现上存在明显差异。',
        ],
      },
      {
        heading: '2. IPLC 与普通公网中转的 3 个关键区别',
        paragraphs: [
          '第一是路由稳定性：普通公网中转在晚高峰（20:00–23:00）容易受国际骨干网拥塞影响，而专线通常具备相对固定的点对点传输路径。第二是价格门槛：专线带宽采购成本更高，入门月付常见在 ¥18–¥25/月区间。第三是倍率规则：部分高成本专线节点会设置 1.5×–2× 倍率，选购时需优先核对是否为全系 1× 倍率。',
        ],
      },
      {
        heading: '3. 选购时如何搭配榜单与品牌档案核对',
        paragraphs: [
          '在机场榜 Rank 的 IPLC/IEPL 专线专题中，可以先筛选出明确标注专线的品牌（如边缘节点、极连云、榴莲云等），再进入品牌档案核对月付门槛、设备限制与是否存在“待核实”跨源价差，最后用首月月付在本地宽带实测确认。',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看 IPLC / IEPL 专线机场榜', href: '/rankings/dedicated/' },
      { label: '查看边缘节点品牌档案', href: '/brands/edgenova/' },
    ],
  },
  {
    slug: 'iepl-explained',
    category: '线路与节点',
    title: 'IEPL 是什么？与 IPLC、普通中转有哪些差异',
    summary: '梳理 IEPL 以太网专线在机场宣传中的常见含义，以及双入口、多线 IEPL 的阅读方法。',
    updatedAt: '2026-12-19',
    readTime: '6 分钟',
    badgeColor: 'lavender',
    sections: [
      {
        heading: '1. IEPL 在机场资料里的常见标注',
        paragraphs: [
          'Answer First：IEPL（International Ethernet Private Line，国际以太网专线）与 IPLC 同属跨境专线范畴，但在宣传口径上更常与“双入口”“BGP 多线接入”搭配出现，用于优化不同省市三网用户的入口连接。',
          '在机场榜 Rank 收录的 12 家品牌中，极连云、云界线、大佬云、环球梯、闪电鼠、神行加速均在公开资料中标注了 IEPL 或多线 IEPL 架构。',
        ],
      },
      {
        heading: '2. 双入口与 BGP + IEPL 的实际意义',
        paragraphs: [
          '“双入口”意味着当单一国内入口机房出现维护或线路波动时，客户端可切换到备用入口继续转发；“BGP + IEPL”则指入口侧通过 BGP 多线优化电信、联通、移动接入，减少跨网绕行。',
          '需要保持理性的是：任何架构名词都不能替代实测。购买前应先核对月付门槛、流量倍率与设备限制，并在常用宽带晚高峰时段亲自验证。',
        ],
      },
    ],
    relatedLinks: [
      { label: '浏览稳定机场推荐榜', href: '/rankings/stable/' },
      { label: '对比 12 家品牌资料', href: '/brands/' },
    ],
  },
  {
    slug: 'bgp-explained',
    category: '线路与节点',
    title: 'BGP 是什么？三网接入优化为什么重要',
    summary: '理解国内电信、联通、移动不同宽带访问同一入口时，BGP 多线带来的接入差异。',
    updatedAt: '2026-12-19',
    readTime: '5 分钟',
    badgeColor: 'blue',
    sections: [
      {
        heading: '1. 为什么同一家机场不同人体验不同',
        paragraphs: [
          'Answer First：BGP（边界网关协议）多线接入能让电信、联通、移动宽带各自匹配更近的路由入口，显著降低跨网延迟与丢包；这也是同一家机场在不同宽带下表现差异巨大的根本原因。',
          '很多用户会疑惑：同一家机场，朋友用移动很顺畅，自己用电信晚高峰却卡顿。这通常不是落地节点本身的问题，而是国内入口机房对某一运营商的路由优先级或带宽配额不同。',
        ],
      },
      {
        heading: '2. 普通用户如何核对入口兼容性',
        paragraphs: [
          '由于公开资料很难列出全部国内入口 IP 的实时负载，最可靠的方法是查看品牌是否提供多入口或 BGP 多线标注，并坚持首单月付（¥15–¥25），在工作日晚 20:00–23:00 分别测试家庭宽带与手机 5G 网络。',
        ],
      },
    ],
    relatedLinks: [
      { label: '阅读 2026–2027 机场选购指南', href: '/guides/2026-2027-airport-guide/' },
    ],
  },
  {
    slug: 'clash-guide',
    category: '客户端教程',
    title: 'Clash 是什么？Clash Verge Rev 与 Mihomo 新手入门',
    summary: '理清 Clash 生态现状，掌握订阅导入、规则模式与系统代理的正确开启步骤。',
    updatedAt: '2026-12-19',
    readTime: '6 分钟',
    badgeColor: 'mint',
    sections: [
      {
        heading: '1. 当前主流 Clash 内核与客户端选择',
        paragraphs: [
          'Answer First：原 Clash for Windows 停更后，桌面端（Windows / macOS / Linux）当前主流选择是基于 Mihomo（原 Clash.Meta）内核的 Clash Verge Rev，完整兼容主流机场下发的 YAML 订阅与 VLESS / Hysteria2 / Trojan 新协议。',
          '下载客户端时务必只从开源仓库官方 Release 获取，避免使用搜索引擎广告中的第三方打包版。',
        ],
      },
      {
        heading: '2. 导入订阅后的四步核对清单',
        paragraphs: [
          '第一步：在机场用户面板复制 Clash / Mihomo 通用订阅链接，在客户端「订阅」页点击导入；第二步：确认代理模式处于「规则（Rule）」而非「全局（Global）」，避免国内网站绕行海外浪费流量；第三步：开启「系统代理」开关（若需接管终端或游戏流量再按需开启 TUN 模式）；第四步：在节点列表中点击延迟测试，优先选择 1× 倍率且延迟稳定的地区节点。',
        ],
      },
      {
        heading: '3. 常见报错快速排查',
        paragraphs: [
          '如果导入订阅提示超时或无法解析，先关闭系统代理直连刷新，再检查机场面板是否启用了新订阅域名或账号流量是否已耗尽。',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看 Clash 机场推荐榜', href: '/rankings/clash/' },
      { label: '查看订阅失效排障', href: '/knowledge/subscription-failed/' },
    ],
  },
  {
    slug: 'shadowrocket-guide',
    category: '客户端教程',
    title: 'Shadowrocket（小火箭）怎么用？iOS 端配置要点',
    summary: '针对 iPhone / iPad 用户的 Shadowrocket 订阅导入、节点测速与分流规则基础说明。',
    updatedAt: '2026-12-19',
    readTime: '5 分钟',
    badgeColor: 'mint',
    sections: [
      {
        heading: '1. 订阅导入与自动更新设置',
        paragraphs: [
          'Answer First：在 iPhone / iPad 上使用 Shadowrocket（小火箭）时，只需在官网面板复制通用订阅地址，在 App 右上角选择「类型：Subscribe」粘贴保存即可；建议开启「打开时更新」以便节点维护后自动同步。',
          '注意核对 Apple ID 区域与 App 版本是否为正版更新，旧版本可能无法识别 Hysteria2 或部分 VLESS 参数。',
        ],
      },
      {
        heading: '2. 全局路由与连通性测试要点',
        paragraphs: [
          '日常使用建议将「全局路由」设为「配置（Config）」，让国内直连与海外代理自动分流；测速时建议选择「连通性测试」而非单纯 Ping，避免部分节点禁 Ping 导致误判离线。',
          '如果切换 Wi-Fi 与 5G 后短暂断流，可先关闭再开启主开关或切换同地区备用序号节点。',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看月付机场推荐榜', href: '/rankings/monthly/' },
    ],
  },
  {
    slug: 'how-to-choose-nodes',
    category: '选购与排障',
    title: '机场节点怎么选？香港、日本、新加坡、美国地区分工',
    summary: '根据日常检索、流媒体解锁与 AI 工具需求，合理挑选延迟与归属地更匹配的节点。',
    updatedAt: '2026-12-19',
    readTime: '5 分钟',
    badgeColor: 'peach',
    sections: [
      {
        heading: '1. 按实际用途选地区，而非盲目追最低延迟',
        paragraphs: [
          'Answer First：选节点应先看目标服务对 IP 归属地的要求，再看延迟——日常网页检索优先香港/台湾，AI 与亚洲流媒体多用日本/新加坡，美区特定服务再选美国节点。',
          '香港与台湾节点物理距离最近，首屏打开速度通常较快，但部分 AI 服务对香港 IP 有限制；日本与新加坡节点延迟适中，是兼顾流畅度与服务兼容性的常见折中选择；美国节点延迟较高（通常 150ms 以上），但往往带宽更充裕且适合美区专属服务。',
        ],
      },
      {
        heading: '2. 避开高倍率与拥挤默认节点',
        paragraphs: [
          '列表中排在第一位的「01 号节点」往往默认连接人数最多，晚高峰容易拥挤；建议手动挑选同地区中后段序号或明确标注 1× 倍率的节点，并留意是否标注特殊倍率。',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看套餐价格对比', href: '/plans/' },
    ],
  },
  {
    slug: 'peak-hour-lag',
    category: '选购与排障',
    title: '晚高峰卡顿怎么办？5 个快速排查步骤',
    summary: '晚上 20:00–23:00 变慢时，按本地网络、倍率节点、协议与入口顺序逐项定位。',
    updatedAt: '2026-12-19',
    readTime: '5 分钟',
    badgeColor: 'peach',
    sections: [
      {
        heading: '1. 五步定位晚高峰卡顿根因',
        paragraphs: [
          'Answer First：晚上 20:00–23:00 出现卡顿时，先用手机 4G/5G 热点对照家中宽带，快速判断是「本地宽带国际出口拥塞」还是「节点本身负载过高」。',
          '完整排查顺序：1）切换热点对比宽带；2）先刷新一次订阅，排除旧入口 IP 已下线；3）避开 01/02 号热门节点，换用同地区序号靠后节点或日本/新加坡备用节点；4）检查是否开启了全局模式导致国内带宽也被占满；5）核对账户剩余流量是否触发限速。',
        ],
      },
      {
        heading: '2. 长期防卡顿的配置习惯',
        paragraphs: [
          '建议不要把全部预算压在单一年的年付套餐上，可保留主力月付机场 + 一个一次性不限时流量包作为应急备用，在极端晚高峰或单家维护时随时切换。',
        ],
      },
    ],
    relatedLinks: [
      { label: '查看 FAQ 常见问题', href: '/faq/' },
    ],
  },
  {
    slug: 'subscription-failed',
    category: '选购与排障',
    title: '订阅失效或无法更新怎么办？常见原因与处理方法',
    summary: '遇到 Clash 或小火箭拉取订阅报错时，从系统代理冲突、到期状态与最新面板域名排查。',
    updatedAt: '2026-12-19',
    readTime: '5 分钟',
    badgeColor: 'blue',
    sections: [
      {
        heading: '1. 拉取订阅失败的四项高频原因',
        paragraphs: [
          'Answer First：Clash 或 Shadowrocket 提示「订阅更新失败」时，90% 以上源于「开着旧代理更新订阅」「套餐已到期或流量耗尽」「机场更换了订阅面板域名」或「客户端版本过旧」。',
          '最容易被忽略的是第一条：当原有节点已经失效但客户端仍开着系统代理时，更新订阅的请求本身会被送进失效通道导致超时。',
        ],
      },
      {
        heading: '2. 标准处理步骤',
        paragraphs: [
          '第一步：先关闭客户端的「系统代理 / TUN / VPN 开关」，在纯直连状态下重试更新订阅；第二步：登录机场官网核对套餐有效期与剩余流量；第三步：在官网面板重新复制最新订阅链接（若面板域名更换，需按新链接重新导入）；第四步：若仍报错，记录报错截图与时间，参考工单模板联系官方客服。',
        ],
      },
    ],
    relatedLinks: [
      { label: '返回知识库首页', href: '/knowledge/' },
    ],
  },
];

export function getKnowledgeBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}
