import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 604800;
export const metadata = buildPlatformHubMetadata('instagram');

export default async function InstagramHubPage() {
  return <PlatformSeoHubPage slug="instagram" />;
}
