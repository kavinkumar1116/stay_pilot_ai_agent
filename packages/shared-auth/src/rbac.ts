import { UserRole } from '@staypilot/shared-types';
import { ForbiddenError } from '@staypilot/shared-errors';

export function assertRole(userRole: UserRole, allowedRoles: UserRole[]): void {
  if (!allowedRoles.includes(userRole)) {
    throw new ForbiddenError('Insufficient permissions for this action');
  }
}
