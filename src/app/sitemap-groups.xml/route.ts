import { NextResponse } from 'next/server';
import { buildSegmentedSitemapData, renderXmlUrlSet } from '@/lib/sitemap-helpers';

export const revalidate = 3600;

export async function GET() {
  const { groupEntries } = await buildSegmentedSitemapData();
  return new NextResponse(renderXmlUrlSet(groupEntries), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
