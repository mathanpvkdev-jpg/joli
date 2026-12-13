import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseUnit } from '@/components/AdSenseUnit';
import { GroupCard } from '@/components/GroupCard';
import { SAFE_COUNTRIES } from '@/lib/data';
import { GroupStore } from '@/lib/groups/store';
import {
  buildGroupItemListSchema,
  computeGroupAggregates,
  getIndexationRobots,
  MIN_INDEXABLE_GROUPS,
} from '@/lib/seo-engine';
import { filterHealthyGroupsByGeo, resolveGeoPathSegments } from '@/lib/geo-directory-helpers';
import { getTnLocalProfile, TN_LOCAL_PROFILES } from '@/lib/tamil-local-seo';
import { ChevronRight, Globe, HelpCircle, MapPin, ShieldCheck, Users } from 'lucide-react';

export const revalidate = 86400;

interface TamilPageProps {
  params: Promise<{
    params?: string[];
  }>;
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');

export async function generateMetadata({ params }: TamilPageProps): Promise<Metadata> {
  const resolved = await params;
  const sub = resolved.params || [];
  const fullSegments = ['tamil-nadu', ...sub];
  const parsed = resolveGeoPathSegments('india', fullSegments);

  if (!parsed) {
    return { title: 'தமிழ்நாடு வாட்ஸ்அப் குழுக்கள் | JoinGroupLinks.in', robots: { index: false, follow: true } };
  }

  const allGroups = await GroupStore.getGroups();
  const matching = filterHealthyGroupsByGeo(allGroups, parsed);
  const slugKey = parsed.citySlug || 'tamil-nadu';
  const profile = getTnLocalProfile(slugKey) || TN_LOCAL_PROFILES['tamil-nadu'];

  const taPath = sub.length > 0 ? `/ta/india/tamil-nadu/${sub.join('/')}` : '/ta/india/tamil-nadu';
  const enPath = sub.length > 0 ? `/india/tamil-nadu/${sub.join('/')}` : '/india/tamil-nadu';

  return {
    title: profile.taTitle,
    description: profile.taDescription,
    keywords: profile.taKeywords,
    robots: getIndexationRobots(matching.length, false),
    alternates: {
      canonical: `${siteUrl}${taPath}`,
      languages: {
        'ta-IN': `${siteUrl}${taPath}`,
        'en-IN': `${siteUrl}${enPath}`,
      },
    },
    openGraph: {
      title: profile.taTitle,
      description: profile.taDescription,
      url: `${siteUrl}${taPath}`,
      locale: 'ta_IN',
      type: 'website',
    },
  };
}

export default async function TamilNaduNativePage({ params }: TamilPageProps) {
  const resolved = await params;
  const sub = resolved.params || [];
  const fullSegments = ['tamil-nadu', ...sub];
  const parsed = resolveGeoPathSegments('india', fullSegments);

  if (!parsed) notFound();

  const allGroups = await GroupStore.getGroups();
  const matchingGroups = filterHealthyGroupsByGeo(allGroups, parsed);
  const stats = computeGroupAggregates(matchingGroups);

  const slugKey = parsed.citySlug || 'tamil-nadu';
  const profile = getTnLocalProfile(slugKey) || TN_LOCAL_PROFILES['tamil-nadu'];
  const taPath = sub.length > 0 ? `/ta/india/tamil-nadu/${sub.join('/')}` : '/ta/india/tamil-nadu';
  const enPath = sub.length > 0 ? `/india/tamil-nadu/${sub.join('/')}` : '/india/tamil-nadu';

  const tnCities = SAFE_COUNTRIES.find((c) => c.slug === 'india')?.states.find((s) => s.slug === 'tamil-nadu')?.cities || [];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'முகப்பு', item: `${siteUrl}/` },
      { '@type': 'ListItem', position: 2, name: 'தமிழ்நாடு', item: `${siteUrl}/ta/india/tamil-nadu` },
      ...(parsed.cityName
        ? [{ '@type': 'ListItem', position: 3, name: profile.taName, item: `${siteUrl}${taPath}` }]
        : []),
    ],
  };

  const itemListSchema =
    matchingGroups.length > 0
      ? buildGroupItemListSchema(siteUrl, profile.taH1, matchingGroups)
      : null;

  const faqSchema =
    profile.taFaqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: profile.taFaqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        }
      : null;

  return (
    <div lang="ta" className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {itemListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 flex-grow space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Link href="/" className="hover:text-emerald-500">முகப்பு</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/ta/india/tamil-nadu" className="hover:text-emerald-500">தமிழ்நாடு</Link>
            {parsed.cityName && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">{profile.taName}</span>
              </>
            )}
          </nav>

          <Link
            href={enPath}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5 text-emerald-500" />
            <span>English Version</span>
          </Link>
        </div>

        {/* Hero Summary in Pure Tamil */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 space-y-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
              <MapPin className="w-3.5 h-3.5" />
              <span>தமிழ்நாடு · {profile.taName}</span>
            </span>
            {matchingGroups.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>{stats.totalGroups} சரிபார்க்கப்பட்ட குழுக்கள்</span>
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {profile.taH1}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {profile.taLocalContext}
          </p>

          {matchingGroups.length > 0 ? (
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              தற்போது {stats.totalGroups} செயலில் உள்ள குழுக்கள் ({stats.totalMembers.toLocaleString()}+ உறுப்பினர்கள் · கடைசி சரிபார்ப்பு: {stats.latestVerifiedLabel}).
            </p>
          ) : (
            <p className="text-xs text-slate-500">
              குறைந்தபட்சம் {MIN_INDEXABLE_GROUPS} சரிபார்க்கப்பட்ட குழுக்கள் சேர்க்கப்படும் வரை இந்தப் பகுதி தேடுபொறி அட்டவணைப்படுத்தலில் (noindex) காத்திருக்கும்.
            </p>
          )}
        </section>

        {matchingGroups.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <Users className="w-10 h-10 text-slate-400 mx-auto" />
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-200">
              {profile.taName} பகுதிக்கான புதிய குழுக்களைச் சேர்க்கவும்
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              நீங்கள் ஒரு தமிழ் வாட்ஸ்அப் அல்லது டெலிகிராம் குழு நிர்வாகியா? உங்கள் அழைப்பு இணைப்பை இலவசமாகச் சமர்ப்பிக்கவும்.
            </p>
            <Link
              href="/submit-group"
              className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
            >
              + இலவசமாக குழுவைச் சேர்க்கவும்
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {matchingGroups.map((group) => (
              <GroupCard key={group.id} group={group} />
            ))}
          </div>
        )}

        {matchingGroups.length >= 3 && <AdSenseUnit slotKey="betweenSections" />}

        {/* Tamil District Switcher */}
        <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            தமிழ்நாடு மாவட்ட &amp; தொழில் நகரக் குழுக்கள்
          </h2>
          <div className="flex flex-wrap gap-2">
            {tnCities.map((ct) => {
              const p = getTnLocalProfile(ct.slug);
              return (
                <Link
                  key={ct.slug}
                  href={`/ta/india/tamil-nadu/${ct.slug}`}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                    parsed.citySlug === ct.slug
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                  }`}
                >
                  {p ? p.taName : ct.name}
                </Link>
              );
            })}
          </div>
        </section>

        {/* Tamil FAQs */}
        {profile.taFaqs.length > 0 && (
          <section className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-500" />
              <span>அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQ)</span>
            </h2>
            <div className="space-y-3">
              {profile.taFaqs.map((f, i) => (
                <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{f.q}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
