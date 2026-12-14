import { cookies } from 'next/headers';
import {
  ADMIN_SESSION_COOKIE,
  AdminSessionPayload,
  verifyAdminSessionToken,
} from '@/lib/admin-auth';

/**
 * Server-Component helper to inspect the verified HTTP-only admin cookie.
 */
export async function getServerAdminSession(): Promise<AdminSessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}
