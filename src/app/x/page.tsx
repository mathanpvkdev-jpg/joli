import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 604800;
export const metadata = buildPlatformHubMetadata('x');

export default async function XHubPage() {
  return <PlatformSeoHubPage slug="x" />;
}
