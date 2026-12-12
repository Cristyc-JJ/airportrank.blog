import { CLUSTER_AB_ARTICLES } from './clusterAB';
import { CLUSTER_CD_ARTICLES } from './clusterCD';
import type { LifecycleArticle } from './types';

export type { LifecycleArticle, LifecycleCluster } from './types';

export const LIFECYCLE_ARTICLES: LifecycleArticle[] = [
  ...CLUSTER_AB_ARTICLES,
  ...CLUSTER_CD_ARTICLES,
];

export function getLifecycleBySlug(slug: string): LifecycleArticle | undefined {
  return LIFECYCLE_ARTICLES.find((a) => a.slug === slug);
}
