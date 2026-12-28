import { TenantContext, UserRole } from '@staypilot/shared-types';
import { UnauthorizedError } from '@staypilot/shared-errors';

export function extractTenantContext(headers: Record<string, string | string[] | undefined>): TenantContext {
  const tenantId = headers['x-tenant-id'];
  const userId = headers['x-user-id'];
  const role = headers['x-user-role'];
  const email = headers['x-user-email'];

  if (
    typeof tenantId !== 'string' ||
    typeof userId !== 'string' ||
    typeof role !== 'string' ||
    typeof email !== 'string'
  ) {
    throw new UnauthorizedError('Missing tenant or user context headers');
  }

  return {
    tenantId,
    userId,
    role: role as UserRole,
    email,
  };
}
