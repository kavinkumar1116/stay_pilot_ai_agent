import { TenantContext } from '@staypilot/shared-types';
import { ForbiddenError } from '@staypilot/shared-errors';

export function enforceTenantToolScope(requestedTenantId: string, context: TenantContext): void {
  if (requestedTenantId !== context.tenantId) {
    throw new ForbiddenError('Cross-tenant AI tool execution is prohibited');
  }
}
