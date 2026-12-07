import { validateGroupInviteUrl } from '@/lib/seo-engine';

export interface InviteHealthResult {
  healthy: boolean;
  status: 'active' | 'expired' | 'invalid_domain' | 'unreachable';
  httpStatus?: number;
  resolvedTitle?: string;
  reason?: string;
}

const REVOKED_MARKERS = [
  'invite link has been reset',
  'invite link was reset',
  'group does not exist',
  'this invite link has expired',
  'cannot join this group because this invite link was reset',
  'join_chat_error',
];

/**
 * Lightweight, free-tier-safe invite link checker for WhatsApp, Telegram, Arattai, etc.
 * Uses a 4-second abort timeout and checks HTTP status + OpenGraph metadata/reset strings.
 */
export async function checkInviteHealth(rawUrl: string): Promise<InviteHealthResult> {
  const domainCheck = validateGroupInviteUrl(rawUrl);
  if (!domainCheck.valid) {
    return {
      healthy: false,
      status: 'invalid_domain',
      reason: domainCheck.reason,
    };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(rawUrl.trim(), {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': 'JoinGroupLinksHealthBot/1.0 (+https://joingrouplinks.in)',
        Accept: 'text/html,application/xhtml+xml',
      },
      cache: 'no-store',
    });

    if (res.status === 404 || res.status === 410) {
      return {
        healthy: false,
        status: 'expired',
        httpStatus: res.status,
        reason: `Upstream returned HTTP ${res.status}`,
      };
    }

    const html = await res.text();
    const lower = html.toLowerCase();

    if (REVOKED_MARKERS.some((m) => lower.includes(m))) {
      return {
        healthy: false,
        status: 'expired',
        httpStatus: res.status,
        reason: 'Invite link appears reset or revoked',
      };
    }

    const ogMatch = html.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i)
      || html.match(/<title>([^<]+)<\/title>/i);

    return {
      healthy: true,
      status: 'active',
      httpStatus: res.status,
      resolvedTitle: ogMatch?.[1]?.trim(),
    };
  } catch (err: any) {
    return {
      healthy: false,
      status: 'unreachable',
      reason: err?.name === 'AbortError' ? 'Request timed out (4s)' : (err?.message || 'Network check failed'),
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
