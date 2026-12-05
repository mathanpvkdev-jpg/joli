import { BlogPost } from './types';
import { SEO_GEO_100_PART1 } from './seo-geo-100-part1';
import { SEO_GEO_100_PART2 } from './seo-geo-100-part2';

/**
 * Complete 100 SEO + GEO Content Master Plan (Clusters A–J)
 * Built with Section 3 GEO structure & zero duplicate-keyword cannibalization.
 */
export const SEO_GEO_100_ARTICLES: BlogPost[] = [
  ...SEO_GEO_100_PART1,
  ...SEO_GEO_100_PART2,
];

// Backward-compatible alias
export const SEO_GEO_50_ARTICLES = SEO_GEO_100_ARTICLES;
