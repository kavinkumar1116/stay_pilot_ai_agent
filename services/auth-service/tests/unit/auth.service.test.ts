import { describe, it, expect } from 'vitest';
import { signAccessToken, verifyAccessToken, assertRole } from '@staypilot/shared-auth';
import { UserRole } from '@staypilot/shared-types';

describe('Auth JWT & RBAC', () => {
  const secret = 'test_secret_min_32_characters_long_123';

  it('signs and verifies access tokens with tenantId and role', () => {
    const token = signAccessToken(
      { sub: 'user-1', tenantId: 'tenant-1', role: UserRole.OWNER, email: 'owner@test.com' },
      secret,
      '15m',
    );
    const decoded = verifyAccessToken(token, secret);
    expect(decoded.tenantId).toBe('tenant-1');
    expect(decoded.role).toBe(UserRole.OWNER);
  });

  it('rejects unauthorized roles via assertRole', () => {
    expect(() => assertRole(UserRole.RESIDENT, [UserRole.OWNER])).toThrow();
    expect(() => assertRole(UserRole.OWNER, [UserRole.OWNER, UserRole.WARDEN])).not.toThrow();
  });
});
