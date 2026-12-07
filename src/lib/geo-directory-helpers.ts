import { Metadata } from 'next';
import { SAFE_COUNTRIES, CATEGORIES } from '@/lib/data';
import { Group } from '@/lib/types';
import { GroupStore } from '@/lib/groups/store';
import {
  SUPPORTED_LANGUAGES,
  buildProgrammaticSeoMeta,
  computeGroupAggregates,
  validateGroupInviteUrl,
} from '@/lib/seo-engine';
import { isGroupActiveWithin6Months } from '@/lib/group-retention';

export interface ParsedGeoSegments {
  countryObj: (typeof SAFE_COUNTRIES)[number];
  stateSlug: string;
  stateName: string;
  citySlug: string;
  cityName: string;
  languageSlug: string;
  languageName: string;
  categorySlug: string;
  categoryName: string;
}

export function resolveGeoPathSegments(
  countrySlug: string,
  paramArray: string[]
): ParsedGeoSegments | null {
  const countryObj = SAFE_COUNTRIES.find((c) => c.slug === countrySlug);
  if (!countryObj) return null;

  let stateSlug = '';
  let stateName = '';
  let citySlug = '';
  let cityName = '';
  let languageSlug = '';
  let languageName = '';
  let categorySlug = '';
  let categoryName = '';

  if (paramArray.length === 1) {
    const seg = paramArray[0].toLowerCase();
    const langMatch = SUPPORTED_LANGUAGES.find((l) => l.slug === seg);
    const stateMatch = countryObj.states.find((s) => s.slug === seg);
    const catMatch = CATEGORIES.find((cat) => cat.slug === seg);

    if (langMatch) {
      languageSlug = langMatch.slug;
      languageName = langMatch.name;
    } else if (stateMatch) {
      stateSlug = stateMatch.slug;
      stateName = stateMatch.name;
    } else if (catMatch) {
      categorySlug = catMatch.slug;
      categoryName = catMatch.name;
    }
  } else if (paramArray.length === 2) {
    const seg0 = paramArray[0].toLowerCase();
    const seg1 = paramArray[1].toLowerCase();

    const langMatch = SUPPORTED_LANGUAGES.find((l) => l.slug === seg0);
    const stateMatch = countryObj.states.find((s) => s.slug === seg0);
    const catMatch = CATEGORIES.find((cat) => cat.slug === seg1);

    if (langMatch) {
      languageSlug = langMatch.slug;
      languageName = langMatch.name;
      if (catMatch) {
        categorySlug = catMatch.slug;
        categoryName = catMatch.name;
      }
    } else if (stateMatch) {
      stateSlug = stateMatch.slug;
      stateName = stateMatch.name;
      const cityMatch = stateMatch.cities.find((ci) => ci.slug === seg1);
      if (cityMatch) {
        citySlug = cityMatch.slug;
        cityName = cityMatch.name;
      } else if (catMatch) {
        categorySlug = catMatch.slug;
        categoryName = catMatch.name;
      }
    }
  } else if (paramArray.length >= 3) {
    const seg0 = paramArray[0].toLowerCase();
    const seg1 = paramArray[1].toLowerCase();
    const seg2 = paramArray[2].toLowerCase();

    const stateMatch = countryObj.states.find((s) => s.slug === seg0);
    if (stateMatch) {
      stateSlug = stateMatch.slug;
      stateName = stateMatch.name;
      const cityMatch = stateMatch.cities.find((ci) => ci.slug === seg1);
      if (cityMatch) {
        citySlug = cityMatch.slug;
        cityName = cityMatch.name;
      }
      const catMatch = CATEGORIES.find((cat) => cat.slug === seg2);
      if (catMatch) {
        categorySlug = catMatch.slug;
        categoryName = catMatch.name;
      }
    }
  }

  return {
    countryObj,
    stateSlug,
    stateName,
    citySlug,
    cityName,
    languageSlug,
    languageName,
    categorySlug,
    categoryName,
  };
}

export function filterHealthyGroupsByGeo(
  groups: Group[],
  resolved: ParsedGeoSegments
): Group[] {
  return groups.filter((g) => {
    // Link-health & UGC moderation gate: exclude unapproved, heavily-reported, or invalid domain links
    if (g.status !== 'approved') return false;
    if ((g.reportsCount || 0) >= 3) return false;
    if (!isGroupActiveWithin6Months(g)) return false;
    if (!validateGroupInviteUrl(g.inviteUrl || '').valid) return false;

    if (g.country.toLowerCase() !== resolved.countryObj.name.toLowerCase()) return false;
    if (resolved.stateName && (g.state || '').toLowerCase() !== resolved.stateName.toLowerCase()) {
      return false;
    }
    if (resolved.cityName && (g.city || '').toLowerCase() !== resolved.cityName.toLowerCase()) {
      return false;
    }
    if (resolved.languageName) {
      const langLower = resolved.languageName.toLowerCase();
      const groupLang = (g.language || '').toLowerCase();
      const searchCorpus = `${g.name} ${g.description}`.toLowerCase();
      if (!groupLang.includes(langLower) && !searchCorpus.includes(langLower)) return false;
    }
    if (resolved.categoryName) {
      const catLower = resolved.categoryName.toLowerCase();
      const groupCat = (g.category || '').toLowerCase();
      const matchesCat =
        groupCat.includes(catLower) ||
        (catLower === 'jobs & careers' && groupCat.includes('job')) ||
        (catLower === 'education' && (groupCat.includes('education') || groupCat.includes('study'))) ||
        (catLower === 'bni & networking' && groupCat.includes('business'));
      if (!matchesCat) return false;
    }
    return true;
  });
}

export function buildGeoCanonicalPath(
  countrySlug: string,
  paramArray: string[],
  preferIndiaRoot: boolean
): string {
  if (preferIndiaRoot && countrySlug === 'india') {
    return paramArray.length > 0 ? `/india/${paramArray.join('/')}` : '/india';
  }
  return paramArray.length > 0
    ? `/groups/${countrySlug}/${paramArray.join('/')}`
    : `/groups/${countrySlug}`;
}

export async function generateGeoDirectoryMetadata(
  countrySlug: string,
  paramArray: string[],
  preferIndiaRoot: boolean
): Promise<Metadata> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';
  const parsed = resolveGeoPathSegments(countrySlug, paramArray);
  if (!parsed) return { title: 'Groups Directory | JoinGroupLinks.in' };

  const allGroups = await GroupStore.getGroups();
  const matchingGroups = filterHealthyGroupsByGeo(allGroups, parsed);

  const canonicalPath = buildGeoCanonicalPath(countrySlug, paramArray, preferIndiaRoot);
  const seo = buildProgrammaticSeoMeta({
    siteUrl,
    canonicalPath,
    countryName: parsed.countryObj.name,
    stateName: parsed.stateName,
    cityName: parsed.cityName,
    languageName: parsed.languageName,
    categoryName: parsed.categoryName,
    matchingCount: matchingGroups.length,
    isRootHub: !parsed.stateName && !parsed.cityName && !parsed.categoryName && !parsed.languageName,
  });

  // Bilingual hreflang linking for Tamil Nadu state & city hubs
  const isTamilNaduRoute = parsed.stateSlug === 'tamil-nadu' && !parsed.categorySlug && !parsed.languageSlug;
  const languagesAlt = isTamilNaduRoute
    ? {
        'en-IN': `${siteUrl}/india/${paramArray.join('/')}`,
        'ta-IN': `${siteUrl}/ta/india/${paramArray.join('/')}`,
      }
    : undefined;

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    robots: seo.robots,
    alternates: {
      canonical: seo.canonical,
      languages: languagesAlt,
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: seo.canonical,
      type: 'website',
    },
  };
}

export function buildLocalizedGeoFaqs(opts: {
  displayLocation: string;
  catHeading: string;
  matchingGroups: Group[];
}) {
  const { displayLocation, catHeading, matchingGroups } = opts;
  const stats = computeGroupAggregates(matchingGroups);

  if (matchingGroups.length === 0) {
    return [
      {
        q: `Are there verified ${catHeading.toLowerCase()} listings in ${displayLocation} right now?`,
        a: `No checked public listings match ${displayLocation} at this moment. Administrators of active communities can submit an official invite URL free on JoinGroupLinks.in.`,
      },
      {
        q: `How does JoinGroupLinks.in prevent thin or broken group pages in ${displayLocation}?`,
        a: `Directory slices with fewer than 5 verified groups remain set to noindex until enough checked, domain-validated listings qualify for public search indexing.`,
      },
    ];
  }

  return [
    {
      q: `How many verified ${catHeading.toLowerCase()} are currently tracked in ${displayLocation}?`,
      a: `JoinGroupLinks.in currently tracks ${stats.totalGroups} checked ${stats.totalGroups === 1 ? 'listing' : 'listings'} in ${displayLocation} representing roughly ${stats.totalMembers.toLocaleString()}+ total members, last verified ${stats.latestVerifiedLabel}.`,
    },
    {
      q: `Which messaging platforms host the most communities in ${displayLocation}?`,
      a: `Among current verified listings for ${displayLocation}, ${stats.topPlatform} leads with ${stats.topPlatformCount} active group${stats.topPlatformCount === 1 ? '' : 's'} (platform mix: ${stats.platformSummary}).`,
    },
    {
      q: `Are invite links in ${displayLocation} free and safe to join?`,
      a: `Every listing passes invite-domain validation and links out with ugc nofollow attributes. Never share bank OTPs, passwords, or registration fees inside any public chat.`,
    },
  ];
}
