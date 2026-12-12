export type LifecycleCluster = 'A-交易支付' | 'B-权益续退' | 'C-身份公告' | 'D-安全售后';

export interface LifecycleArticle {
  slug: string;
  cluster: LifecycleCluster;
  keyword: string;
  title: string;
  h1: string;
  description: string;
  updatedAt: string;
  readTime: string;
  openingAnswer: string;
  ruleExplanation: string[];
  steps: string[];
  materials: string[];
  exceptions: string[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}
