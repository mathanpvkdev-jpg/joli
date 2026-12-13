import React from 'react';
import { Metadata } from 'next';
import { GeoDirectoryPageView } from '@/components/GeoDirectoryPageView';
import { generateGeoDirectoryMetadata } from '@/lib/geo-directory-helpers';

export const revalidate = 86400;

interface IndiaPageProps {
  params: Promise<{
    params?: string[];
  }>;
}

export async function generateMetadata({ params }: IndiaPageProps): Promise<Metadata> {
  const resolved = await params;
  return generateGeoDirectoryMetadata('india', resolved.params || [], true);
}

export default async function IndiaGeoGroupPage({ params }: IndiaPageProps) {
  const resolved = await params;
  return (
    <GeoDirectoryPageView
      countrySlug="india"
      paramArray={resolved.params || []}
      preferIndiaRoot={true}
    />
  );
}
