export interface TenantContext {
  tenantId: string;
  userId: string;
  role: UserRole;
  email: string;
}

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  OWNER = 'OWNER',
  WARDEN = 'WARDEN',
  RESIDENT = 'RESIDENT',
}
