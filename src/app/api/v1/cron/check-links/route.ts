import { NextRequest, NextResponse } from 'next/server';
import { createSuccessResponse, createErrorResponse } from '@/core/contracts/api.contract';
import { createServerClient } from '@/lib/supabase/server';
import { checkInviteHealth } from '@/lib/link-health-checker';
import { getSixMonthsAgoDate } from '@/lib/group-retention';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();
  const cronSecret = process.env.CRON_SECRET;

  if (cronSecret) {
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        createErrorResponse('UNAUTHORIZED', 'Missing or invalid CRON_SECRET bearer token.', requestId),
        { status: 401 }
      );
    }
  }

  const now = new Date();
  const cutoffIso = getSixMonthsAgoDate(now).toISOString();
  const sb = createServerClient();

  if (!sb) {
    return NextResponse.json(
      createSuccessResponse(
        { purgedExpired6Months: 0, cutoffDate: cutoffIso, checked: 0, healthy: 0, expired: 0, mode: 'local_seed_only' },
        { requestId }
      )
    );
  }

  try {
    // 1. Keep links active for 6 months only: permanently delete expired (> 6 months) rows from DB
    const { data: deletedRows, error: deleteErr } = await sb
      .from('groups')
      .delete()
      .lt('created_at', cutoffIso)
      .select('id');

    if (deleteErr) {
      return NextResponse.json(
        createErrorResponse('DB_PURGE_ERROR', deleteErr.message, requestId),
        { status: 500 }
      );
    }

    // 2. Check invite link reachability & reset status for up to 20 oldest checked active groups
    const { data: rows, error } = await sb
      .from('groups')
      .select('id, slug, invite_url, status')
      .eq('status', 'approved')
      .order('updated_at', { ascending: true })
      .limit(20);

    if (error || !rows) {
      return NextResponse.json(
        createErrorResponse('DB_ERROR', error?.message || 'Failed to query groups', requestId),
        { status: 500 }
      );
    }

    let healthy = 0;
    let expired = 0;
    const nowIso = now.toISOString();

    for (const row of rows) {
      const result = await checkInviteHealth(row.invite_url || '');
      if (result.status === 'expired' || result.status === 'invalid_domain') {
        expired += 1;
        // Remove broken/revoked links cleanly from active DB listings
        await sb.from('groups').delete().eq('id', row.id);
      } else {
        if (result.healthy) healthy += 1;
        await sb
          .from('groups')
          .update({
            is_verified: result.healthy ? true : undefined,
            updated_at: nowIso,
          })
          .eq('id', row.id);
      }
    }

    return NextResponse.json(
      createSuccessResponse(
        {
          purgedExpired6Months: deletedRows?.length || 0,
          cutoffDate: cutoffIso,
          checked: rows.length,
          healthy,
          expired,
          checkedAt: nowIso,
        },
        { requestId }
      )
    );
  } catch (err: any) {
    return NextResponse.json(
      createErrorResponse('CRON_CHECK_FAILED', err?.message || 'Unexpected error during link check', requestId),
      { status: 500 }
    );
  }
}
