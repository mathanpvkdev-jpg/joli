import { NextRequest, NextResponse } from 'next/server';
import { createSuccessResponse, createErrorResponse } from '@/core/contracts/api.contract';
import { createServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();

  try {
    const body = await request.json();
    const slug = String(body.slug || '').replace(/[^a-z0-9-]/gi, '').trim().slice(0, 140);

    if (!slug) {
      return NextResponse.json(
        createErrorResponse('VALIDATION_ERROR', 'Valid group slug is required.', requestId),
        { status: 400 }
      );
    }

    const sb = createServerClient();
    let updatedViews = 1;

    if (sb) {
      const { data: current } = await sb
        .from('groups')
        .select('id, views_count')
        .eq('slug', slug)
        .maybeSingle();

      if (current) {
        updatedViews = (current.views_count || 0) + 1;
        await sb
          .from('groups')
          .update({
            views_count: updatedViews,
            updated_at: new Date().toISOString(),
          })
          .eq('id', current.id);
      }
    }

    return NextResponse.json(
      createSuccessResponse({ slug, bumped: true, viewsCount: updatedViews }, { requestId })
    );
  } catch {
    return NextResponse.json(
      createErrorResponse('INVALID_BODY', 'Invalid JSON payload.', requestId),
      { status: 400 }
    );
  }
}
