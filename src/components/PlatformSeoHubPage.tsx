import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { GroupCard } from '@/components/GroupCard';
import { PaidPromotionCarousel } from '@/components/PaidPromotionCarousel';
import { AdSenseUnit } from '@/components/AdSenseUnit';
import { GroupStore } from '@/lib/groups/store';
import { buildGroupItemListSchema } from '@/lib/seo-engine';
import { PLATFORM_HUBS, PLATFORM_HUB_LIST, PlatformHubSlug } from '@/lib/platform-hubs';
import {
  ChevronRight,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
  Globe,
  ShieldCheck,
  Users,
} from 'lucide-react';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export function buildPlatformHubMetadata(slug: PlatformHubSlug): Metadata {
  const spec = PLATFORM_HUBS[slug];
  const canonical = `${SITE_URL}/${spec.slug}`;
  return {
    title: spec.metaTitle,
    description: spec.metaDescription,
    keywords: [spec.primaryKeyword, ...spec.secondaryKeywords],
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: spec.metaTitle,
      description: spec.metaDescription,
      url: canonical,
      siteName: 'JoinGroupLinks.in & Nammabus',
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: spec.title,
        },
      ],
    },
  };
}

export async function PlatformSeoHubPage({ slug }: { slug: PlatformHubSlug }) {
  const spec = PLATFORM_HUBS[slug];
  const allGroups = await GroupStore.getGroups();

  const keywords = (spec.matchKeywords || []).map((k) => k.toLowerCase());
  const scoredGroups = allGroups
    .map((g) => {
      let score = 0;
      if (spec.matchPlatforms.includes(g.platform)) score += 10;
      if (keywords.length > 0) {
        const hay = `${g.name} ${g.description} ${g.category} ${g.language} ${g.state || ''} ${g.city || ''}`.toLowerCase();
        for (const kw of keywords) {
          if (hay.includes(kw)) score += 3;
        }
      }
      if (g.isFeatured) score += 2;
      if (g.isVerified) score += 1;
      return { g, score };
    })
    .sort((a, b) => b.score - a.score || (b.g.viewsCount || 0) - (a.g.viewsCount || 0));

  const matchedGroups = scoredGroups.slice(0, 6).map((item) => item.g);
  const canonicalUrl = `${SITE_URL}/${spec.slug}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Groups Directory', item: `${SITE_URL}/groups` },
      { '@type': 'ListItem', position: 3, name: spec.shortLabel, item: canonicalUrl },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: spec.title,
    description: spec.metaDescription,
    author: {
      '@type': 'Organization',
      name: 'JoinGroupLinks Editorial & Trust Desk',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'JoinGroupLinks.in & Nammabus',
      url: SITE_URL,
    },
    datePublished: '2026-12-06',
    dateModified: '2026-12-06',
    mainEntityOfPage: canonicalUrl,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: spec.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const itemListSchema =
    matchedGroups.length > 0
      ? buildGroupItemListSchema(SITE_URL, `${spec.shortLabel} Featured Communities`, matchedGroups)
      : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 font-sans">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      {itemListSchema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      )}

      <Header />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 flex-wrap">
          <Link href="/" className="hover:text-emerald-600 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/groups" className="hover:text-emerald-600 transition-colors">
            Groups
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 dark:text-white font-bold">{spec.shortLabel}</span>
        </nav>

        {/* Hero + GEO Direct Answer Card */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="space-y-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider text-white bg-gradient-to-r ${spec.accentGradient}`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {spec.badge}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {spec.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-4xl">
              {spec.heroSummary}
            </p>
          </div>

          {/* 40-60 word AI Citation / GEO Summary */}
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 space-y-1.5">
            <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Quick GEO Answer · Verified Directory Overview
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
              {spec.geoDirectAnswer}
            </p>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/submit-group"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-black shadow-sm transition-colors"
            >
              <span>➕ Add Your Group / Channel Free</span>
            </Link>
            <Link
              href="/groups"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs sm:text-sm font-bold transition-colors"
            >
              <Users className="w-4 h-4 text-emerald-600" />
              <span>Browse Full Directory</span>
            </Link>
            <Link
              href="/india/tamil-nadu"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60 text-xs sm:text-sm font-bold hover:bg-amber-100 transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>Tamil Nadu &amp; Language Hubs</span>
            </Link>
          </div>
        </section>

        {/* Cross-Hub Navigation Bar */}
        <section aria-label="Platform & AI Directory Hubs" className="space-y-3">
          <div className="text-xs font-black uppercase tracking-wider text-slate-500">
            Explore Platform &amp; AI Hubs (SEO + GEO)
          </div>
          <div className="flex flex-wrap gap-2">
            {PLATFORM_HUB_LIST.map((hub) => {
              const active = hub.slug === spec.slug;
              return (
                <Link
                  key={hub.slug}
                  href={`/${hub.slug}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all border ${
                    active
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-emerald-500/60'
                  }`}
                >
                  {hub.shortLabel}
                </Link>
              );
            })}
            <Link
              href="/blog"
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/60"
            >
              100+ SEO &amp; GEO Guides
            </Link>
            <Link
              href="/local-biz"
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 border border-slate-200 dark:border-slate-800 hover:border-blue-500/60"
            >
              Nammabus Local Businesses
            </Link>
          </div>
        </section>

        <PaidPromotionCarousel />

        {/* Structured Comparison Matrix (e.g. ChatGPT / Gemini / Grok / Claude / Antigravity / Codex / Claude Code / Meta AI / Qwen AI) */}
        {spec.comparisonRows && spec.comparisonRows.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              {spec.comparisonHeading || 'Side-by-Side Comparison'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase text-[11px]">
                    <th className="py-3 pr-4 font-black">Tool / Platform</th>
                    <th className="py-3 pr-4 font-black">Creator</th>
                    <th className="py-3 pr-4 font-black">Type</th>
                    <th className="py-3 pr-4 font-black">Best Used For</th>
                    <th className="py-3 font-black">Key Strengths</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {spec.comparisonRows.map((row) => (
                    <tr key={row.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3.5 pr-4 font-extrabold text-slate-900 dark:text-white whitespace-nowrap">
                        {row.name}
                      </td>
                      <td className="py-3.5 pr-4 text-slate-600 dark:text-slate-300 whitespace-nowrap">{row.maker}</td>
                      <td className="py-3.5 pr-4">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                          {row.category}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 text-slate-700 dark:text-slate-200">{row.bestFor}</td>
                      <td className="py-3.5 text-slate-600 dark:text-slate-300">{row.highlights}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Live Directory Communities Grid */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <span>Featured Active Communities ({spec.shortLabel})</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Public links with invite-domain validation, freshness dates, and community spam reporting.
              </p>
            </div>
            <Link
              href="/groups"
              className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              <span>View all communities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchedGroups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        </section>

        <AdSenseUnit slotKey="betweenSections" />

        {/* Structured SEO + GEO Content Sections */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm space-y-8">
          {spec.sections.map((sec) => (
            <article key={sec.heading} className="space-y-3">
              <h2 className="text-lg sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                {sec.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">{sec.body}</p>
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 pt-1">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>

        {/* Regional India & Tamil Nadu Geo Cross-Links */}
        <section className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 sm:p-8 space-y-4 border border-slate-800">
          <h2 className="text-lg sm:text-xl font-black tracking-tight">
            Regional GEO Hubs Across India &amp; Tamil Nadu
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Jump directly to language-specific communities and verified local business directories across India:
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { label: '🇮🇳 All India Groups', href: '/india' },
              { label: 'Tamil Groups (/india/tamil)', href: '/india/tamil' },
              { label: 'Tamil Nadu 10 Cities', href: '/india/tamil-nadu' },
              { label: 'Chennai Groups', href: '/india/tamil-nadu/chennai' },
              { label: 'Coimbatore Groups', href: '/india/tamil-nadu/coimbatore' },
              { label: 'English Groups', href: '/india/english' },
              { label: 'Hindi Groups', href: '/india/hindi' },
              { label: 'Telugu Groups', href: '/india/telugu' },
              { label: 'Malayalam Groups', href: '/india/malayalam' },
              { label: 'Kannada Groups', href: '/india/kannada' },
              { label: 'Marathi Groups', href: '/india/marathi' },
              { label: 'Bengali Groups', href: '/india/bengali' },
              { label: 'Gujarati Groups', href: '/india/gujarati' },
              { label: 'Punjabi Groups', href: '/india/punjabi' },
              { label: '🏪 Nammabus Local Businesses', href: '/local-biz' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-emerald-600 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-emerald-600" />
            <span>Frequently Asked Questions ({spec.shortLabel})</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {spec.faqs.map((faq) => (
              <div
                key={faq.q}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-800 space-y-1.5"
              >
                <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{faq.q}</h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-2 items-center">
            <span className="text-xs font-black uppercase tracking-wider text-slate-500 mr-1">Related Pages:</span>
            {spec.internalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
