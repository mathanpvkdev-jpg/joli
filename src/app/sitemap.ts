import { MetadataRoute } from 'next';
import { SAFE_COUNTRIES, CATEGORIES, INITIAL_GROUPS, BLOG_POSTS } from '@/lib/data';
import { SEED_BUSINESSES, SEED_CITIES, SEED_CATEGORIES } from '@/lib/local-biz/seed-data';
import { SUPPORTED_LANGUAGES } from '@/lib/seo-engine';
import { supabase, isSupabaseConfigured } from '@/lib/supabase/client';

// Edge-cache the dynamic sitemap for 1 hour to stay 100% free-tier safe while picking up new UGC records
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';
  const currentDate = new Date('2026-12-06');

  // 1. Fetch live user-generated groups & businesses from Supabase safely
  let liveGroupEntries: Array<{ slug: string; language?: string; category_name?: string; country?: string; state?: string; city?: string; updated_at?: string }> = [];
  let liveBizEntries: Array<{ slug: string; updated_at?: string }> = [];

  if (isSupabaseConfigured && supabase) {
    try {
      const [grpRes, bizRes] = await Promise.all([
        supabase
          .from('groups')
          .select('slug, language, category_name, country, state, city, updated_at')
          .eq('status', 'approved')
          .limit(500),
        supabase
          .from('businesses')
          .select('slug, updated_at')
          .eq('is_active', true)
          .limit(500),
      ]);
      if (!grpRes.error && grpRes.data) liveGroupEntries = grpRes.data;
      if (!bizRes.error && bizRes.data) liveBizEntries = bizRes.data;
    } catch {
      // Safe fallback to static seed records
    }
  }

  // Merge static & live groups deduplicated by slug
  const mergedGroupsMap = new Map<string, { slug: string; language: string; category: string; country: string; state: string; city: string; updatedAt: string }>();
  for (const g of INITIAL_GROUPS) {
    mergedGroupsMap.set(g.slug, {
      slug: g.slug,
      language: g.language || 'English',
      category: g.category || 'Technology',
      country: g.country || 'India',
      state: g.state || '',
      city: g.city || '',
      updatedAt: g.updatedAt || '2026-11-26',
    });
  }
  for (const lg of liveGroupEntries) {
    if (!mergedGroupsMap.has(lg.slug)) {
      mergedGroupsMap.set(lg.slug, {
        slug: lg.slug,
        language: lg.language || 'English',
        category: lg.category_name || 'Technology',
        country: lg.country || 'India',
        state: lg.state || '',
        city: lg.city || '',
        updatedAt: lg.updated_at || '2026-11-26',
      });
    }
  }
  const allGroups = Array.from(mergedGroupsMap.values());

  // Merge static & live businesses deduplicated by slug
  const mergedBizMap = new Map<string, { slug: string; updatedAt: string }>();
  for (const b of SEED_BUSINESSES) {
    mergedBizMap.set(b.slug, { slug: b.slug, updatedAt: b.updated_at || '2026-11-26' });
  }
  for (const lb of liveBizEntries) {
    if (!mergedBizMap.has(lb.slug)) {
      mergedBizMap.set(lb.slug, { slug: lb.slug, updatedAt: lb.updated_at || '2026-11-26' });
    }
  }

  // 2. Core Clean Canonical Pages (No thin query strings)
  const staticRoutes = [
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
    '/promote',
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
    changeFrequency: 'daily' as const,
    priority:
      route === ''
        ? 1.0
        : [
            '/india',
            '/groups',
            '/local-biz',
            '/games',
            '/whatsappgroup',
            '/telegram',
            '/aratai',
            '/instagram',
            '/youtube',
            '/google',
            '/channels',
            '/x',
            '/chatgpt',
          ].includes(route)
        ? 0.9
        : 0.8,
  }));

  // 3. Country GEO Hubs
  const countryRoutes = SAFE_COUNTRIES.map((c) => ({
    url: `${baseUrl}/groups/${c.slug}`,
    lastModified: currentDate,
    changeFrequency: 'daily' as const,
    priority: 0.9,
  }));

  // 4. Programmatic India Language & Category Landing Pages (Only include pages with actual matching groups)
  const programmaticRoutes: MetadataRoute.Sitemap = [];
  for (const lang of SUPPORTED_LANGUAGES) {
    const langHasGroups = allGroups.some(
      (g) =>
        g.country.toLowerCase() === 'india' &&
        g.language.toLowerCase().includes(lang.name.toLowerCase())
    );
    if (langHasGroups) {
      programmaticRoutes.push({
        url: `${baseUrl}/india/${lang.slug}`,
        lastModified: currentDate,
        changeFrequency: 'daily' as const,
        priority: 0.85,
      });
    }

    for (const cat of CATEGORIES) {
      const catHasGroups = allGroups.some(
        (g) =>
          g.country.toLowerCase() === 'india' &&
          g.language.toLowerCase().includes(lang.name.toLowerCase()) &&
          (g.category.toLowerCase().includes(cat.name.toLowerCase()) ||
            (cat.slug === 'jobs' && g.category.toLowerCase().includes('job')) ||
            (cat.slug === 'education' && (g.category.toLowerCase().includes('education') || g.category.toLowerCase().includes('study'))))
      );
      if (catHasGroups) {
        programmaticRoutes.push({
          url: `${baseUrl}/india/${lang.slug}/${cat.slug}`,
          lastModified: currentDate,
          changeFrequency: 'weekly' as const,
          priority: 0.8,
        });
      }
    }
  }

  // 4b. Programmatic India State & City Hubs (e.g., /india/tamil-nadu, /india/tamil-nadu/chennai)
  const indiaCountry = SAFE_COUNTRIES.find((c) => c.slug === 'india');
  const stateCityRoutes: MetadataRoute.Sitemap = [];
  if (indiaCountry) {
    for (const st of indiaCountry.states) {
      const stateHasGroups = allGroups.some(
        (g) => g.country.toLowerCase() === 'india' && (g.state || '').toLowerCase() === st.name.toLowerCase()
      );
      if (stateHasGroups || st.slug === 'tamil-nadu') {
        stateCityRoutes.push({
          url: `${baseUrl}/india/${st.slug}`,
          lastModified: currentDate,
          changeFrequency: 'daily' as const,
          priority: st.slug === 'tamil-nadu' ? 0.9 : 0.8,
        });
      }
      for (const ct of st.cities) {
        const cityHasGroups = allGroups.some(
          (g) => (g.country.toLowerCase() === 'india' && (g.city || '').toLowerCase() === ct.name.toLowerCase())
        );
        if (cityHasGroups || st.slug === 'tamil-nadu') {
          stateCityRoutes.push({
            url: `${baseUrl}/india/${st.slug}/${ct.slug}`,
            lastModified: currentDate,
            changeFrequency: 'weekly' as const,
            priority: st.slug === 'tamil-nadu' ? 0.85 : 0.78,
          });
        }
      }
    }
  }

  // 5. Individual Verified Group Detail Pages (Static + Live UGC)
  const groupRoutes = allGroups.map((g) => ({
    url: `${baseUrl}/group/${g.slug}`,
    lastModified: new Date(g.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 6. Verified Local Business Detail Pages (Static + Live UGC)
  const businessRoutes = Array.from(mergedBizMap.values()).map((b) => ({
    url: `${baseUrl}/local-biz/businesses/${b.slug}`,
    lastModified: new Date(b.updatedAt),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 6b. Programmatic Nammabus City & Category GEO Hubs
  const businessCityRoutes: MetadataRoute.Sitemap = SEED_CITIES.map((city) => ({
    url: `${baseUrl}/local-biz/in/${city.slug}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  const businessCityCatRoutes: MetadataRoute.Sitemap = [];
  for (const b of SEED_BUSINESSES) {
    const citySlug = b.city_name.toLowerCase().replace(/\s+/g, '-');
    const catMatch = SEED_CATEGORIES.find(
      (c) => c.id === b.category_id || c.name.toLowerCase() === b.category_name.toLowerCase()
    );
    const cityMatch = SEED_CITIES.find(
      (c) => c.slug === citySlug || c.name.toLowerCase() === b.city_name.toLowerCase()
    );
    if (cityMatch && catMatch) {
      const targetUrl = `${baseUrl}/local-biz/in/${cityMatch.slug}/${catMatch.slug}`;
      if (!businessCityCatRoutes.some((r) => r.url === targetUrl)) {
        businessCityCatRoutes.push({
          url: targetUrl,
          lastModified: currentDate,
          changeFrequency: 'weekly' as const,
          priority: 0.78,
        });
      }
    }
  }

  // 7. Editorial SEO Blog & Root Pillar Guides
  const blogRoutes = BLOG_POSTS.map((b) => ({
    url: `${baseUrl}${b.canonicalPath || `/blog/${b.slug}`}`,
    lastModified: currentDate,
    changeFrequency: 'weekly' as const,
    priority: b.canonicalPath ? 0.9 : 0.75,
  }));

  return [
    ...staticRoutes,
    ...countryRoutes,
    ...programmaticRoutes,
    ...stateCityRoutes,
    ...groupRoutes,
    ...businessRoutes,
    ...businessCityRoutes,
    ...businessCityCatRoutes,
    ...blogRoutes,
  ];
}
