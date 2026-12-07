import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Verified Local Businesses Directory across India | JoinGroupLinks.in & Nammabus',
  description:
    'Find direct-contact technicians, agencies, wholesalers, shops, and service providers across Chennai, Coimbatore, Bengaluru, Mumbai, and India.',
  alternates: {
    canonical: `${siteUrl}/local-biz/businesses`,
  },
};

export default function LocalBizBusinessesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
