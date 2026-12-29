import { Request, Response } from 'express';
import { TenantStatus, UserStatus } from '../generated/prisma/index.js';
import { ValidationError } from '@staypilot/shared-errors';
import { assertRole, extractTenantContext } from '@staypilot/shared-auth';
import { UserRole } from '@staypilot/shared-types';
import { env } from '../config/env.js';
import { AuthService } from '../services/auth.service.js';
import {
  changePasswordSchema,
  createResidentUserSchema,
  createStaffSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
  updateStaffSchema,
  updateTenantStatusSchema,
} from '../validators/auth.validator.js';

const authService = new AuthService();

function setAuthCookies(res: Response, accessToken: string, refreshToken: string): void {
  const isProd = env.nodeEnv === 'production';
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000,
    path: '/',
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

function clearAuthCookies(res: Response): void {
  res.clearCookie('accessToken', { path: '/' });
  res.clearCookie('refreshToken', { path: '/' });
}

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid registration data', parsed.error.flatten());
    }
    const result = await authService.registerOwner(parsed.data);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    res.status(201).json({ success: true, data: result });
  }

  async login(req: Request, res: Response): Promise<void> {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid login credentials', parsed.error.flatten());
    }
    const result = await authService.login(parsed.data, req.ip);
    setAuthCookies(res, result.accessToken, result.refreshToken);
    res.status(200).json({ success: true, data: result });
  }

  async refresh(req: Request, res: Response): Promise<void> {
    const token = (req.cookies?.refreshToken as string | undefined) || (req.body?.refreshToken as string | undefined);
    const result = await authService.refresh(token || '');
    setAuthCookies(res, result.accessToken, result.refreshToken);
    res.status(200).json({ success: true, data: result });
  }

  async logout(req: Request, res: Response): Promise<void> {
    const token = (req.cookies?.refreshToken as string | undefined) || (req.body?.refreshToken as string | undefined);
    await authService.logout(token);
    clearAuthCookies(res);
    res.status(200).json({ success: true, message: 'Logged out successfully' });
  }

  async me(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const profile = await authService.getProfile(ctx.userId);
    res.status(200).json({ success: true, data: profile });
  }

  async forgotPassword(req: Request, res: Response): Promise<void> {
    const parsed = forgotPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid email', parsed.error.flatten());
    }
    const result = await authService.forgotPassword(parsed.data.email);
    res.status(200).json({ success: true, data: result });
  }

  async resetPassword(req: Request, res: Response): Promise<void> {
    const parsed = resetPasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid reset payload', parsed.error.flatten());
    }
    await authService.resetPassword(parsed.data.token, parsed.data.newPassword);
    res.status(200).json({ success: true, message: 'Password reset successful' });
  }

  async changePassword(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const parsed = changePasswordSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid password payload', parsed.error.flatten());
    }
    await authService.changePassword(ctx.userId, parsed.data.currentPassword, parsed.data.newPassword);
    res.status(200).json({ success: true, message: 'Password changed successfully' });
  }

  async listStaff(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.SUPER_ADMIN]);
    const staff = await authService.listStaff(ctx.tenantId);
    res.status(200).json({ success: true, data: staff });
  }

  async createStaff(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.SUPER_ADMIN]);
    const parsed = createStaffSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid staff payload', parsed.error.flatten());
    }
    const created = await authService.createStaff(ctx.tenantId, ctx.userId, parsed.data);
    res.status(201).json({ success: true, data: created });
  }

  async createResidentUser(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.WARDEN, UserRole.SUPER_ADMIN]);
    const parsed = createResidentUserSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid resident user payload', parsed.error.flatten());
    }
    const created = await authService.createResidentAccount(ctx.tenantId, ctx.userId, parsed.data);
    res.status(201).json({ success: true, data: created });
  }

  async updateStaffStatus(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.SUPER_ADMIN]);
    const status = req.body?.status === 'INACTIVE' ? UserStatus.INACTIVE : UserStatus.ACTIVE;
    await authService.toggleUserStatus(ctx.tenantId, String(req.params.id), status);
    res.status(200).json({ success: true, message: 'User status updated' });
  }

  async updateStaff(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.SUPER_ADMIN]);
    const parsed = updateStaffSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid staff update payload', parsed.error.flatten());
    }
    await authService.updateStaff(ctx.tenantId, String(req.params.id), parsed.data);
    res.status(200).json({ success: true, message: 'Staff updated' });
  }

  async deleteStaff(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.SUPER_ADMIN]);
    await authService.deleteStaff(ctx.tenantId, ctx.userId, String(req.params.id));
    res.status(200).json({ success: true, message: 'Staff deleted' });
  }

  async listRoles(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.OWNER, UserRole.SUPER_ADMIN]);
    const roles = await authService.listRoles(ctx.tenantId);
    res.status(200).json({ success: true, data: roles });
  }

  async listTenants(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.SUPER_ADMIN]);
    const tenants = await authService.listAllTenants();
    res.status(200).json({ success: true, data: tenants });
  }

  async updateTenantStatus(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, [UserRole.SUPER_ADMIN]);
    const parsed = updateTenantStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      throw new ValidationError('Invalid tenant status', parsed.error.flatten());
    }
    const updated = await authService.updateTenantStatus(
      String(req.params.id),
      parsed.data.status as TenantStatus,
      parsed.data.subscriptionPlan,
    );
    res.status(200).json({ success: true, data: updated });
  }
}
