import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 3600;
export const metadata = buildPlatformHubMetadata('aratai');

export default async function ArataiHubPage() {
  return <PlatformSeoHubPage slug="aratai" />;
}
