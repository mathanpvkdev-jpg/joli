import { SAFE_COUNTRIES, CATEGORIES, INITIAL_GROUPS, BLOG_POSTS } from '@/lib/data';
import { SEED_BUSINESSES, SEED_CITIES, SEED_CATEGORIES } from '@/lib/local-biz/seed-data';
import { SUPPORTED_LANGUAGES, MIN_INDEXABLE_GROUPS, validateGroupInviteUrl } from '@/lib/seo-engine';
import { getSixMonthsAgoDate, isGroupActiveWithin6Months } from '@/lib/group-retention';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

export interface SitemapEntry {
  url: string;
  lastModified: Date;
  changeFrequency: 'daily' | 'weekly' | 'monthly';
  priority: number;
}

const SITEMAP_CACHE_TTL_MS = 10 * 60 * 1000;
let cachedSitemapData: Awaited<ReturnType<typeof computeSegmentedSitemapData>> | null = null;
let cachedSitemapExpiresAt = 0;

export async function buildSegmentedSitemapData() {
  if (cachedSitemapData && Date.now() < cachedSitemapExpiresAt) {
    return cachedSitemapData;
  }
  const result = await computeSegmentedSitemapData();
  cachedSitemapData = result;
  cachedSitemapExpiresAt = Date.now() + SITEMAP_CACHE_TTL_MS;
  return result;
}

async function computeSegmentedSitemapData() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in').replace(/\/+$/, '');
  const nowDate = new Date();
  const currentDate = new Date('2026-12-14');
  const sixMonthsCutoffIso = getSixMonthsAgoDate(nowDate).toISOString();

  let liveGroupEntries: Array<{
    slug: string;
    invite_url?: string;
    language?: string;
    category_name?: string;
    country?: string;
    state?: string;
    city?: string;
    is_verified?: boolean;
    reports_count?: number;
    created_at?: string;
    updated_at?: string;
  }> = [];
  let liveBizEntries: Array<{ slug: string; city_name?: string; category_name?: string; updated_at?: string }> = [];

  if (isSupabaseConfigured && supabase) {
    try {
      const [grpRes, bizRes] = await Promise.all([
        supabase
          .from('groups')
          .select('slug, invite_url, language, category_name, country, state, city, is_verified, reports_count, created_at, updated_at')
          .eq('status', 'approved')
          .gte('created_at', sixMonthsCutoffIso)
          .limit(500),
        supabase
          .from('businesses')
          .select('slug, city_name, category_name, updated_at')
          .eq('is_active', true)
          .limit(500),
      ]);
      if (!grpRes.error && grpRes.data) liveGroupEntries = grpRes.data;
      if (!bizRes.error && bizRes.data) liveBizEntries = bizRes.data;
    } catch {
      // Fall back safely to seed records
    }
  }

  const mergedGroupsMap = new Map<
    string,
    {
      slug: string;
      language: string;
      category: string;
      country: string;
      state: string;
      city: string;
      updatedAt: string;
    }
  >();

  for (const g of INITIAL_GROUPS) {
    if (
      g.status === 'approved' &&
      g.isVerified &&
      (g.reportsCount || 0) < 3 &&
      isGroupActiveWithin6Months(g, nowDate) &&
      validateGroupInviteUrl(g.inviteUrl || '').valid
    ) {
      mergedGroupsMap.set(g.slug, {
        slug: g.slug,
        language: g.language || 'English',
        category: g.category || 'Technology',
        country: g.country || 'India',
        state: g.state || '',
        city: g.city || '',
        updatedAt: g.updatedAt || '2026-12-06',
      });
    }
  }

  for (const lg of liveGroupEntries) {
    if (
      !mergedGroupsMap.has(lg.slug) &&
      (lg.is_verified ?? true) &&
      (lg.reports_count || 0) < 3 &&
      isGroupActiveWithin6Months({ createdAt: lg.created_at, updatedAt: lg.updated_at }, nowDate) &&
      (!lg.invite_url || validateGroupInviteUrl(lg.invite_url).valid)
    ) {
      mergedGroupsMap.set(lg.slug, {
        slug: lg.slug,
        language: lg.language || 'English',
        category: lg.category_name || 'Technology',
        country: lg.country || 'India',
        state: lg.state || '',
        city: lg.city || '',
        updatedAt: lg.updated_at || '2026-12-06',
      });
    }
  }

  const allGroups = Array.from(mergedGroupsMap.values());

  const mergedBizMap = new Map<string, { slug: string; cityName: string; categoryName: string; updatedAt: string }>();
  for (const b of SEED_BUSINESSES) {
    mergedBizMap.set(b.slug, {
      slug: b.slug,
      cityName: b.city_name || '',
      categoryName: b.category_name || '',
      updatedAt: b.updated_at || '2026-12-14',
    });
  }
  for (const lb of liveBizEntries) {
    if (!mergedBizMap.has(lb.slug)) {
      mergedBizMap.set(lb.slug, {
        slug: lb.slug,
        cityName: lb.city_name || '',
        categoryName: lb.category_name || '',
        updatedAt: lb.updated_at || '2026-12-14',
      });
    }
  }
  const allBusinesses = Array.from(mergedBizMap.values());

  const matchesBizCity = (bizCityName: string, city: { name: string; slug: string }) => {
    const bLower = bizCityName.toLowerCase().trim();
    const bSlug = bLower.replace(/\s+/g, '-');
    const cSlug = city.slug.toLowerCase();
    if (bLower === city.name.toLowerCase() || bSlug === cSlug) return true;
    if (cSlug === 'bengaluru' && bLower === 'bangalore') return true;
    return false;
  };

  // 1. Core Static Pages
  const coreRoutes: SitemapEntry[] = [
    '',
    '/whatsapp',
    '/whatsappgroup',
    '/telegram',
    '/aratai',
    '/instagram',
    '/youtube',
    '/google',
    '/channels',
    '/x',
    '/chatgpt',
    '/groups',
    '/groups-2026',
    '/india',
    '/games',
    '/local-biz',
    '/b2b',
    '/pricing',
    '/local-biz/add-business',
    '/local-biz/businesses',
    '/local-biz/categories',
    '/local-biz/cities',
    '/local-biz/professionals',
    '/local-biz/products',
    '/local-biz/services',
    '/submit-group',
    '/blog',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
    '/dmca',
    '/community-guidelines',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: route === '' ? 1.0 : 0.85,
  }));

  // 2. Threshold-Gated Cities & States (sitemap-cities.xml)
  const cityEntries: SitemapEntry[] = [];
  for (const c of SAFE_COUNTRIES) {
    const countryCount = allGroups.filter(
      (g) => g.country.toLowerCase() === c.name.toLowerCase()
    ).length;
    if (countryCount > 0) {
      cityEntries.push({
        url: `${baseUrl}/groups/${c.slug}`,
        lastModified: currentDate,
        changeFrequency: 'daily',
        priority: 0.9,
      });
    }
  }

  const indiaCountry = SAFE_COUNTRIES.find((c) => c.slug === 'india');
  if (indiaCountry) {
    for (const st of indiaCountry.states) {
      const stateCount = allGroups.filter(
        (g) => g.country.toLowerCase() === 'india' && g.state.toLowerCase() === st.name.toLowerCase()
      ).length;
      if (stateCount >= MIN_INDEXABLE_GROUPS) {
        cityEntries.push({
          url: `${baseUrl}/india/${st.slug}`,
          lastModified: currentDate,
          changeFrequency: 'daily',
          priority: 0.88,
        });
        if (st.slug === 'tamil-nadu') {
          cityEntries.push({
            url: `${baseUrl}/ta/india/tamil-nadu`,
            lastModified: currentDate,
            changeFrequency: 'daily',
            priority: 0.88,
          });
        }
      }
      for (const ct of st.cities) {
        const cityCount = allGroups.filter(
          (g) => g.country.toLowerCase() === 'india' && g.city.toLowerCase() === ct.name.toLowerCase()
        ).length;
        if (cityCount >= MIN_INDEXABLE_GROUPS) {
          cityEntries.push({
            url: `${baseUrl}/india/${st.slug}/${ct.slug}`,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.85,
          });
          if (st.slug === 'tamil-nadu') {
            cityEntries.push({
              url: `${baseUrl}/ta/india/tamil-nadu/${ct.slug}`,
              lastModified: currentDate,
              changeFrequency: 'weekly',
              priority: 0.85,
            });
          }
        }
      }
    }
  }

  // Only include LocalBiz city hubs in sitemap-cities.xml when they have > 0 active businesses
  // (matching local-biz/in/[city] getIndexationRobots(matching.length, true) so 0 noindex URLs appear in sitemaps).
  for (const city of SEED_CITIES) {
    const bizCount = allBusinesses.filter((b) => matchesBizCity(b.cityName, city)).length;
    if (bizCount > 0) {
      cityEntries.push({
        url: `${baseUrl}/local-biz/in/${city.slug}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.82,
      });
    }
  }

  // 3. Threshold-Gated Language & Category Hubs (sitemap-categories.xml)
  const categoryEntries: SitemapEntry[] = [];
  for (const lang of SUPPORTED_LANGUAGES) {
    const langCount = allGroups.filter(
      (g) =>
        g.country.toLowerCase() === 'india' &&
        g.language.toLowerCase().includes(lang.name.toLowerCase())
    ).length;
    if (langCount >= MIN_INDEXABLE_GROUPS) {
      categoryEntries.push({
        url: `${baseUrl}/india/${lang.slug}`,
        lastModified: currentDate,
        changeFrequency: 'daily',
        priority: 0.85,
      });
    }

    for (const cat of CATEGORIES.slice(0, 20)) {
      const catCount = allGroups.filter(
        (g) =>
          g.country.toLowerCase() === 'india' &&
          g.language.toLowerCase().includes(lang.name.toLowerCase()) &&
          (g.category.toLowerCase().includes(cat.name.toLowerCase()) ||
            (cat.slug === 'jobs' && g.category.toLowerCase().includes('job')) ||
            (cat.slug === 'education' &&
              (g.category.toLowerCase().includes('education') || g.category.toLowerCase().includes('study'))))
      ).length;
      if (catCount >= MIN_INDEXABLE_GROUPS) {
        categoryEntries.push({
          url: `${baseUrl}/india/${lang.slug}/${cat.slug}`,
          lastModified: currentDate,
          changeFrequency: 'weekly',
          priority: 0.8,
        });
      }
    }
  }

  // Only include LocalBiz city+category intersections in sitemap-categories.xml when >= MIN_INDEXABLE_GROUPS (5)
  // active businesses match (exact parity with getIndexationRobots(matching.length, false)).
  for (const city of SEED_CITIES) {
    const cityBusinesses = allBusinesses.filter((b) => matchesBizCity(b.cityName, city));
    if (cityBusinesses.length < MIN_INDEXABLE_GROUPS) continue;

    for (const cat of SEED_CATEGORIES) {
      const catCount = cityBusinesses.filter(
        (b) => b.categoryName.toLowerCase() === cat.name.toLowerCase()
      ).length;
      if (catCount >= MIN_INDEXABLE_GROUPS) {
        const targetUrl = `${baseUrl}/local-biz/in/${city.slug}/${cat.slug}`;
        if (!categoryEntries.some((r) => r.url === targetUrl)) {
          categoryEntries.push({
            url: targetUrl,
            lastModified: currentDate,
            changeFrequency: 'weekly',
            priority: 0.78,
          });
        }
      }
    }
  }

  // 4. Verified Individual Groups & Local Businesses (sitemap-groups.xml)
  const groupEntries: SitemapEntry[] = [
    ...allGroups.map((g) => ({
      url: `${baseUrl}/group/${g.slug}`,
      lastModified: new Date(g.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
    ...Array.from(mergedBizMap.values()).map((b) => ({
      url: `${baseUrl}/local-biz/businesses/${b.slug}`,
      lastModified: new Date(b.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ];

  // 5. Editorial Guides & SEO Blog Articles (sitemap-guides.xml)
  const guideEntries: SitemapEntry[] = BLOG_POSTS.map((b) => ({
    url: `${baseUrl}${b.canonicalPath || `/blog/${b.slug}`}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: b.canonicalPath ? 0.9 : 0.75,
  }));

  return {
    coreRoutes,
    cityEntries,
    categoryEntries,
    groupEntries,
    guideEntries,
  };
}

export function renderXmlUrlSet(entries: SitemapEntry[]): string {
  const urls = entries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.url}</loc>\n    <lastmod>${e.lastModified.toISOString()}</lastmod>\n    <changefreq>${e.changeFrequency}</changefreq>\n    <priority>${e.priority.toFixed(2)}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
