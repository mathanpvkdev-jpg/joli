import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Verified Local Services & Home Technicians | Nammabus India',
  description: 'Book trusted electricians, plumbers, AC repair technicians, digital marketing agencies, and home services across India.',
  alternates: { canonical: `${siteUrl}/local-biz/services` },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
