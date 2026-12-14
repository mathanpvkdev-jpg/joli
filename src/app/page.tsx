import type { Metadata } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export const revalidate = 86400;

export const metadata: Metadata = {
  alternates: {
    canonical: siteUrl,
  },
};

export { default } from './groups/page';
