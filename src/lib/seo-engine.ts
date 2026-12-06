import { Group } from '@/lib/types';

export interface LanguageTaxonomy {
  slug: string;
  name: string;
  nativeName: string;
  primaryKeyword: string;
}

export const SUPPORTED_LANGUAGES: LanguageTaxonomy[] = [
  { slug: 'tamil', name: 'Tamil', nativeName: 'தமிழ்', primaryKeyword: 'Tamil WhatsApp Group Links' },
  { slug: 'english', name: 'English', nativeName: 'English', primaryKeyword: 'English WhatsApp Group Links' },
  { slug: 'hindi', name: 'Hindi', nativeName: 'हिन्दी', primaryKeyword: 'Hindi WhatsApp Group Links' },
  { slug: 'assamese', name: 'Assamese', nativeName: 'অসমীয়া', primaryKeyword: 'Assamese WhatsApp Group Links' },
  { slug: 'bengali', name: 'Bengali', nativeName: 'বাংলা', primaryKeyword: 'Bengali WhatsApp Group Links' },
  { slug: 'gujarati', name: 'Gujarati', nativeName: 'ગુજરાતી', primaryKeyword: 'Gujarati WhatsApp Group Links' },
  { slug: 'kannada', name: 'Kannada', nativeName: 'ಕನ್ನಡ', primaryKeyword: 'Kannada WhatsApp Group Links' },
  { slug: 'kashmiri', name: 'Kashmiri', nativeName: 'کٲشُر', primaryKeyword: 'Kashmiri WhatsApp Group Links' },
  { slug: 'konkani', name: 'Konkani', nativeName: 'कोंकणी', primaryKeyword: 'Konkani WhatsApp Group Links' },
  { slug: 'malayalam', name: 'Malayalam', nativeName: 'മലയാളം', primaryKeyword: 'Malayalam WhatsApp Group Links' },
  { slug: 'marathi', name: 'Marathi', nativeName: 'मराठी', primaryKeyword: 'Marathi WhatsApp Group Links' },
  { slug: 'nepali', name: 'Nepali', nativeName: 'नेपाली', primaryKeyword: 'Nepali WhatsApp Group Links' },
  { slug: 'odia', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', primaryKeyword: 'Odia WhatsApp Group Links' },
  { slug: 'punjabi', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', primaryKeyword: 'Punjabi WhatsApp Group Links' },
  { slug: 'sanskrit', name: 'Sanskrit', nativeName: 'संस्कृतम्', primaryKeyword: 'Sanskrit Learning WhatsApp Group Links' },
  { slug: 'telugu', name: 'Telugu', nativeName: 'తెలుగు', primaryKeyword: 'Telugu WhatsApp Group Links' },
  { slug: 'urdu', name: 'Urdu', nativeName: 'اردو', primaryKeyword: 'Urdu WhatsApp Group Links' },
];

export const PRIORITY_90_DAY_CLUSTERS = [
  { priority: 1, keyword: 'WhatsApp group links', path: '/whatsapp' },
  { priority: 2, keyword: 'Tamil WhatsApp group links', path: '/india/tamil' },
  { priority: 3, keyword: 'Jobs WhatsApp group links', path: '/india/tamil/jobs' },
  { priority: 4, keyword: 'Education WhatsApp groups', path: '/india/tamil/education' },
  { priority: 5, keyword: 'Business WhatsApp groups', path: '/india/tamil/business' },
  { priority: 6, keyword: 'Study WhatsApp groups', path: '/india/english/education' },
  { priority: 7, keyword: 'Technology WhatsApp groups', path: '/india/tamil/technology' },
  { priority: 8, keyword: 'Gaming WhatsApp groups', path: '/india/tamil/gaming' },
  { priority: 9, keyword: 'Country-specific group links', path: '/groups/india' },
  { priority: 10, keyword: 'WhatsApp group links by language', path: '/india' },
];

export const ALLOWED_INVITE_DOMAINS = [
  'chat.whatsapp.com',
  'whatsapp.com',
  'wa.me',
  't.me',
  'telegram.me',
  'arattai.in',
  'discord.gg',
  'discord.com',
  'facebook.com',
  'fb.com',
  'instagram.com',
  'ig.me',
  'youtube.com',
  'youtu.be',
  'x.com',
  'twitter.com',
];

/**
 * Validates that a community invite URL points to a recognized messaging platform
 * and is well-formed (Broken Link & Anti-Spam Pre-Check).
 */
export function validateGroupInviteUrl(rawUrl: string): { valid: boolean; reason?: string } {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { valid: false, reason: 'Invite URL must start with https://' };
    }
    const hostname = parsed.hostname.toLowerCase().replace(/^www\./, '');
    const isKnownHost = ALLOWED_INVITE_DOMAINS.some(
      (domain) => hostname === domain || hostname.endsWith(`.${domain}`)
    );
    if (!isKnownHost) {
      return {
        valid: false,
        reason: 'Please enter a valid WhatsApp, Telegram, Arattai, Discord, Instagram, or Facebook invite link.',
      };
    }
    return { valid: true };
  } catch {
    return { valid: false, reason: 'Invalid URL format. Example: https://chat.whatsapp.com/...' };
  }
}

/**
 * Minimum number of active, approved groups required before a programmatic
 * city/language/category intersection is eligible for search indexation.
 */
export const MIN_INDEXABLE_GROUPS = 5;

/**
 * Indexation Manager: Prevents Google scaled content abuse / thin doorway penalties.
 * Only allows search engines to index programmatic landing pages that meet the listing
 * threshold (or populated root country/flagship hubs). Empty/thin slices stay noindex, follow.
 */
export function getIndexationRobots(matchingCount: number = 0, isRootHub: boolean = false) {
  const shouldIndex =
    (isRootHub && matchingCount > 0) || matchingCount >= MIN_INDEXABLE_GROUPS;

  return {
    index: shouldIndex,
    follow: true,
    googleBot: {
      index: shouldIndex,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large' as const,
    },
  };
}

/**
 * Computes real, dynamic aggregate metrics for a list of matched groups
 * so programmatic hubs render unique data instead of static boilerplate counts.
 */
export function computeGroupAggregates(groups: Group[]) {
  const totalGroups = groups.length;
  const totalMembers = groups.reduce((acc, g) => acc + Math.max(0, g.memberCount || 0), 0);

  const platformCounts = new Map<string, number>();
  let latestTimestamp = 0;

  for (const g of groups) {
    const label = g.platform.charAt(0).toUpperCase() + g.platform.slice(1);
    platformCounts.set(label, (platformCounts.get(label) || 0) + 1);
    const ts = Date.parse(g.lastChecked || g.updatedAt || '');
    if (!Number.isNaN(ts) && ts > latestTimestamp) {
      latestTimestamp = ts;
    }
  }

  const sortedPlatforms = Array.from(platformCounts.entries()).sort((a, b) => b[1] - a[1]);
  const topPlatform = sortedPlatforms[0]?.[0] || 'WhatsApp';
  const topPlatformCount = sortedPlatforms[0]?.[1] || 0;
  const platformSummary =
    sortedPlatforms.length > 0
      ? sortedPlatforms
          .slice(0, 4)
          .map(([name, count]) => `${count} ${name}`)
          .join(', ')
      : '0 verified listings';

  const latestVerifiedLabel =
    latestTimestamp > 0
      ? new Date(latestTimestamp).toLocaleDateString('en-IN', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      : 'Dec 2026';

  return {
    totalGroups,
    totalMembers,
    topPlatform,
    topPlatformCount,
    platformSummary,
    latestVerifiedLabel,
  };
}

/**
 * Automated SEO Metadata Mapper for Programmatic Geo/Language/Category Landing Pages
 */
export function buildProgrammaticSeoMeta(opts: {
  siteUrl: string;
  canonicalPath: string;
  countryName: string;
  stateName?: string;
  cityName?: string;
  languageName?: string;
  categoryName?: string;
  matchingCount: number;
  isRootHub?: boolean;
}) {
  const {
    siteUrl,
    canonicalPath,
    countryName,
    stateName,
    cityName,
    languageName,
    categoryName,
    matchingCount,
    isRootHub,
  } = opts;

  const locationParts = [cityName, stateName, countryName].filter(Boolean);
  const locationLabel = locationParts.join(', ');
  const langLabel = languageName ? `${languageName} ` : '';
  const catLabel = categoryName ? `${categoryName} ` : '';

  const title = `${langLabel}${catLabel}WhatsApp, Arattai & Telegram Groups in ${locationLabel}`;
  const description =
    matchingCount > 0
      ? `Browse ${matchingCount} checked ${langLabel.toLowerCase()}${catLabel.toLowerCase()}WhatsApp, Arattai, Telegram & community group links in ${locationLabel}. Direct invites, zero spam.`
      : `Explore ${langLabel.toLowerCase()}${catLabel.toLowerCase()}online communities in ${locationLabel} on JoinGroupLinks.in. Submit a verified group link free.`;

  const keywords = [
    `${langLabel}${catLabel}WhatsApp group links`,
    `${locationLabel} ${catLabel}groups`,
    `${langLabel}Telegram channels`,
    `${catLabel}community links ${countryName}`,
    'active group invite links',
  ].map((k) => k.trim());

  const computedRoot =
    isRootHub ?? (!stateName && !cityName && !categoryName && !languageName);

  return {
    title,
    description,
    keywords,
    canonical: `${siteUrl}${canonicalPath}`,
    robots: getIndexationRobots(matchingCount, computedRoot),
  };
}

/**
 * Generates Schema.org ItemList JSON-LD for Directory Pages
 */
export function buildGroupItemListSchema(siteUrl: string, name: string, groups: Group[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: groups.length,
    itemListElement: groups.slice(0, 15).map((g, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: g.name,
      url: `${siteUrl}/group/${g.slug}`,
      description: g.description,
    })),
  };
}
