import { NextResponse } from 'next/server';
import { buildSegmentedSitemapData, renderXmlUrlSet } from '@/lib/sitemap-helpers';

export const revalidate = 86400;

export async function GET() {
  const { cityEntries } = await buildSegmentedSitemapData();
  return new NextResponse(renderXmlUrlSet(cityEntries), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=86400',
    },
  });
}
