import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 604800;
export const metadata = buildPlatformHubMetadata('telegram');

export default async function TelegramHubPage() {
  return <PlatformSeoHubPage slug="telegram" />;
}
