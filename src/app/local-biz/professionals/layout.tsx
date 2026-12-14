import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Verified Professionals & Specialists Directory | Nammabus India',
  description: 'Connect with verified doctors, lawyers, chartered accountants, engineers, photographers, and consultants across India.',
  alternates: { canonical: `${siteUrl}/local-biz/professionals` },
};

export default function ProfessionalsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
