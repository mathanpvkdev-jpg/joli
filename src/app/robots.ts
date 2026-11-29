import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://grouphub-eta.vercel.app';
  const disallowPrivate = [
    '/admin',
    '/admin/*',
    '/local-biz/admin',
    '/local-biz/admin/*',
    '/api/*',
    '/moderation',
    '/dashboard',
    '/dashboard/*',
    '/merchant',
    '/login',
    '/sign-up',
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
        userAgent: ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended'],
        allow: ['/', '/groups', '/india', '/local-biz', '/blog', '/llms.txt', '/llms-full.txt'],
        disallow: disallowPrivate,
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
