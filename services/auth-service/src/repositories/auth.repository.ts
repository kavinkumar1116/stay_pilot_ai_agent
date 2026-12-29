import { Prisma, SystemRole, TenantStatus, UserStatus } from '../generated/prisma/index.js';
import { prisma } from '../config/database.js';

export class AuthRepository {
  async findUserByEmail(email: string) {
    return prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: { tenant: true },
    });
  }

  async findUserById(id: string) {
    return prisma.user.findUnique({
      where: { id },
      include: { tenant: true },
    });
  }

  async createTenantWithOwner(data: {
    pgName: string;
    slug: string;
    ownerName: string;
    email: string;
    phone?: string;
    passwordHash: string;
  }) {
    return prisma.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          name: data.pgName,
          slug: data.slug,
          ownerName: data.ownerName,
          email: data.email.toLowerCase(),
          phone: data.phone,
        },
      });

      const ownerRole = await tx.role.create({
        data: {
          tenantId: tenant.id,
          name: 'OWNER',
          description: 'PG Owner with full tenant permissions',
          isSystem: true,
        },
      });

      await tx.role.createMany({
        data: [
          { tenantId: tenant.id, name: 'WARDEN', description: 'Property Warden', isSystem: true },
          { tenantId: tenant.id, name: 'RESIDENT', description: 'PG Resident', isSystem: true },
        ],
      });

      const user = await tx.user.create({
        data: {
          tenantId: tenant.id,
          name: data.ownerName,
          email: data.email.toLowerCase(),
          phone: data.phone,
          passwordHash: data.passwordHash,
          role: SystemRole.OWNER,
        },
      });

      await tx.userRoleMap.create({
        data: { userId: user.id, roleId: ownerRole.id },
      });

      await tx.auditLog.create({
        data: {
          tenantId: tenant.id,
          actorId: user.id,
          action: 'TENANT_REGISTERED',
          entity: 'Tenant',
          entityId: tenant.id,
        },
      });

      return { tenant, user };
    });
  }

  async createUser(data: {
    tenantId: string;
    name: string;
    email: string;
    phone?: string;
    passwordHash: string;
    role: SystemRole;
    createdBy?: string;
  }) {
    return prisma.user.create({
      data: {
        ...data,
        email: data.email.toLowerCase(),
      },
    });
  }

  async saveRefreshToken(userId: string, tokenHash: string, expiresAt: Date) {
    return prisma.refreshToken.create({
      data: { userId, tokenHash, expiresAt },
    });
  }

  async findValidRefreshToken(tokenHash: string) {
    return prisma.refreshToken.findFirst({
      where: {
        tokenHash,
        revokedAt: null,
        expiresAt: { gt: new Date() },
      },
      include: { user: { include: { tenant: true } } },
    });
  }

  async revokeRefreshToken(tokenHash: string) {
    return prisma.refreshToken.updateMany({
      where: { tokenHash, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async revokeAllUserRefreshTokens(userId: string) {
    return prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }

  async updateLastLogin(userId: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { lastLoginAt: new Date() },
    });
  }

  async updatePassword(userId: string, passwordHash: string) {
    return prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });
  }

  async createPasswordResetToken(userId: string, tokenHash: string, expiresAt: Date) {
    return prisma.passwordResetToken.create({
      data: { userId, tokenHash, expiresAt },
    });
  }

  async findValidPasswordResetToken(tokenHash: string) {
    return prisma.passwordResetToken.findFirst({
      where: { tokenHash, usedAt: null, expiresAt: { gt: new Date() } },
      include: { user: true },
    });
  }

  async markPasswordResetUsed(id: string) {
    return prisma.passwordResetToken.update({
      where: { id },
      data: { usedAt: new Date() },
    });
  }

  async listStaffByTenant(tenantId: string) {
    return prisma.user.findMany({
      where: { tenantId, role: { in: [SystemRole.OWNER, SystemRole.WARDEN] } },
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        role: true,
        status: true,
        lastLoginAt: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateUserStatus(id: string, tenantId: string, status: UserStatus) {
    return prisma.user.updateMany({
      where: { id, tenantId },
      data: { status },
    });
  }

  async updateStaff(
    id: string,
    tenantId: string,
    data: { name?: string; phone?: string; role?: SystemRole; status?: UserStatus },
  ) {
    return prisma.user.updateMany({
      where: { id, tenantId, role: { in: [SystemRole.OWNER, SystemRole.WARDEN] } },
      data,
    });
  }

  async deleteStaff(id: string, tenantId: string) {
    return prisma.user.deleteMany({
      where: { id, tenantId, role: { in: [SystemRole.OWNER, SystemRole.WARDEN] } },
    });
  }

  async listRolesByTenant(tenantId: string) {
    return prisma.role.findMany({
      where: { tenantId },
      include: { rolePermissions: { include: { permission: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async listAllTenants() {
    return prisma.tenant.findMany({
      include: { _count: { select: { users: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateTenantStatus(id: string, status: TenantStatus, subscriptionPlan?: string) {
    return prisma.tenant.update({
      where: { id },
      data: {
        status,
        ...(subscriptionPlan ? { subscriptionPlan } : {}),
      },
    });
  }

  async createAuditLog(data: {
    tenantId: string;
    actorId?: string;
    action: string;
    entity: string;
    entityId?: string;
    metadata?: Prisma.InputJsonValue;
    ipAddress?: string;
  }) {
    return prisma.auditLog.create({ data });
  }
}
