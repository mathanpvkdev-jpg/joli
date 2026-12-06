import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 3600;
export const metadata = buildPlatformHubMetadata('channels');

export default async function ChannelsHubPage() {
  return <PlatformSeoHubPage slug="channels" />;
}
