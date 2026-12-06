import { Metadata } from 'next';
import { BATCH1_WHATSAPP_ARTICLES } from './batch1-whatsapp-articles';
import { MASTER50_BATCH1_CATEGORY_A } from './master50-batch1-category-a';
import { BlogPost } from './types';

export const ALL_ROOT_GUIDES: BlogPost[] = [
  ...BATCH1_WHATSAPP_ARTICLES,
  ...MASTER50_BATCH1_CATEGORY_A,
];

export function getBatch1PostBySlug(slug: string): BlogPost | undefined {
  return ALL_ROOT_GUIDES.find((p) => p.slug === slug);
}

export function buildEditorialGuideMetadata(slug: string): Metadata {
  const post = getBatch1PostBySlug(slug);
  if (!post) {
    return { title: 'Guide Not Found | JoinGroupLinks.in' };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';
  const canonicalUrl = `${siteUrl}${post.canonicalPath || `/${post.slug}`}`;
  const title = post.metaTitle || `${post.title} | JoinGroupLinks.in`;
  const description = post.metaDescription || post.excerpt;

  return {
    title,
    description,
    keywords: post.primaryKeyword
      ? [post.primaryKeyword, ...(post.secondaryKeywords || [])]
      : post.tags,
    authors: [{ name: post.author, url: `${siteUrl}/about` }],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: 'JoinGroupLinks.in',
      type: 'article',
      publishedTime: '2026-12-06T00:00:00.000Z',
      modifiedTime: '2026-12-06T00:00:00.000Z',
      authors: [post.author],
      locale: 'en_IN',
      images: post.imageUrl
        ? [
            {
              url: post.imageUrl,
              width: 1200,
              height: 630,
              alt: post.imageAlt || post.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: post.imageUrl ? [post.imageUrl] : undefined,
    },
  };
}
