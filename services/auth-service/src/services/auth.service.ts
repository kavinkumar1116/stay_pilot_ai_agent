import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { SystemRole, TenantStatus, UserStatus } from '../generated/prisma/index.js';
import {
  ConflictError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
} from '@staypilot/shared-errors';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '@staypilot/shared-auth';
import { UserRole } from '@staypilot/shared-types';
import { env } from '../config/env.js';
import { AuthRepository } from '../repositories/auth.repository.js';

function hashToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function slugify(input: string): string {
  const base = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${base || 'pg'}-${suffix}`;
}

export class AuthService {
  constructor(private readonly repo = new AuthRepository()) {}

  async registerOwner(input: {
    name: string;
    email: string;
    phone?: string;
    password: string;
    pgName: string;
  }) {
    const existing = await this.repo.findUserByEmail(input.email);
    if (existing) {
      throw new ConflictError('An account with this email already exists');
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const { tenant, user } = await this.repo.createTenantWithOwner({
      pgName: input.pgName,
      slug: slugify(input.pgName),
      ownerName: input.name,
      email: input.email,
      phone: input.phone,
      passwordHash,
    });

    const tokens = await this.issueTokens(user.id, tenant.id, user.role as unknown as UserRole, user.email);

    return {
      user: {
        id: user.id,
        tenantId: tenant.id,
        name: user.name,
        email: user.email,
        role: user.role,
        tenantName: tenant.name,
      },
      ...tokens,
    };
  }

  async login(input: { email: string; password: string; role?: string }, ipAddress?: string) {
    const user = await this.repo.findUserByEmail(input.email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new ForbiddenError('Your account is inactive. Contact administrator.');
    }

    if (user.tenant.status !== TenantStatus.ACTIVE && user.role !== SystemRole.SUPER_ADMIN) {
      throw new ForbiddenError('Your organization account is suspended or inactive.');
    }

    if (input.role && user.role !== input.role) {
      throw new ForbiddenError(`This login portal is restricted to ${input.role} accounts`);
    }

    const valid = await bcrypt.compare(input.password, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError('Invalid email or password');
    }

    await this.repo.updateLastLogin(user.id);
    await this.repo.createAuditLog({
      tenantId: user.tenantId,
      actorId: user.id,
      action: 'USER_LOGIN',
      entity: 'User',
      entityId: user.id,
      ipAddress,
    });

    const tokens = await this.issueTokens(
      user.id,
      user.tenantId,
      user.role as unknown as UserRole,
      user.email,
    );

    return {
      user: {
        id: user.id,
        tenantId: user.tenantId,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        tenantName: user.tenant.name,
      },
      ...tokens,
    };
  }

  async refresh(refreshToken: string) {
    if (!refreshToken) {
      throw new UnauthorizedError('Missing refresh token');
    }

    verifyRefreshToken(refreshToken, env.jwtRefreshSecret);
    const tokenHash = hashToken(refreshToken);
    const stored = await this.repo.findValidRefreshToken(tokenHash);
    if (!stored || stored.user.status !== UserStatus.ACTIVE) {
      throw new UnauthorizedError('Refresh token is invalid or revoked');
    }

    // Rotate refresh token
    await this.repo.revokeRefreshToken(tokenHash);
    const tokens = await this.issueTokens(
      stored.user.id,
      stored.user.tenantId,
      stored.user.role as unknown as UserRole,
      stored.user.email,
    );

    return {
      user: {
        id: stored.user.id,
        tenantId: stored.user.tenantId,
        name: stored.user.name,
        email: stored.user.email,
        role: stored.user.role,
        tenantName: stored.user.tenant.name,
      },
      ...tokens,
    };
  }

  async logout(refreshToken?: string) {
    if (refreshToken) {
      await this.repo.revokeRefreshToken(hashToken(refreshToken));
    }
  }

  async getProfile(userId: string) {
    const user = await this.repo.findUserById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }
    return {
      id: user.id,
      tenantId: user.tenantId,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
      tenantName: user.tenant.name,
      tenantStatus: user.tenant.status,
      lastLoginAt: user.lastLoginAt,
    };
  }

  async forgotPassword(email: string) {
    const user = await this.repo.findUserByEmail(email);
    if (!user) {
      // Do not leak user existence
      return { message: 'If an account exists, a password reset link has been generated.' };
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    await this.repo.createPasswordResetToken(user.id, hashToken(rawToken), expiresAt);

    return {
      message: 'If an account exists, a password reset link has been generated.',
      ...(env.nodeEnv !== 'production' ? { devResetToken: rawToken } : {}),
    };
  }

  async resetPassword(token: string, newPassword: string) {
    const record = await this.repo.findValidPasswordResetToken(hashToken(token));
    if (!record) {
      throw new UnauthorizedError('Invalid or expired password reset token');
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await this.repo.updatePassword(record.userId, passwordHash);
    await this.repo.markPasswordResetUsed(record.id);
    await this.repo.revokeAllUserRefreshTokens(record.userId);
  }

  async changePassword(userId: string, currentPassword: string, newPassword: string) {
    const user = await this.repo.findUserById(userId);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const valid = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!valid) {
      throw new UnauthorizedError('Current password is incorrect');
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await this.repo.updatePassword(user.id, passwordHash);
    await this.repo.revokeAllUserRefreshTokens(user.id);
  }

  async createStaff(
    tenantId: string,
    actorId: string,
    input: { name: string; email: string; phone?: string; password: string; role: 'WARDEN' | 'OWNER' },
  ) {
    const existing = await this.repo.findUserByEmail(input.email);
    if (existing) {
      throw new ConflictError('Email already registered');
    }
    const passwordHash = await bcrypt.hash(input.password, 12);
    const staff = await this.repo.createUser({
      tenantId,
      name: input.name,
      email: input.email,
      phone: input.phone,
      passwordHash,
      role: input.role as SystemRole,
      createdBy: actorId,
    });
    return {
      id: staff.id,
      name: staff.name,
      email: staff.email,
      phone: staff.phone,
      role: staff.role,
      status: staff.status,
    };
  }

  async createResidentAccount(
    tenantId: string,
    actorId: string,
    input: { name: string; email: string; phone?: string; password: string },
  ) {
    const existing = await this.repo.findUserByEmail(input.email);
    if (existing) {
      throw new ConflictError('Email already registered');
    }
    const passwordHash = await bcrypt.hash(input.password, 12);
    const user = await this.repo.createUser({
      tenantId,
      name: input.name,
      email: input.email,
      phone: input.phone,
      passwordHash,
      role: SystemRole.RESIDENT,
      createdBy: actorId,
    });
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      status: user.status,
    };
  }

  async listStaff(tenantId: string) {
    return this.repo.listStaffByTenant(tenantId);
  }

  async toggleUserStatus(tenantId: string, targetUserId: string, status: UserStatus) {
    return this.repo.updateUserStatus(targetUserId, tenantId, status);
  }

  async updateStaff(
    tenantId: string,
    targetUserId: string,
    data: { name?: string; phone?: string; role?: 'WARDEN' | 'OWNER'; status?: 'ACTIVE' | 'INACTIVE' },
  ) {
    return this.repo.updateStaff(targetUserId, tenantId, {
      ...data,
      role: data.role as SystemRole | undefined,
      status: data.status as UserStatus | undefined,
    });
  }

  async deleteStaff(tenantId: string, actorId: string, targetUserId: string) {
    if (actorId === targetUserId) {
      throw new ForbiddenError('You cannot delete your own account');
    }
    return this.repo.deleteStaff(targetUserId, tenantId);
  }

  async listRoles(tenantId: string) {
    return this.repo.listRolesByTenant(tenantId);
  }

  async listAllTenants() {
    return this.repo.listAllTenants();
  }

  async updateTenantStatus(tenantId: string, status: TenantStatus, subscriptionPlan?: string) {
    return this.repo.updateTenantStatus(tenantId, status, subscriptionPlan);
  }

  private async issueTokens(userId: string, tenantId: string, role: UserRole, email: string) {
    const payload = { sub: userId, tenantId, role, email };
    const accessToken = signAccessToken(payload, env.jwtAccessSecret, env.jwtAccessExpiresIn);
    const refreshToken = signRefreshToken(payload, env.jwtRefreshSecret, env.jwtRefreshExpiresIn);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
    await this.repo.saveRefreshToken(userId, hashToken(refreshToken), expiresAt);
    return { accessToken, refreshToken };
  }
}
