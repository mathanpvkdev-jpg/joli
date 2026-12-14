import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Contact Us | JoinGroupLinks.in',
  description: 'Contact the JoinGroupLinks.in & Nammabus team for directory support, group moderation, or DMCA inquiries.',
  alternates: { canonical: `${siteUrl}/contact` },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
