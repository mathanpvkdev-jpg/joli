import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { edgeRateLimiter, writeRateLimiter } from '@/core/security/rate-limiter';
import { isProtectedAdminPath, verifyAdminRequest } from '@/lib/admin-auth';

/**
 * Next.js 16 Request Proxy (Edge Security & Access Control)
 */
export async function proxy(request: NextRequest) {
  const requestId = crypto.randomUUID();
  const ip =
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    '127.0.0.1';
  const pathname = request.nextUrl.pathname;
  const isAdminPath = isProtectedAdminPath(pathname);
  const isPrivatePortalLogin = pathname === '/portal-access' || pathname.startsWith('/portal-access/');
  const isProtectedAdminApi =
    pathname.startsWith('/api/v1/admin/') && !pathname.startsWith('/api/v1/admin/auth/');

  // 1. Strict Edge Session Gate for all Admin & Moderation URLs
  // Unauthenticated visitors are redirected silently to `/` so private admin URLs never appear publicly.
  if (isAdminPath) {
    const adminSession = await verifyAdminRequest(request);
    if (!adminSession) {
      const redirectResponse = NextResponse.redirect(new URL('/', request.url));
      redirectResponse.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate');
      redirectResponse.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
      redirectResponse.headers.set('x-request-id', requestId);
      return redirectResponse;
    }
  }

  // 2. Reject unauthenticated access to protected Admin API routes
  if (isProtectedAdminApi) {
    const adminSession = await verifyAdminRequest(request);
    if (!adminSession) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: {
            code: 'ADMIN_AUTH_REQUIRED',
            message: 'Unauthorized: Valid admin session required.',
            requestId,
          },
        }),
        {
          status: 401,
          headers: {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
            'X-Robots-Tag': 'noindex, nofollow, noarchive',
            'x-request-id': requestId,
          },
        }
      );
    }
  }

  // 3. Apply tiered sliding-window rate limiting to API routes
  if (pathname.startsWith('/api/')) {
    const isWriteMethod = request.method !== 'GET' && request.method !== 'HEAD' && request.method !== 'OPTIONS';
    const limiter = isWriteMethod ? writeRateLimiter : edgeRateLimiter;
    const rateCheck = limiter.check(`${ip}:${isWriteMethod ? 'w' : 'r'}`);

    if (!rateCheck.allowed) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Too many requests. Please slow down and try again later.',
            requestId,
          },
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': Math.ceil(rateCheck.resetMs / 1000).toString(),
            'x-request-id': requestId,
          },
        }
      );
    }
  }

  const response = NextResponse.next();

  // Prevent search engine indexation or CDN caching of any admin/login routes
  if (isAdminPath || isPrivatePortalLogin || isProtectedAdminApi) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    response.headers.set('Cache-Control', 'private, no-store, no-cache, must-revalidate');
  } else if (
    pathname === '/login' ||
    pathname === '/sign-up' ||
    pathname === '/dashboard' ||
    pathname.startsWith('/dashboard/') ||
    pathname === '/merchant' ||
    pathname === '/local-biz/dashboard'
  ) {
    response.headers.set('X-Robots-Tag', 'noindex, follow');
  }

  // Attach distributed correlation ID
  response.headers.set('x-request-id', requestId);

  // Hardened HTTP Security Headers (CSP frame-ancestors allows Google AdSense Preview while blocking arbitrary clickjacking)
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set(
    'Content-Security-Policy',
    "frame-ancestors 'self' https://adsense.google.com https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.googleusercontent.com https://*.gstatic.com"
  );
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
  response.headers.set('X-DNS-Prefetch-Control', 'on');

  return response;
}

export const config = {
  // Scope middleware strictly to API endpoints & locked admin/moderation/private login portals
  // so static/ISR HTML pages serve straight from Vercel CDN without extra origin hits.
  matcher: [
    '/api/:path*',
    '/admin',
    '/admin/:path*',
    '/local-biz/admin',
    '/local-biz/admin/:path*',
    '/moderation',
    '/moderation/:path*',
    '/portal-access',
    '/portal-access/:path*',
  ],
};
