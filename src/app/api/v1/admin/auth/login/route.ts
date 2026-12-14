import { NextRequest, NextResponse } from 'next/server';
import { createSuccessResponse, createErrorResponse } from '@/core/contracts/api.contract';
import { adminAuthRateLimiter } from '@/core/security/rate-limiter';
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  createAdminSessionToken,
  isAdminAuthConfigured,
  verifyAdminCredentials,
} from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-real-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
    '127.0.0.1'
  );
}

export async function POST(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();
  const ip = getClientIp(request);

  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      createErrorResponse(
        'ADMIN_AUTH_NOT_CONFIGURED',
        'Admin portal authentication is locked until ADMIN_USERNAME, ADMIN_PASSWORD_HASH (or ADMIN_PASSWORD), and ADMIN_SESSION_SECRET are configured.',
        requestId
      ),
      {
        status: 503,
        headers: {
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
        },
      }
    );
  }

  const rateCheck = adminAuthRateLimiter.check(`admin-login:${ip}`);
  if (!rateCheck.allowed) {
    return NextResponse.json(
      createErrorResponse(
        'RATE_LIMIT_EXCEEDED',
        'Too many failed admin login attempts. Please wait 15 minutes before trying again.',
        requestId
      ),
      {
        status: 429,
        headers: {
          'Retry-After': Math.ceil(rateCheck.resetMs / 1000).toString(),
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
        },
      }
    );
  }

  let body: { username?: unknown; email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      createErrorResponse('INVALID_JSON', 'Invalid request payload.', requestId),
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const username =
    typeof body.username === 'string'
      ? body.username.trim()
      : typeof body.email === 'string'
        ? body.email.trim()
        : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username || !password) {
    return NextResponse.json(
      createErrorResponse('MISSING_CREDENTIALS', 'Username/Email and password are required.', requestId),
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const valid = await verifyAdminCredentials(username, password);
  if (!valid) {
    return NextResponse.json(
      createErrorResponse('INVALID_CREDENTIALS', 'Invalid admin credentials.', requestId),
      {
        status: 401,
        headers: {
          'Cache-Control': 'no-store',
          'X-Robots-Tag': 'noindex, nofollow, noarchive',
        },
      }
    );
  }

  const token = await createAdminSessionToken(username);
  if (!token) {
    return NextResponse.json(
      createErrorResponse('SESSION_SIGN_ERROR', 'Unable to issue signed admin session.', requestId),
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  adminAuthRateLimiter.reset(`admin-login:${ip}`);

  const response = NextResponse.json(
    createSuccessResponse({ authenticated: true, role: 'super_admin' }, { requestId }),
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
      },
    }
  );

  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  });

  return response;
}
