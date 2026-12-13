import { MetadataRoute } from 'next';
import { buildSegmentedSitemapData } from '@/lib/sitemap-helpers';

// Edge-cache the threshold-gated sitemap for 1 hour ($0 free-tier compliant)
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {
    coreRoutes,
    cityEntries,
    categoryEntries,
    groupEntries,
    guideEntries,
  } = await buildSegmentedSitemapData();

  return [
    ...coreRoutes,
    ...cityEntries,
    ...categoryEntries,
    ...groupEntries,
    ...guideEntries,
  ];
}
