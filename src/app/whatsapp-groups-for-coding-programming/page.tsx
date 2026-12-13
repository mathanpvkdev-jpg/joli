import React from 'react';
import { notFound } from 'next/navigation';
import { EditorialGuideView } from '@/components/EditorialGuideView';
import { buildEditorialGuideMetadata, getBatch1PostBySlug } from '@/lib/editorial-guide-helpers';

const SLUG = 'whatsapp-groups-for-coding-programming';
export const revalidate = 604800;
export const metadata = buildEditorialGuideMetadata(SLUG);

export default async function GuidePage() {
  const post = getBatch1PostBySlug(SLUG);
  if (!post) notFound();
  return <EditorialGuideView post={post} />;
}
