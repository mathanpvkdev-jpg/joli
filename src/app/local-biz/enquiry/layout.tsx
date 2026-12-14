import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Request Business Quotes & B2B Enquiries | Nammabus India',
  description: 'Send direct business enquiries and multi-quote requests to verified suppliers and service providers across India.',
  alternates: { canonical: `${siteUrl}/local-biz/enquiry` },
};

export default function EnquiryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
