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
    title: 'IPLC 是什么？为什么机场推荐里常提全线 IPLC',
    summary: '用通俗语言拆解 IPLC 跨境专线的传输特点、适用场景与选购时的理性核对点。',
    updatedAt: '2026-12-12',
    readTime: '4 分钟',
    badgeColor: 'lavender',
    sections: [
      {
        heading: '1. 什么是 IPLC 专线概念',
        paragraphs: [
          '在机场资料介绍中，IPLC（International Private Leased Circuit）常被用来描述经过专用跨境通道转发的线路架构。相比普通公网直连，这类线路通常在本地入口到落地节点之间减少公网跳数波动。',
          '需要注意：商家页面标注“IPLC”属于架构声明，实际使用稳定性依然取决于入口带宽冗余、同时在线负载以及用户本地运营商网络。',
        ],
      },
      {
        heading: '2. 选购时如何搭配榜单看',
        paragraphs: [
          '在机场榜 Rank 的 IPLC/IEPL 专线榜中，你可以先筛选出明确标注专线的品牌（如边缘节点、极连云、榴莲云等），再结合月付门槛与 1× 倍率说明做首月试错。',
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
    updatedAt: '2026-12-12',
    readTime: '4 分钟',
    badgeColor: 'lavender',
    sections: [
      {
        heading: '1. IEPL 在机场资料里的常见标注',
        paragraphs: [
          'IEPL（International Ethernet Private Line）侧重以太网层面的跨境专线传输。在本次收录的 12 家品牌中，极连云、云界线、大佬云、环球梯、闪电鼠、神行加速均在公开资料中标注了 IEPL 或多线 IEPL 架构。',
          '部分品牌会额外强调“双入口”或“BGP + IEPL”，前者意味着单入口波动时有备用接入点，后者指入口侧结合 BGP 多线优化三网接入。',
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
    updatedAt: '2026-12-12',
    readTime: '3 分钟',
    badgeColor: 'blue',
    sections: [
      {
        heading: '1. 为什么同一家机场不同人体验不同',
        paragraphs: [
          '很多用户会疑惑：同一家机场，朋友用移动很顺畅，自己用电信晚高峰却丢包。这往往与入口服务器的运营商路线有关。',
          'BGP（边界网关协议）多线接入能让电信、联通、移动用户各自匹配更近的路由入口，这也是我们在攻略中反复建议“先月付在自己常用宽带上实测”的原因。',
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
    updatedAt: '2026-12-12',
    readTime: '5 分钟',
    badgeColor: 'mint',
    sections: [
      {
        heading: '1. 当前主流 Clash 内核与客户端',
        paragraphs: [
          '目前桌面端（Windows / macOS / Linux）最常用的是基于 Mihomo（原 Clash.Meta）内核的 Clash Verge Rev，兼容主流机场下发的 YAML 通用订阅。',
        ],
      },
      {
        heading: '2. 导入订阅后的三步检查',
        paragraphs: [
          '第一步：复制机场面板的 Clash 订阅链接并点击导入；第二步：切换到“规则（Rule）”模式而非全局；第三步：打开“系统代理”开关并测试常用节点延迟。',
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
    updatedAt: '2026-12-12',
    readTime: '4 分钟',
    badgeColor: 'mint',
    sections: [
      {
        heading: '1. 订阅导入与自动更新',
        paragraphs: [
          '在 Shadowrocket 右上角点击加号选择“订阅”，粘贴机场官网提供的通用订阅地址并保存。建议在设置中开启“打开时更新订阅”，以便节点维护变更后自动同步。',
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
    updatedAt: '2026-12-12',
    readTime: '4 分钟',
    badgeColor: 'peach',
    sections: [
      {
        heading: '1. 按场景选地区而非盲目追最低延迟',
        paragraphs: [
          '香港与台湾节点通常物理距离近、网页响应快；日本与新加坡节点常兼顾亚洲延迟与部分 AI/流媒体服务；美国节点适合特定美区服务，延迟相对较高但往往带宽充足。',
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
    updatedAt: '2026-12-12',
    readTime: '4 分钟',
    badgeColor: 'peach',
    sections: [
      {
        heading: '1. 先排查本地与客户端设置',
        paragraphs: [
          '切换 4G/5G 热点对比家中宽带，确认是否为局部运营商晚高峰拥塞；同时检查是否误连了高倍率或负载较高的热门节点，尝试切换同地区的备用序号节点。',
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
    updatedAt: '2026-12-12',
    readTime: '3 分钟',
    badgeColor: 'blue',
    sections: [
      {
        heading: '1. 拉取订阅时的常见坑',
        paragraphs: [
          '若在开启旧代理的状态下更新订阅，可能导致本地请求绕行失败；建议先关闭系统代理直连刷新，或登录机场官网核对套餐是否到期、流量是否耗尽以及是否更换了订阅域名。',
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
