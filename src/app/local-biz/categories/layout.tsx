import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';

export const metadata: Metadata = {
  title: '40+ Business & Service Categories Directory | Nammabus India',
  description:
    'Explore verified local services, IT companies, wedding vendors, electricians, plumbers, packers & movers, manufacturers, and B2B wholesale categories across India.',
  alternates: {
    canonical: `${siteUrl}/local-biz/categories`,
  },
};

export default function LocalBizCategoriesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
