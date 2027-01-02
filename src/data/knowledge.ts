import { KNOWLEDGE_LINE_ARTICLES } from './knowledge-lines';
import { KNOWLEDGE_GUIDE_ARTICLES } from './knowledge-guides';
import { KNOWLEDGE_GROWTH_A } from './knowledge-growth-a';
import { KNOWLEDGE_GROWTH_B } from './knowledge-growth-b';
import { KNOWLEDGE_GROWTH_C } from './knowledge-growth-c';

export interface KnowledgeFaq {
  q: string;
  a: string;
}

export interface KnowledgeHowToStep {
  name: string;
  text: string;
}

export interface KnowledgeArticle {
  slug: string;
  category: '线路与节点' | '协议百科' | '客户端教程' | '选购与排障';
  seoTitle?: string;
  title: string;
  summary: string;
  updatedAt: string;
  readTime: string;
  badgeColor: 'blue' | 'mint' | 'lavender' | 'peach';
  isHowTo?: boolean;
  howToSteps?: KnowledgeHowToStep[];
  sections: { heading: string; paragraphs: string[] }[];
  faqs?: KnowledgeFaq[];
  relatedLinks: { label: string; href: string }[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  ...KNOWLEDGE_LINE_ARTICLES,
  ...KNOWLEDGE_GUIDE_ARTICLES,
  ...KNOWLEDGE_GROWTH_A,
  ...KNOWLEDGE_GROWTH_B,
  ...KNOWLEDGE_GROWTH_C,
];

export function getKnowledgeBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}
