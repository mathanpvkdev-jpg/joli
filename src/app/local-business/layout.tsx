import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';

export const metadata: Metadata = {
  alternates: { canonical: `${siteUrl}/local-biz` },
  robots: { index: false, follow: true },
};

export default function LocalBusinessAliasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
