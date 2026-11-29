import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';

export const metadata: Metadata = {
  title: 'Indian Cities Business Directory – 100+ Cities & Districts | Nammabus',
  description:
    'Browse verified local businesses, technicians, and B2B suppliers across Chennai, Bangalore, Mumbai, Delhi NCR, Hyderabad, Coimbatore, Madurai, Pune, and 100+ Indian cities.',
  alternates: {
    canonical: `${siteUrl}/local-biz/cities`,
  },
};

export default function LocalBizCitiesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
