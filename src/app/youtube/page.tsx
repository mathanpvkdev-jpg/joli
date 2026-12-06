import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 3600;
export const metadata = buildPlatformHubMetadata('youtube');

export default async function YouTubeHubPage() {
  return <PlatformSeoHubPage slug="youtube" />;
}
