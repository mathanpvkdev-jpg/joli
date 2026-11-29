import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';

export const metadata: Metadata = {
  title: 'Add Your Business Free to Nammabus Directory (No Login • 60s)',
  description:
    'List your local business, shop, service agency, or B2B company directly on Nammabus India with zero login or commission fees. Get direct customer calls and WhatsApp enquiries.',
  alternates: {
    canonical: `${siteUrl}/local-biz/add-business`,
  },
  openGraph: {
    title: 'Add Business Free – Nammabus Local & B2B Directory',
    description: 'Direct auto-admit business listing across 100+ Indian cities with zero broker commissions.',
    url: `${siteUrl}/local-biz/add-business`,
    type: 'website',
  },
};

export default function AddBusinessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
