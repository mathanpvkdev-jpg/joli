import { NextRequest, NextResponse } from 'next/server';
import { createSuccessResponse, createErrorResponse } from '@/core/contracts/api.contract';
import { validateGroupInviteUrl } from '@/lib/seo-engine';
import { GroupStore } from '@/lib/groups/store';
import { createServerClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

function sanitizeText(val: unknown, maxLen: number): string {
  return String(val || '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
}

export async function GET(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();
  const searchParams = request.nextUrl.searchParams;

  const platform = searchParams.get('platform');
  const category = searchParams.get('category');
  const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '20', 10) || 20, 1), 50);

  let list = await GroupStore.getGroups();
  if (platform && platform !== 'all') {
    list = list.filter((g) => g.platform.toLowerCase() === platform.toLowerCase());
  }
  if (category && category !== 'all') {
    list = list.filter((g) => g.category.toLowerCase() === category.toLowerCase());
  }

  const paginated = list.slice(0, limit);

  return NextResponse.json(
    createSuccessResponse(paginated, {
      requestId,
      totalCount: list.length,
      limit,
      nextCursor: list.length > limit ? 'groups-next-cursor' : null,
    }),
    {
      headers: {
        'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600',
      },
    }
  );
}

export async function POST(request: NextRequest) {
  const requestId = request.headers.get('x-request-id') || crypto.randomUUID();

  try {
    const body = await request.json();
    const cleanName = sanitizeText(body.name, 160);
    const cleanPlatform = sanitizeText(body.platform, 30).toLowerCase();
    const cleanInviteUrl = String(body.inviteUrl || '').trim().slice(0, 500);
    const cleanCategory = sanitizeText(body.category || 'Technology', 80);
    const cleanDescription = sanitizeText(body.description || `${cleanName} community group`, 500);
    const cleanCountry = sanitizeText(body.country || 'India', 80);
    const cleanState = sanitizeText(body.state || '', 80);
    const cleanCity = sanitizeText(body.city || '', 80);
    const cleanLanguage = sanitizeText(body.language || 'English', 60);

    if (!cleanName || cleanName.length < 3 || !cleanInviteUrl || !cleanPlatform) {
      return NextResponse.json(
        createErrorResponse(
          'VALIDATION_ERROR',
          'Missing or invalid required fields: name (min 3 chars), platform, and inviteUrl are mandatory.',
          requestId
        ),
        { status: 400 }
      );
    }

    const urlValidation = validateGroupInviteUrl(cleanInviteUrl);
    if (!urlValidation.valid) {
      return NextResponse.json(
        createErrorResponse(
          'INVALID_INVITE_URL',
          urlValidation.reason || 'Invite link failed platform URL validation.',
          requestId
        ),
        { status: 400 }
      );
    }

    const baseSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const slug = `${baseSlug || 'community-group'}-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date().toISOString();

    let newGroup: Record<string, unknown> = {
      id: `grp-${Date.now()}`,
      name: cleanName,
      slug,
      platform: cleanPlatform,
      inviteUrl: cleanInviteUrl,
      category: cleanCategory,
      description: cleanDescription,
      country: cleanCountry,
      state: cleanState,
      city: cleanCity,
      language: cleanLanguage,
      status: 'approved',
      memberCount: 1,
      isVerified: true,
      createdAt: now,
    };

    const sb = createServerClient();
    if (sb) {
      const { data: inserted } = await sb
        .from('groups')
        .insert([
          {
            name: cleanName,
            slug,
            description: cleanDescription,
            platform_slug: cleanPlatform,
            category_name: cleanCategory,
            invite_url: cleanInviteUrl,
            country: cleanCountry,
            country_code: cleanCountry.toLowerCase() === 'india' ? 'IN' : 'GLOBAL',
            state: cleanState || null,
            city: cleanCity || null,
            language: cleanLanguage,
            member_count: 1,
            status: 'approved',
            is_verified: true,
            is_featured: false,
          },
        ])
        .select('id, slug, created_at')
        .maybeSingle();

      if (inserted) {
        newGroup = {
          ...newGroup,
          id: inserted.id,
          slug: inserted.slug,
          createdAt: inserted.created_at || now,
        };
        GroupStore.invalidateServerCache();
      }
    }

    return NextResponse.json(createSuccessResponse(newGroup, { requestId }), { status: 201 });
  } catch {
    return NextResponse.json(
      createErrorResponse('INVALID_BODY', 'Failed to parse JSON request body', requestId),
      { status: 400 }
    );
  }
}
