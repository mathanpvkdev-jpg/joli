import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  alternates: { canonical: `${siteUrl}/local-biz` },
  robots: { index: true, follow: true },
};

export default function PromoteAliasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
