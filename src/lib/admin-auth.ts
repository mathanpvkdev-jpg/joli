import type { NextRequest } from 'next/server';

export const ADMIN_SESSION_COOKIE = 'jgl_admin_session';
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export interface AdminSessionPayload {
  sub: string;
  role: 'super_admin';
  iat: number;
  exp: number;
}

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(value: string): Uint8Array | null {
  try {
    const padded = value.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(value.length / 4) * 4, '=');
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

function constantTimeEqualBytes(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    textEncoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
}

export function getAdminSessionSecret(): string | null {
  const secret = process.env.ADMIN_SESSION_SECRET?.trim();
  if (!secret || secret.length < 32) {
    return null;
  }
  return secret;
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', textEncoder.encode(value));
  const bytes = new Uint8Array(digest);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function constantTimeEqualStrings(a: string, b: string): Promise<boolean> {
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', textEncoder.encode(a)),
    crypto.subtle.digest('SHA-256', textEncoder.encode(b)),
  ]);
  return constantTimeEqualBytes(new Uint8Array(hashA), new Uint8Array(hashB));
}

export function isAdminAuthConfigured(): boolean {
  const username = process.env.ADMIN_USERNAME?.trim();
  const passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
  const passwordPlain = process.env.ADMIN_PASSWORD?.trim();
  const secret = getAdminSessionSecret();
  return Boolean(username && secret && (passwordHash || passwordPlain));
}

export async function verifyAdminCredentials(username: string, password: string): Promise<boolean> {
  const expectedUser = process.env.ADMIN_USERNAME?.trim();
  const expectedHash = process.env.ADMIN_PASSWORD_HASH?.trim().toLowerCase();
  const expectedPlain = process.env.ADMIN_PASSWORD?.trim();
  const secret = getAdminSessionSecret();

  if (!expectedUser || !secret || (!expectedHash && !expectedPlain)) {
    return false;
  }

  const userMatches = await constantTimeEqualStrings(username.trim().toLowerCase(), expectedUser.toLowerCase());
  let passwordMatches = false;

  if (expectedHash && /^[a-f0-9]{64}$/.test(expectedHash)) {
    const inputHash = await sha256Hex(password);
    passwordMatches = await constantTimeEqualStrings(inputHash, expectedHash);
  } else if (expectedPlain) {
    passwordMatches = await constantTimeEqualStrings(password, expectedPlain);
  }

  return userMatches && passwordMatches;
}

export async function createAdminSessionToken(username: string): Promise<string | null> {
  const secret = getAdminSessionSecret();
  if (!secret) return null;

  const now = Math.floor(Date.now() / 1000);
  const payload: AdminSessionPayload = {
    sub: username.trim(),
    role: 'super_admin',
    iat: now,
    exp: now + ADMIN_SESSION_TTL_SECONDS,
  };

  const payloadEncoded = toBase64Url(textEncoder.encode(JSON.stringify(payload)));
  const key = await importHmacKey(secret);
  const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, textEncoder.encode(payloadEncoded)));
  const sigEncoded = toBase64Url(sig);

  return `${payloadEncoded}.${sigEncoded}`;
}

export async function verifyAdminSessionToken(token: string | undefined | null): Promise<AdminSessionPayload | null> {
  if (!token) return null;
  const secret = getAdminSessionSecret();
  if (!secret) return null;

  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx !== token.lastIndexOf('.')) return null;

  const payloadEncoded = token.slice(0, dotIdx);
  const sigEncoded = token.slice(dotIdx + 1);
  if (!payloadEncoded || !sigEncoded) return null;

  const providedSig = fromBase64Url(sigEncoded);
  const payloadBytes = fromBase64Url(payloadEncoded);
  if (!providedSig || !payloadBytes) return null;

  const key = await importHmacKey(secret);
  const expectedSig = new Uint8Array(await crypto.subtle.sign('HMAC', key, textEncoder.encode(payloadEncoded)));

  if (!constantTimeEqualBytes(providedSig, expectedSig)) {
    return null;
  }

  try {
    const parsed = JSON.parse(textDecoder.decode(payloadBytes)) as AdminSessionPayload;
    const now = Math.floor(Date.now() / 1000);
    if (
      !parsed ||
      typeof parsed.sub !== 'string' ||
      parsed.role !== 'super_admin' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= now
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function verifyAdminRequest(request: NextRequest): Promise<AdminSessionPayload | null> {
  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}

export function isProtectedAdminPath(pathname: string): boolean {
  return (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/local-biz/admin' ||
    pathname.startsWith('/local-biz/admin/') ||
    pathname === '/moderation' ||
    pathname.startsWith('/moderation/')
  );
}
