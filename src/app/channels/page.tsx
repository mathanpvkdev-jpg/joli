import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 604800;
export const metadata = buildPlatformHubMetadata('channels');

export default async function ChannelsHubPage() {
  return <PlatformSeoHubPage slug="channels" />;
}
