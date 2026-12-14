import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://joingrouplinks.in';

  // Only disallow non-public backend APIs and locked admin/moderation portals.
  // Auth/dashboard pages use X-Robots-Tag: noindex and query facets use rel="canonical"
  // so Googlebot never reports "Blocked by robots.txt" on navigable links.
  const disallowPrivate = [
    '/admin',
    '/admin/*',
    '/local-biz/admin',
    '/local-biz/admin/*',
    '/api/*',
    '/moderation',
    '/moderation/*',
    '/portal-access',
    '/portal-access/*',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: disallowPrivate,
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: disallowPrivate,
      },
      {
        userAgent: 'Mediapartners-Google',
        allow: '/',
      },
      {
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'],
        allow: ['/', '/groups', '/india', '/ta/india/tamil-nadu', '/local-biz', '/blog', '/llms.txt', '/llms-full.txt'],
        disallow: disallowPrivate,
      },
    ],
    sitemap: [
      `${baseUrl}/sitemap.xml`,
      `${baseUrl}/sitemap-guides.xml`,
      `${baseUrl}/sitemap-cities.xml`,
      `${baseUrl}/sitemap-categories.xml`,
      `${baseUrl}/sitemap-groups.xml`,
    ],
    host: baseUrl,
  };
}
