import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseUnit } from '@/components/AdSenseUnit';
import { GroupCard } from '@/components/GroupCard';
import { CATEGORIES } from '@/lib/data';
import { GroupStore } from '@/lib/groups/store';
import {
  SUPPORTED_LANGUAGES,
  buildGroupItemListSchema,
  computeGroupAggregates,
  MIN_INDEXABLE_GROUPS,
} from '@/lib/seo-engine';
import {
  buildGeoCanonicalPath,
  buildLocalizedGeoFaqs,
  filterHealthyGroupsByGeo,
  resolveGeoPathSegments,
} from '@/lib/geo-directory-helpers';
import { getTnLocalProfile } from '@/lib/tamil-local-seo';
import { MapPin, Globe, ChevronRight, Users, Languages, Tag, HelpCircle, ShieldCheck, Building2 } from 'lucide-react';

interface GeoDirectoryPageViewProps {
  countrySlug: string;
  paramArray: string[];
  preferIndiaRoot: boolean;
}

const CROSS_LINK_CATEGORY_SLUGS = ['jobs', 'education', 'technology', 'programming', 'home-services', 'bni-networking'];

export async function GeoDirectoryPageView({
  countrySlug,
  paramArray,
  preferIndiaRoot,
}: GeoDirectoryPageViewProps) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';
  const parsed = resolveGeoPathSegments(countrySlug, paramArray);
  if (!parsed) notFound();

  const allGroups = await GroupStore.getGroups();
  const matchingGroups = filterHealthyGroupsByGeo(allGroups, parsed);
  const stats = computeGroupAggregates(matchingGroups);
  const isMonetizableHub = matchingGroups.length >= 3;

  const {
    countryObj,
    stateSlug,
    stateName,
    citySlug,
    cityName,
    languageSlug,
    languageName,
    categorySlug,
    categoryName,
  } = parsed;

  const baseRoot = preferIndiaRoot && countryObj.slug === 'india' ? '/india' : `/groups/${countryObj.slug}`;
  const displayLocation = [cityName, stateName, countryObj.name].filter(Boolean).join(', ');
  const langPrefix = languageName ? `${languageName} ` : '';
  const catHeading = categoryName || 'WhatsApp, Arattai & Telegram Groups';

  // JSON-LD Breadcrumbs (matches canonical route hierarchy)
  const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: countryObj.name, item: `${siteUrl}${baseRoot}` },
  ];

  if (languageName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: languageName,
      item: `${siteUrl}${baseRoot}/${languageSlug}`,
    });
  }
  if (stateName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: stateName,
      item: `${siteUrl}${baseRoot}/${stateSlug}`,
    });
  }
  if (cityName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: cityName,
      item: `${siteUrl}${baseRoot}/${stateSlug}/${citySlug}`,
    });
  }
  if (categoryName) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: categoryName,
      item: `${siteUrl}${buildGeoCanonicalPath(countrySlug, paramArray, preferIndiaRoot)}`,
    });
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  const itemListSchema =
    matchingGroups.length > 0
      ? buildGroupItemListSchema(siteUrl, `${langPrefix}${catHeading} in ${displayLocation}`, matchingGroups)
      : null;

  const faqs = buildLocalizedGeoFaqs({ displayLocation, catHeading, matchingGroups });
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  // Contextual Cross-Linking Silos:
  // 1) Sibling categories inside this exact city/state
  const cityCategoryCrossLinks = CATEGORIES.filter((c) => CROSS_LINK_CATEGORY_SLUGS.includes(c.slug))
    .filter((c) => c.slug !== categorySlug)
    .slice(0, 6)
    .map((c) => ({
      label: cityName ? `${cityName} ${c.name}` : stateName ? `${stateName} ${c.name}` : c.name,
      href:
        stateSlug && citySlug
          ? `${baseRoot}/${stateSlug}/${citySlug}/${c.slug}`
          : languageSlug
          ? `${baseRoot}/${languageSlug}/${c.slug}`
          : `${baseRoot}/${c.slug}`,
    }));

  // 2) Neighboring cities in the same state (preserving category if set)
  const stateObj = stateSlug ? countryObj.states.find((s) => s.slug === stateSlug) : undefined;
  const neighboringCities = stateObj
    ? stateObj.cities
        .filter((ci) => ci.slug !== citySlug)
        .slice(0, 6)
        .map((ci) => ({
          label: categoryName ? `${ci.name} ${categoryName}` : `${ci.name} Groups`,
          href: categorySlug
            ? `${baseRoot}/${stateObj.slug}/${ci.slug}/${categorySlug}`
            : `${baseRoot}/${stateObj.slug}/${ci.slug}`,
        }))
    : [];

  const tnProfile =
    stateSlug === 'tamil-nadu' && !categorySlug && !languageSlug
      ? getTnLocalProfile(citySlug || 'tamil-nadu')
      : null;
  const taRouteHref = tnProfile
    ? citySlug
      ? `/ta/india/tamil-nadu/${citySlug}`
      : '/ta/india/tamil-nadu'
    : null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {itemListSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
        />
      )}
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-6 flex-grow space-y-6">
        {/* Dynamic Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500 font-medium">
          <Link href="/" className="hover:text-emerald-500">Home</Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href={baseRoot} className="hover:text-emerald-500">
            {countryObj.flag} {countryObj.name}
          </Link>
          {languageName && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href={`${baseRoot}/${languageSlug}`} className="hover:text-emerald-500">
                {languageName}
              </Link>
            </>
          )}
          {stateName && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href={`${baseRoot}/${stateSlug}`} className="hover:text-emerald-500">
                {stateName}
              </Link>
            </>
          )}
          {cityName && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href={`${baseRoot}/${stateSlug}/${citySlug}`} className="hover:text-emerald-500">
                {cityName}
              </Link>
            </>
          )}
          {categoryName && (
            <>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">{categoryName}</span>
            </>
          )}
        </nav>

        {/* Page Header Title with Dynamic Database Aggregates (Zero Boilerplate) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 space-y-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              <MapPin className="w-3.5 h-3.5" />
              <span>{displayLocation}{languageName ? ` · ${languageName}` : ''}</span>
            </span>
            {matchingGroups.length > 0 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>{stats.totalGroups} Checked · Verified {stats.latestVerifiedLabel}</span>
              </span>
            )}
            {taRouteHref && (
              <Link
                href={taRouteHref}
                className="ml-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>தமிழ் பதிப்பு (Tamil)</span>
              </Link>
            )}
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {langPrefix}{cityName || stateName || countryObj.name} {catHeading}
          </h1>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {matchingGroups.length > 0 ? (
              <>
                Currently tracking <strong>{stats.totalGroups}</strong> checked community {stats.totalGroups === 1 ? 'listing' : 'listings'} in{' '}
                <strong>{displayLocation}</strong> with{' '}
                <strong>{stats.totalMembers.toLocaleString()}+</strong> combined members ({stats.platformSummary}), last verified{' '}
                <strong>{stats.latestVerifiedLabel}</strong>.
              </>
            ) : (
              <>
                No checked community listings match <strong>{langPrefix}{displayLocation}</strong> yet. To maintain index quality, hubs with fewer than {MIN_INDEXABLE_GROUPS} verified groups stay non-indexed until active communities are submitted and approved.
              </>
            )}
          </p>

          {tnProfile && (
            <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
              <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Local Corridors &amp; Industry Brief: {tnProfile.enCorridors}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {tnProfile.enIndustrySummary}{' '}
                <strong className="text-amber-700 dark:text-amber-300">Safety Tip:</strong> {tnProfile.enAntiScamTip}
              </p>
            </div>
          )}
        </div>

        {/* Layout Grid (Main Content + Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-6">
            {matchingGroups.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <Users className="w-10 h-10 text-slate-400 mx-auto" />
                <h2 className="text-base font-bold text-slate-800 dark:text-slate-200">
                  No active groups listed yet for {langPrefix}{displayLocation}
                </h2>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Are you an admin of a {langPrefix.toLowerCase()}{catHeading.toLowerCase()} group? Submit your invite link free for verification.
                </p>
                <Link
                  href="/submit-group"
                  className="inline-block px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors shadow-sm"
                >
                  + Add Your Group Directly (Free)
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {matchingGroups.map((group) => (
                  <GroupCard key={group.id} group={group} />
                ))}
              </div>
            )}

            {/* Policy-Safe AdSense Multiplex Unit (Suppressed on thin < 3 pages) */}
            {isMonetizableHub && <AdSenseUnit slotKey="betweenSections" />}

            {/* Data-Driven Localized FAQs */}
            <section className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-emerald-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Frequently Asked Questions — {displayLocation}
                </h2>
              </div>
              <div className="space-y-3">
                {faqs.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5"
                  >
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{f.q}</h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Contextual Cross-Linking Silos */}
            <section className="p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
              {cityCategoryCrossLinks.length > 0 && (
                <div className="space-y-2">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Tag className="w-4 h-4 text-blue-600" />
                    <span>Related Categories in {cityName || stateName || countryObj.name}</span>
                  </h2>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {cityCategoryCrossLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold border bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-500 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {neighboringCities.length > 0 && (
                <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span>Explore Neighboring Cities in {stateName}</span>
                  </h2>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {neighboringCities.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold border bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Languages className="w-4 h-4 text-emerald-600" />
                  <span>Browse {countryObj.name} Groups by Language</span>
                </h2>
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUPPORTED_LANGUAGES.slice(0, 10).map((lang) => (
                    <Link
                      key={lang.slug}
                      href={`${baseRoot}/${lang.slug}`}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                        languageSlug === lang.slug
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-500'
                      }`}
                    >
                      {lang.name} ({lang.nativeName})
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <h3 className="text-sm font-black text-slate-900 dark:text-white flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-emerald-500" />
                <span>Add Your {langPrefix}Group</span>
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Own an active {langPrefix.toLowerCase()}WhatsApp, Arattai, or Telegram community in {displayLocation}? Submit it free.
              </p>
              <Link
                href="/submit-group"
                className="block w-full py-2.5 text-center rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors"
              >
                + Add Group Free (No Login)
              </Link>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <h3 className="font-black text-slate-900 dark:text-white">Related Guides</h3>
              <ul className="space-y-1.5 text-emerald-700 dark:text-emerald-400 font-semibold">
                <li><Link href="/whatsapp-group-links-2027" className="hover:underline">2027 WhatsApp Group Links Hub</Link></li>
                <li><Link href="/whatsapp-group-safety-tips" className="hover:underline">WhatsApp Group Safety &amp; Privacy Tips</Link></li>
                <li><Link href="/tamil-nadu-whatsapp-groups" className="hover:underline">Tamil Nadu Community Guide</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
