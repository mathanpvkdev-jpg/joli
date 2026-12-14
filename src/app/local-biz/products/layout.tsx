import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'B2B Products & Wholesale Suppliers Catalog | Nammabus India',
  description: 'Browse verified industrial machinery, wholesale products, electronics, and factory catalog listings across India.',
  alternates: { canonical: `${siteUrl}/local-biz/products` },
};

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
