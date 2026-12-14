import React from 'react';
import { Metadata } from 'next';
import { INITIAL_GROUPS } from '@/lib/data';
import { GroupStore } from '@/lib/groups/store';
import { isGroupActiveWithin6Months } from '@/lib/group-retention';
import { GroupDetailView } from '@/components/GroupDetailView';
import { ClientGroupSlugFallback } from '@/components/ClientGroupSlugFallback';

export const revalidate = 86400;

export async function generateStaticParams() {
  return INITIAL_GROUPS.map((g) => ({ slug: g.slug }));
}

interface GroupPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: GroupPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const group =
    INITIAL_GROUPS.find((g) => g.slug === resolvedParams.slug) ||
    (await GroupStore.getGroupBySlug(resolvedParams.slug));

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

  if (!group) {
    return {
      title: 'Community Group Details | JoinGroupLinks.in',
      robots: { index: false, follow: true },
    };
  }

  // Pre-index moderation, 6-month expiry & dead-link shield
  const shouldIndexGroup =
    group.status === 'approved' &&
    group.isVerified &&
    (group.reportsCount || 0) < 3 &&
    isGroupActiveWithin6Months(group);

  const title = `${group.name} – Join Active ${group.platform.toUpperCase()} Group (${group.city || group.country})`;
  const description = `${group.description.slice(0, 155)}...`;

  return {
    title,
    description,
    robots: {
      index: shouldIndexGroup,
      follow: true,
    },
    alternates: {
      canonical: `${siteUrl}/group/${resolvedParams.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}/group/${resolvedParams.slug}`,
      type: 'article',
    },
  };
}

export default async function GroupDetailPage({ params }: GroupPageProps) {
  const resolvedParams = await params;
  const group =
    INITIAL_GROUPS.find((g) => g.slug === resolvedParams.slug) ||
    (await GroupStore.getGroupBySlug(resolvedParams.slug));

  if (!group) {
    return <ClientGroupSlugFallback slug={resolvedParams.slug} />;
  }

  const relatedGroups = INITIAL_GROUPS.filter(
    (g) => g.id !== group.id && (g.category === group.category || g.city === group.city)
  ).slice(0, 3);

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Groups', item: `${siteUrl}/groups` },
      {
        '@type': 'ListItem',
        position: 3,
        name: group.country,
        item: `${siteUrl}/groups/${group.countryCode.toLowerCase()}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: group.name,
        item: `${siteUrl}/group/${resolvedParams.slug}`,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `How to join ${group.name}?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Scroll to STEP 2 at the bottom of the page and click the 'JOIN ${group.platform.toUpperCase()} GROUP NOW' button. You will be redirected securely to the official invite link.`,
        },
      },
      {
        '@type': 'Question',
        name: `Is the ${group.name} link verified and free?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `Yes, JoinGroupLinks checked this link on ${group.lastChecked}. All public group joins are 100% free with zero registration fees.`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <GroupDetailView group={group} relatedGroups={relatedGroups} />
    </>
  );
}
