import React from 'react';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseUnit } from '@/components/AdSenseUnit';
import { GroupCard } from '@/components/GroupCard';
import { GroupStore } from '@/lib/groups/store';
import { buildGroupItemListSchema } from '@/lib/seo-engine';
import { BATCH1_WHATSAPP_ARTICLES } from '@/lib/batch1-whatsapp-articles';
import { BlogPost } from '@/lib/types';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  ExternalLink,
  HelpCircle,
  ShieldCheck,
  Tag,
  UserCheck,
  Users,
} from 'lucide-react';

interface EditorialGuideViewProps {
  post: BlogPost;
}

export async function EditorialGuideView({ post }: EditorialGuideViewProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';
  const pagePath = post.canonicalPath || `/${post.slug}`;
  const canonicalUrl = `${siteUrl}${pagePath}`;

  // Fetch matching verified public groups safely (no fabricated invite URLs)
  const allGroups = await GroupStore.getGroups();
  const matchTokens = [post.primaryKeyword || '', post.category, ...post.tags]
    .join(' ')
    .toLowerCase()
    .split(/\s+/)
    .filter(
      (w) =>
        w.length > 3 &&
        !['whatsapp', 'group', 'groups', 'links', 'india', 'active', 'online', 'communities'].includes(w)
    );

  const scoredGroups = allGroups
    .filter((g) => g.status === 'approved')
    .map((g) => {
      const hay = `${g.name} ${g.description} ${g.category} ${g.language} ${g.city || ''} ${g.state || ''}`.toLowerCase();
      const score = matchTokens.reduce((acc, tok) => (hay.includes(tok) ? acc + 1 : acc), 0);
      return { g, score };
    })
    .sort((a, b) => b.score - a.score || (b.g.viewsCount || 0) - (a.g.viewsCount || 0));

  const matchingGroups = scoredGroups.slice(0, 4).map((x) => x.g);

  const itemListSchema =
    matchingGroups.length > 0
      ? buildGroupItemListSchema(siteUrl, `${post.title} – Featured Communities`, matchingGroups)
      : null;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Guides & Blog', item: `${siteUrl}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    headline: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    image: post.imageUrl ? [`${siteUrl}${post.imageUrl}`] : [`${siteUrl}/og-image.png`],
    inLanguage: 'en-IN',
    author: {
      '@type': 'Organization',
      name: post.author,
      url: `${siteUrl}/about`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'JoinGroupLinks.in',
      url: siteUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/icon-192.png`,
      },
    },
    datePublished: '2026-12-06T00:00:00.000Z',
    dateModified: '2026-12-06T00:00:00.000Z',
  };

  const faqSchema =
    post.faqs && post.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        }
      : null;

  const siblingGuides =
    post.slug === 'whatsapp-group-links-2027'
      ? BATCH1_WHATSAPP_ARTICLES.filter((g) => g.slug !== post.slug).slice(0, 10)
      : BATCH1_WHATSAPP_ARTICLES.filter((g) => g.slug !== post.slug).slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      {itemListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      )}

      <Header />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 flex-grow space-y-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 font-medium flex-wrap">
          <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/blog" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-700 dark:text-slate-300 font-bold truncate max-w-[260px]">
            {post.title}
          </span>
        </nav>

        <article className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 md:p-10 space-y-8 shadow-sm">
          {/* Header & Meta */}
          <header className="space-y-4 border-b border-slate-100 dark:border-slate-800 pb-6">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{post.category}</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                India · English · 2026–2027 Guide
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              {post.title}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Author & Dates Strip */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
              <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700 dark:text-slate-200">
                <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>By {post.author}</span>
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>
                  Published <time dateTime="2026-12-06">{post.publishedAt}</time>
                </span>
              </span>
              {post.updatedAt && (
                <>
                  <span>•</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    Updated <time dateTime="2026-12-06">{post.updatedAt}</time>
                  </span>
                </>
              )}
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </span>
            </div>
          </header>

          {/* Featured Cover Image */}
          {post.imageUrl && (
            <figure className="space-y-2">
              <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-[1200/630] bg-slate-900">
                <img
                  src={post.imageUrl}
                  alt={post.imageAlt || post.title}
                  width={1200}
                  height={630}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
            </figure>
          )}

          {/* GEO Quick Answer Summary */}
          {post.geoAnswer && (
            <section
              aria-label="Key Takeaways Summary"
              className="p-5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/60 space-y-2"
            >
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Quick Overview · Key Takeaways
              </div>
              <p className="text-sm font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                {post.geoAnswer}
              </p>
            </section>
          )}

          {/* Main Editorial Article Content */}
          <div
            className="prose prose-slate dark:prose-invert max-w-none text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed space-y-4
              [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:font-black [&_h2]:text-slate-900 [&_h2]:dark:text-white [&_h2]:pt-4 [&_h2]:pb-1
              [&_h3]:text-base [&_h3]:sm:text-lg [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:dark:text-slate-100 [&_h3]:pt-3
              [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5
              [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5
              [&_a]:text-emerald-600 [&_a]:dark:text-emerald-400 [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Policy-Compliant In-Content AdSense Multiplex Unit */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <AdSenseUnit slotKey="betweenSections" />
          </div>

          {/* Related Verified Public Groups (Zero Fabricated Links) */}
          {matchingGroups.length > 0 && (
            <section className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-emerald-500" />
                  <h2 className="text-xl font-black text-slate-900 dark:text-white">
                    Verified Public Groups Related to This Topic
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Reviewed &amp; Domain-Validated</span>
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchingGroups.map((grp) => (
                  <GroupCard key={grp.id} group={grp} />
                ))}
              </div>
              <div className="text-right">
                <Link
                  href="/groups"
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <span>Browse All Active Groups</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </section>
          )}

          {/* Frequently Asked Questions */}
          {post.faqs && post.faqs.length > 0 && (
            <section className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-500" />
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  Frequently Asked Questions
                </h2>
              </div>
              <div className="space-y-3">
                {post.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {faq.q}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Author Profile, Sources & Editorial Standards */}
          <section className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h2 className="text-sm font-black text-slate-900 dark:text-white">
                    {post.author}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {post.authorRole || 'India Community Research & Safety Desk'}
                  </p>
                </div>
                <Link
                  href="/about"
                  className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  About &amp; Editorial Policy &rarr;
                </Link>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>Editorial Note:</strong> Group invitation links, member capacity limits, and WhatsApp app menus are subject to platform updates and individual administrator controls. JoinGroupLinks.in does not endorse third-party financial, employment, or commercial claims posted inside external groups.
              </p>
              {post.sources && post.sources.length > 0 && (
                <div className="pt-2 space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Sources &amp; Official References
                  </div>
                  <ul className="space-y-1 text-xs">
                    {post.sources.map((src, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <ExternalLink className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>
                          <a
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            {src.title}
                          </a>
                          {src.note ? <span className="text-slate-500 dark:text-slate-400"> — {src.note}</span> : null}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>

          {/* Internal Directory Links */}
          {post.internalLinks && post.internalLinks.length > 0 && (
            <section className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Explore Categories &amp; Related Guides
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {post.internalLinks.map((link, idx) => (
                  <Link
                    key={idx}
                    href={link.href}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all group"
                  >
                    <span>{link.anchor}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-emerald-500 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* More Batch 1 Guides */}
          <section className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              More WhatsApp Community Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {siblingGuides.map((guide) => (
                <Link
                  key={guide.id}
                  href={guide.canonicalPath || `/${guide.slug}`}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-colors space-y-1"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {guide.title}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                    {guide.metaDescription}
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 flex-wrap">
              <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </article>
      </main>

      <Footer />
    </div>
  );
}
