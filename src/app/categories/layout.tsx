import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';

export const metadata: Metadata = {
  alternates: { canonical: `${siteUrl}/local-biz/categories` },
  robots: { index: false, follow: true },
};

export default function CategoriesAliasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
