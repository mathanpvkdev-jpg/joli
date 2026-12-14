import {
  createAdminSessionToken,
  isAdminAuthConfigured,
  isProtectedAdminPath,
  sha256Hex,
  verifyAdminCredentials,
  verifyAdminSessionToken,
} from '../../src/lib/admin-auth';

function assert(condition: boolean, message: string) {
  if (!condition) throw new Error(message);
}

export async function runAdminAuthSecurityTests() {
  const prevEnv = {
    ADMIN_USERNAME: process.env.ADMIN_USERNAME,
    ADMIN_PASSWORD: process.env.ADMIN_PASSWORD,
    ADMIN_PASSWORD_HASH: process.env.ADMIN_PASSWORD_HASH,
    ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
  };

  try {
    // 1. All 6 requested admin URLs & subpaths must be classified as protected
    const protectedUrls = [
      '/admin',
      '/admin/bulk-import',
      '/admin/publishing-queue',
      '/admin/reports',
      '/local-biz/admin',
      '/moderation',
    ];
    for (const p of protectedUrls) {
      assert(isProtectedAdminPath(p), `Expected ${p} to be protected`);
    }
    assert(!isProtectedAdminPath('/'), 'Public home route should not be admin-protected');
    assert(!isProtectedAdminPath('/groups'), 'Public groups route should not be admin-protected');

    // 2. Fail closed when env vars are missing or secret is weak
    delete process.env.ADMIN_USERNAME;
    delete process.env.ADMIN_PASSWORD;
    delete process.env.ADMIN_PASSWORD_HASH;
    process.env.ADMIN_SESSION_SECRET = 'too-short';
    assert(!isAdminAuthConfigured(), 'Should report unconfigured when missing credentials/short secret');
    assert((await verifyAdminCredentials('admin', 'admin123')) === false, 'Must reject default creds when unconfigured');

    // 3. Configure strong test credentials via SHA-256 hash + 32+ char secret
    process.env.ADMIN_USERNAME = 'owner@joingrouplinks.in';
    process.env.ADMIN_PASSWORD_HASH = await sha256Hex('Super$trongTestPass99!');
    process.env.ADMIN_SESSION_SECRET = '0123456789abcdef0123456789abcdef0123456789abcdef';

    assert(isAdminAuthConfigured(), 'Should report configured with valid env vars');
    assert(
      await verifyAdminCredentials('owner@joingrouplinks.in', 'Super$trongTestPass99!'),
      'Valid credentials must pass'
    );
    assert(
      !(await verifyAdminCredentials('owner@joingrouplinks.in', 'admin123')),
      'Wrong password must fail'
    );
    assert(
      !(await verifyAdminCredentials('attacker@evil.com', 'Super$trongTestPass99!')),
      'Wrong username must fail'
    );

    // 4. Signed session token verification & tamper rejection
    const token = await createAdminSessionToken('owner@joingrouplinks.in');
    assert(Boolean(token), 'Session token should be generated');
    const verified = await verifyAdminSessionToken(token);
    assert(Boolean(verified && verified.sub === 'owner@joingrouplinks.in'), 'Valid token should verify');

    const tampered = token!.slice(0, -1) + (token!.endsWith('a') ? 'b' : 'a');
    assert((await verifyAdminSessionToken(tampered)) === null, 'Tampered token must be rejected');

    // 5. Reject tokens under rotated secret
    process.env.ADMIN_SESSION_SECRET = 'fedcba9876543210fedcba9876543210fedcba9876543210';
    assert((await verifyAdminSessionToken(token)) === null, 'Token signed with old secret must fail verification');
  } finally {
    process.env.ADMIN_USERNAME = prevEnv.ADMIN_USERNAME;
    process.env.ADMIN_PASSWORD = prevEnv.ADMIN_PASSWORD;
    process.env.ADMIN_PASSWORD_HASH = prevEnv.ADMIN_PASSWORD_HASH;
    process.env.ADMIN_SESSION_SECRET = prevEnv.ADMIN_SESSION_SECRET;
  }

  return true;
}
