import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';

export const metadata: Metadata = {
  title: 'Browse 1,000+ Verified WhatsApp, Arattai, Telegram & Social Media Groups',
  description:
    'Browse 1,000+ verified WhatsApp, Arattai (by Zoho), Telegram, Instagram, YouTube, X, Discord, and Facebook group links by language, city, and category. Zero spam, direct invites, free submission.',
  keywords: [
    'WhatsApp group links',
    'Tamil WhatsApp group links',
    'Arattai group links Zoho',
    'Telegram group links India',
    'Jobs WhatsApp group links',
    'Study WhatsApp groups',
    'active group invite directory',
  ],
  alternates: {
    canonical: `${siteUrl}/groups`,
  },
  openGraph: {
    title: 'Active WhatsApp, Arattai & Telegram Group Links Directory',
    description:
      'Browse thousands of active, verified community groups across India and worldwide by language, city, and niche.',
    url: `${siteUrl}/groups`,
    type: 'website',
  },
};

const groupsDirectorySchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'JoinGroupLinks Active Community Directory',
  url: `${siteUrl}/groups`,
  description:
    'Searchable directory of verified WhatsApp, Arattai, Telegram, Discord, and Instagram community groups filtered by language, category, and city.',
};

const groupsBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Groups Directory', item: `${siteUrl}/groups` },
  ],
};

export default function GroupsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(groupsDirectorySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(groupsBreadcrumbSchema) }}
      />
      {children}
    </>
  );
}
