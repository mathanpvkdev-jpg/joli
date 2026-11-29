import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';

export const metadata: Metadata = {
  title: 'Verified Local Businesses, Technicians & B2B Suppliers Across India',
  description:
    'Search 40+ verified local business categories across Chennai, Bangalore, Mumbai, Delhi, Coimbatore & 100+ Indian cities. Direct Call, WhatsApp chat, GST details, and instant free quotes with zero brokerage.',
  keywords: [
    'verified local businesses India',
    'Nammabus business directory',
    'hire local technician India',
    'B2B suppliers Chennai Bangalore Mumbai',
    'direct WhatsApp business directory',
    'GST verified local vendors',
  ],
  alternates: {
    canonical: `${siteUrl}/local-biz/businesses`,
  },
  openGraph: {
    title: 'Verified Local Businesses & B2B Suppliers | Nammabus India',
    description:
      'Compare verified local merchants, home service experts, and wholesale B2B suppliers across India with direct Call & WhatsApp contact.',
    url: `${siteUrl}/local-biz/businesses`,
    type: 'website',
  },
};

const businessesSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Nammabus Verified Business & B2B Directory',
  url: `${siteUrl}/local-biz/businesses`,
  description:
    'Filter verified Indian local businesses and B2B suppliers by state, district, pincode, rating, GST status, and WhatsApp availability.',
};

const businessesBreadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
    { '@type': 'ListItem', position: 2, name: 'Local Biz Hub', item: `${siteUrl}/local-biz` },
    { '@type': 'ListItem', position: 3, name: 'All Businesses', item: `${siteUrl}/local-biz/businesses` },
  ],
};

export default function BusinessesDirectoryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessesSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessesBreadcrumbSchema) }}
      />
      {children}
    </>
  );
}
