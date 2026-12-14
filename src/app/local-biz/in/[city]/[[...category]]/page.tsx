import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LocalBizHeader } from '@/components/local-biz/LocalBizHeader';
import { LocalBizFooter } from '@/components/local-biz/LocalBizFooter';
import { BusinessCard } from '@/components/local-biz/BusinessCard';
import { MultiQuoteBanner } from '@/components/local-biz/MultiQuoteBanner';
import { SEED_CITIES, SEED_CATEGORIES, SEED_BUSINESSES } from '@/lib/local-biz/seed-data';
import { LocalBizStore } from '@/lib/local-biz/store';
import { getIndexationRobots } from '@/lib/seo-engine';
import { MapPin, ChevronRight, Building2, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export const revalidate = 86400;

export async function generateStaticParams() {
  const populatedSlugs = new Set<string>();
  for (const b of SEED_BUSINESSES) {
    const raw = (b.city_name || '').toLowerCase().trim();
    const matched = SEED_CITIES.find(
      (c) =>
        c.name.toLowerCase() === raw ||
        c.slug === raw.replace(/\s+/g, '-') ||
        (raw === 'bangalore' && c.slug === 'bengaluru')
    );
    if (matched) populatedSlugs.add(matched.slug);
  }
  return Array.from(populatedSlugs).map((city) => ({ city }));
}

interface CityGeoPageProps {
  params: Promise<{
    city: string;
    category?: string[];
  }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';

function resolveGeoContext(citySlug: string, categorySegs?: string[]) {
  const normalizedCity = citySlug.toLowerCase();
  const cityObj = SEED_CITIES.find((c) => c.slug.toLowerCase() === normalizedCity);
  if (!cityObj) return null;

  const catSlug = categorySegs?.[0]?.toLowerCase() || '';
  const catObj = catSlug
    ? SEED_CATEGORIES.find((c) => c.slug.toLowerCase() === catSlug) || null
    : null;

  if (catSlug && !catObj) return null;

  return { cityObj, catObj };
}

export async function generateMetadata({ params }: CityGeoPageProps): Promise<Metadata> {
  const resolved = await params;
  const ctx = resolveGeoContext(resolved.city, resolved.category);
  if (!ctx) {
    return { title: 'City Businesses Directory | Nammabus' };
  }

  const { cityObj, catObj } = ctx;
  const canonicalPath = catObj
    ? `/local-biz/in/${cityObj.slug}/${catObj.slug}`
    : `/local-biz/in/${cityObj.slug}`;

  const matching = await LocalBizStore.getBusinesses({
    city_slug: cityObj.slug,
    category_slug: catObj?.slug,
    is_active: true,
  });

  const title = catObj
    ? `Best ${catObj.name} in ${cityObj.name}, ${cityObj.state} – Verified Contact & Quotes`
    : `Verified Local Businesses & Services in ${cityObj.name}, ${cityObj.state}`;

  const description = catObj
    ? `Find ${matching.length > 0 ? `${matching.length}+ verified ` : ''}${catObj.name.toLowerCase()} in ${cityObj.name}, ${cityObj.state}. Direct phone & WhatsApp contact, GST details, and instant free quotes on Nammabus.`
    : `Explore verified technicians, wedding vendors, shops, and B2B suppliers in ${cityObj.name}, ${cityObj.state}. Zero broker fees, direct WhatsApp connect, or list your business free in 60s.`;

  return {
    title,
    description,
    keywords: [
      `${catObj ? `${catObj.name} in ` : 'Businesses in '}${cityObj.name}`,
      `${cityObj.name} verified businesses`,
      `${cityObj.name} ${cityObj.state} directory`,
      `Nammabus ${cityObj.name}`,
    ],
    alternates: {
      canonical: `${siteUrl}${canonicalPath}`,
    },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${canonicalPath}`,
      type: 'website',
    },
    robots: getIndexationRobots(matching.length, !catObj),
  };
}

export default async function LocalBizCityGeoPage({ params }: CityGeoPageProps) {
  const resolved = await params;
  const ctx = resolveGeoContext(resolved.city, resolved.category);
  if (!ctx) notFound();

  const { cityObj, catObj } = ctx;
  const businesses = await LocalBizStore.getBusinesses({
    city_slug: cityObj.slug,
    category_slug: catObj?.slug,
    is_active: true,
  });

  const allCityBusinesses = catObj
    ? await LocalBizStore.getBusinesses({ city_slug: cityObj.slug, is_active: true })
    : businesses;

  const sameStateCities = SEED_CITIES.filter(
    (c) => c.state === cityObj.state && c.slug !== cityObj.slug
  ).slice(0, 8);

  const canonicalUrl = `${siteUrl}${
    catObj ? `/local-biz/in/${cityObj.slug}/${catObj.slug}` : `/local-biz/in/${cityObj.slug}`
  }`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Local Businesses', item: `${siteUrl}/local-biz/businesses` },
      { '@type': 'ListItem', position: 3, name: cityObj.name, item: `${siteUrl}/local-biz/in/${cityObj.slug}` },
      ...(catObj
        ? [
            {
              '@type': 'ListItem',
              position: 4,
              name: catObj.name,
              item: canonicalUrl,
            },
          ]
        : []),
    ],
  };

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: catObj ? `${catObj.name} in ${cityObj.name}` : `Verified Businesses in ${cityObj.name}`,
    numberOfItems: businesses.length,
    itemListElement: businesses.slice(0, 15).map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'LocalBusiness',
        name: b.name,
        url: `${siteUrl}/local-biz/businesses/${b.slug}`,
        telephone: b.phone || b.whatsapp,
        address: {
          '@type': 'PostalAddress',
          addressLocality: b.area || cityObj.name,
          addressRegion: cityObj.state,
          postalCode: b.pincode,
          addressCountry: 'IN',
        },
      },
    })),
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />

      <LocalBizHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/local-biz/cities" className="hover:text-blue-600">Cities</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={`/local-biz/in/${cityObj.slug}`} className="hover:text-blue-600 font-semibold text-slate-700 dark:text-slate-300">
            {cityObj.name}
          </Link>
          {catObj && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-blue-600 dark:text-blue-400 font-bold">{catObj.name}</span>
            </>
          )}
        </nav>

        {/* Hero GEO Header */}
        <section className="rounded-3xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 text-white p-6 sm:p-10 border border-blue-800/40 shadow-xl space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/20">
            <MapPin className="w-3.5 h-3.5" />
            <span>{cityObj.name}, {cityObj.state} • Verified GEO Hub</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {catObj
              ? `Best ${catObj.name} in ${cityObj.name}, ${cityObj.state}`
              : `Verified Local Businesses & B2B Suppliers in ${cityObj.name}`}
          </h1>

          <p className="text-xs sm:text-sm text-blue-100/85 max-w-3xl leading-relaxed">
            Browse {businesses.length > 0 ? `${businesses.length} verified` : 'trusted'} service providers, technicians, shops, and B2B suppliers in {cityObj.name}. Contact merchants directly via Phone or WhatsApp with zero commission fees.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href={`/local-biz/add-business?city=${encodeURIComponent(cityObj.name)}`}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-black shadow-md transition-colors"
            >
              + Add Your {cityObj.name} Business Free (No Login)
            </Link>
            <Link
              href={`/local-biz/businesses?city=${cityObj.slug}`}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-colors"
            >
              Open Full Interactive Filters →
            </Link>
          </div>
        </section>

        {/* Category Discovery Pills for This City */}
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span>Browse {cityObj.name} by Service Category</span>
            </h2>
            <span className="text-[11px] font-semibold text-slate-500">
              {allCityBusinesses.length} total listings in {cityObj.name}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={`/local-biz/in/${cityObj.slug}`}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                !catObj
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              All Categories
            </Link>
            {SEED_CATEGORIES.slice(0, 14).map((cat) => (
              <Link
                key={cat.id}
                href={`/local-biz/in/${cityObj.slug}/${cat.slug}`}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-colors ${
                  catObj?.slug === cat.slug
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>
        </section>

        {/* Listings Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <span>
                {catObj ? `${catObj.name} in ${cityObj.name}` : `Top Verified Businesses in ${cityObj.name}`}
              </span>
            </h2>
          </div>

          {businesses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {businesses.map((b) => (
                <BusinessCard key={b.id} business={b} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
              <Sparkles className="w-10 h-10 text-blue-500 mx-auto" />
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                Be the First Listed {catObj ? catObj.name : 'Business'} in {cityObj.name}!
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Do you operate in {cityObj.name}, {cityObj.state}? List your business directly with no login and start receiving customer calls &amp; WhatsApp enquiries immediately.
              </p>
              <div className="pt-1 flex flex-wrap justify-center gap-3">
                <Link
                  href={`/local-biz/add-business?city=${encodeURIComponent(cityObj.name)}`}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-sm"
                >
                  + Add {cityObj.name} Business Free
                </Link>
                {catObj && (
                  <Link
                    href={`/local-biz/in/${cityObj.slug}`}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
                  >
                    View All {cityObj.name} Categories
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Rapid Multi-Quote Banner prefilled with City */}
        <MultiQuoteBanner defaultCategory={catObj?.name} defaultCity={cityObj.name} />

        {/* Nearby Cities in Same State + Cross-Vertical Groups CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sameStateCities.length > 0 && (
            <div className="rounded-3xl bg-white dark:bg-slate-900 p-6 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                Nearby Cities in {cityObj.state}
              </h3>
              <div className="flex flex-wrap gap-2">
                {sameStateCities.map((nc) => (
                  <Link
                    key={nc.id}
                    href={`/local-biz/in/${nc.slug}`}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
                  >
                    {nc.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-3xl p-6 bg-gradient-to-r from-emerald-600/10 via-teal-600/10 to-amber-500/10 border border-emerald-500/20 flex flex-col justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                JoinGroupLinks Community Hub
              </span>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Explore {cityObj.name} WhatsApp, Arattai &amp; Telegram Groups
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Join verified local job alerts, trade, study &amp; neighborhood community groups in {cityObj.name}.
              </p>
            </div>
            <Link
              href={`/groups?q=${encodeURIComponent(cityObj.name)}`}
              className="w-fit inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm transition-colors"
            >
              <span>Browse {cityObj.name} Groups</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <LocalBizFooter />
    </div>
  );
}
