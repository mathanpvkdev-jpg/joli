import React from 'react';
import { buildPlatformHubMetadata, PlatformSeoHubPage } from '@/components/PlatformSeoHubPage';

export const revalidate = 3600;
export const metadata = buildPlatformHubMetadata('chatgpt');

export default async function ChatGptAiHubPage() {
  return <PlatformSeoHubPage slug="chatgpt" />;
}
