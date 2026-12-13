import React from 'react';
import { Metadata } from 'next';
import { GroupsDirectoryClient } from '@/components/GroupsDirectoryClient';
import { GroupStore } from '@/lib/groups/store';
import { buildGroupItemListSchema } from '@/lib/seo-engine';

export const revalidate = 86400;

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Active WhatsApp, Arattai & Telegram Groups Directory | JoinGroupLinks.in',
  description:
    'Browse checked WhatsApp, Arattai (by Zoho), Telegram, Instagram, and community group invite links across India and worldwide.',
  alternates: {
    canonical: `${siteUrl}/groups`,
  },
  openGraph: {
    title: 'Active WhatsApp, Arattai & Telegram Groups Directory | JoinGroupLinks.in',
    description:
      'Search and filter verified WhatsApp, Arattai, and Telegram communities by city, category, and language.',
    url: `${siteUrl}/groups`,
    type: 'website',
  },
};

export default async function GroupsPage() {
  const initialGroups = await GroupStore.getGroups();
  const itemListSchema = buildGroupItemListSchema(
    siteUrl,
    'JoinGroupLinks Active WhatsApp, Arattai & Telegram Groups Directory',
    initialGroups
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <GroupsDirectoryClient initialGroups={initialGroups} />
    </>
  );
}
