import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseUnit } from '@/components/AdSenseUnit';
import { MathanKarthikaAcademyBanner } from '@/components/MathanKarthikaAcademyBanner';
import { PaidPromotionCarousel } from '@/components/PaidPromotionCarousel';
import { BLOG_POSTS } from '@/lib/data';
import { BlogDirectoryClient, BlogSummary } from '@/components/BlogDirectoryClient';
import { BookOpen, FileText } from 'lucide-react';

export const revalidate = 604800;

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';

export const metadata = {
  title: 'Social Group Safety Guides & Sponsored SEO Articles | GroupHub',
  description: 'Learn how to safely join WhatsApp job groups, Telegram student communities, and explore sponsored Top 10 directory articles.',
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    title: 'Social Group Safety Guides & SEO Directory Blog | GroupHub',
    description: 'Guides for safe WhatsApp, Arattai, and Telegram communities plus verified local service tips across India.',
    url: `${siteUrl}/blog`,
    type: 'website',
  },
};

export default function BlogIndexPage() {
  const summaries: BlogSummary[] = BLOG_POSTS.map((p) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    canonicalPath: p.canonicalPath,
    excerpt: p.excerpt,
    category: p.category,
    cluster: p.cluster,
    readTime: p.readTime,
    imageUrl: p.imageUrl,
    imageAlt: p.imageAlt,
    primaryKeyword: p.primaryKeyword,
    tags: p.tags,
  }));

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 flex-grow space-y-8">
        <AdSenseUnit slotKey="headerLeaderboard" />

        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
            <BookOpen className="w-4 h-4" />
            <span>GroupHub Safety & Sponsored SEO Articles</span>
          </div>

          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Articles, Tutorials & Sponsored Reviews
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Security guides, "Top 10 Group Reviews", and long-tail SEO advice for social group members and brand partners.
          </p>
        </div>

        {/* MATHANKARTHIKA ACADEMY CROSS-SELL BANNER (MONETIZATION OPTION #5 & #12) */}
        <MathanKarthikaAcademyBanner />

        {/* 2 PROMOTIONAL BANNERS */}
        <PaidPromotionCarousel />

        {/* SPONSORED ARTICLE CALLOUT CARD (MONETIZATION OPTION #13) */}
        <div className="p-6 rounded-3xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-black text-amber-500 uppercase flex items-center gap-1">
              <FileText className="w-4 h-4" />
              <span>Option #13: Sponsored Article & Dofollow Backlinks</span>
            </span>
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Want a Dedicated "Top 10 X Groups" Review Article for Your Brand?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Get a dedicated sponsored article featuring your company, app, or training institute with permanent SEO Dofollow backlinks for ₹999.
            </p>
          </div>

          <Link
            href="/promote"
            className="px-5 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-md shrink-0"
          >
            Publish Sponsored Article (₹999) →
          </Link>
        </div>

        {/* Interactive Cluster A–F + Tamil Nadu SEO Hub Directory */}
        <BlogDirectoryClient posts={summaries} />

        <AdSenseUnit slotKey="betweenSections" />
      </main>

      <Footer />
    </div>
  );
}
