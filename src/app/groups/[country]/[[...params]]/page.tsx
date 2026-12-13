import React from 'react';
import { Metadata } from 'next';
import { GeoDirectoryPageView } from '@/components/GeoDirectoryPageView';
import { generateGeoDirectoryMetadata } from '@/lib/geo-directory-helpers';

export const revalidate = 86400;

interface PageProps {
  params: Promise<{
    country: string;
    params?: string[];
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await params;
  return generateGeoDirectoryMetadata(resolved.country, resolved.params || [], false);
}

export default async function DynamicGeoGroupPage({ params }: PageProps) {
  const resolved = await params;
  return (
    <GeoDirectoryPageView
      countrySlug={resolved.country}
      paramArray={resolved.params || []}
      preferIndiaRoot={false}
    />
  );
}
