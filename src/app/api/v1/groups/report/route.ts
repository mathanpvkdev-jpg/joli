import { NextRequest, NextResponse } from 'next/server';
import { createSuccessResponse, createErrorResponse } from '@/core/contracts/api.contract';
import { createServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const VALID_REASONS = new Set(['dead_link', 'spam', 'adult_content', 'misleading', 'other']);

export async function POST(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();

  try {
    const body = await request.json();
    const groupId = String(body.groupId || '').trim();
    const groupName = String(body.groupName || '').replace(/[<>]/g, '').trim().slice(0, 180);
    const reason = String(body.reason || 'dead_link').trim();
    const message = String(body.message || '').replace(/[<>]/g, '').trim().slice(0, 500);

    if (!groupName || !VALID_REASONS.has(reason)) {
      return NextResponse.json(
        createErrorResponse('VALIDATION_ERROR', 'Missing groupName or invalid reason.', requestId),
        { status: 400 }
      );
    }

    const sb = createServerClient();
    let newReportsCount = 1;
    let autoHidden = false;

    if (sb) {
      await sb.from('group_reports').insert([
        {
          group_id: UUID_REGEX.test(groupId) ? groupId : null,
          group_name: groupName,
          reason,
          message: message || null,
          status: 'pending',
        },
      ]);

      // Increment reports_count & automatically hide group after 3 dead-link/abuse reports
      if (UUID_REGEX.test(groupId)) {
        const { data: current } = await sb
          .from('groups')
          .select('id, reports_count')
          .eq('id', groupId)
          .maybeSingle();

        if (current) {
          newReportsCount = (current.reports_count || 0) + 1;
          autoHidden = newReportsCount >= 3;
          if (autoHidden) {
            await sb.from('groups').delete().eq('id', groupId);
          } else {
            await sb
              .from('groups')
              .update({
                reports_count: newReportsCount,
                updated_at: new Date().toISOString(),
              })
              .eq('id', groupId);
          }
        }
      }
    }

    return NextResponse.json(
      createSuccessResponse(
        {
          recorded: true,
          reportsCount: newReportsCount,
          autoHidden,
        },
        { requestId }
      ),
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      createErrorResponse('INVALID_BODY', 'Failed to parse JSON body.', requestId),
      { status: 400 }
    );
  }
}
