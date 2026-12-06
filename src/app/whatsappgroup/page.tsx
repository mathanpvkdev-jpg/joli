import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 3600;
export const metadata = buildPlatformHubMetadata('whatsappgroup');

export default async function WhatsAppGroupHubPage() {
  return <PlatformSeoHubPage slug="whatsappgroup" />;
}
