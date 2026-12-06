import React from 'react';
import { GroupsDirectoryClient } from '@/components/GroupsDirectoryClient';
import { GroupStore } from '@/lib/groups/store';
import { buildGroupItemListSchema } from '@/lib/seo-engine';

export const revalidate = 3600;

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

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
