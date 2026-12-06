import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 3600;
export const metadata = buildPlatformHubMetadata('google');

export default async function GoogleHubPage() {
  return <PlatformSeoHubPage slug="google" />;
}
