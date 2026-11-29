import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';

export const metadata: Metadata = {
  title: 'Submit WhatsApp, Arattai or Telegram Group Link Free (No Login)',
  description:
    'Add your active WhatsApp, Arattai (by Zoho), Telegram, Discord, or Facebook group invite link directly without login. Instant auto-listing in India and global SEO directories.',
  alternates: {
    canonical: `${siteUrl}/submit-group`,
  },
  openGraph: {
    title: 'Submit Group Link Free – Instant Directory Listing',
    description: 'Publish your active community link directly in 10 seconds with zero login.',
    url: `${siteUrl}/submit-group`,
    type: 'website',
  },
};

export default function SubmitGroupLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
