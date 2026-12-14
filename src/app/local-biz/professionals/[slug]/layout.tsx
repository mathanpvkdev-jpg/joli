import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return {
    alternates: {
      canonical: `${siteUrl}/local-biz/professionals/${slug}`,
    },
  };
}

export default function ProfessionalDetailLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
