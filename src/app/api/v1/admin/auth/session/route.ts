import { NextRequest, NextResponse } from 'next/server';
import { createSuccessResponse } from '@/core/contracts/api.contract';
import { verifyAdminRequest } from '@/lib/admin-auth';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();
  const session = await verifyAdminRequest(request);

  return NextResponse.json(
    createSuccessResponse(
      {
        authenticated: Boolean(session),
        sub: session ? session.sub : null,
        exp: session ? session.exp : null,
      },
      { requestId }
    ),
    {
      status: session ? 200 : 401,
      headers: {
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive',
      },
    }
  );
}
