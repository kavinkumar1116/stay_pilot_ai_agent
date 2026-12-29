import { Request, Response } from 'express';
import { ResidentStatus } from '../generated/prisma/index.js';
import { assertRole, extractTenantContext } from '@staypilot/shared-auth';
import { UserRole } from '@staypilot/shared-types';
import { NotFoundError, ValidationError } from '@staypilot/shared-errors';
import { ResidentRepository } from '../repositories/resident.repository.js';
import { ResidentService } from '../services/resident.service.js';
import {
  allocateBedSchema,
  checkoutResidentSchema,
  createResidentSchema,
  updateResidentSchema,
} from '../validators/resident.validator.js';

const repo = new ResidentRepository();
const service = new ResidentService(repo);
const OWNER_STAFF = [UserRole.OWNER, UserRole.WARDEN, UserRole.SUPER_ADMIN];

export class ResidentController {
  async listResidents(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const search = typeof req.query.search === 'string' ? req.query.search : undefined;
    const status = typeof req.query.status === 'string' ? (req.query.status as ResidentStatus) : undefined;
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const data = await repo.listResidents(ctx.tenantId, search, status, propertyId);
    res.json({ success: true, data });
  }

  async getMyProfile(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const resident = await repo.getResidentByUserId(ctx.userId, ctx.tenantId);
    if (!resident) throw new NotFoundError('Resident profile not found for this user');
    res.json({ success: true, data: resident });
  }

  async getResident(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const resident = await repo.getResidentById(String(req.params.id), ctx.tenantId);
    if (!resident) throw new NotFoundError('Resident not found');
    res.json({ success: true, data: resident });
  }

  async createResident(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createResidentSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid resident data', parsed.error.flatten());
    const residentCode = await service.generateResidentCode(ctx.tenantId);
    const created = await repo.createResident({
      ...parsed.data,
      email: parsed.data.email || null,
      dateOfBirth: parsed.data.dateOfBirth ? new Date(parsed.data.dateOfBirth) : null,
      joiningDate: parsed.data.joiningDate ? new Date(parsed.data.joiningDate) : new Date(),
      expectedCheckoutDate: parsed.data.expectedCheckoutDate
        ? new Date(parsed.data.expectedCheckoutDate)
        : null,
      residentCode,
      tenantId: ctx.tenantId,
      createdBy: ctx.userId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateResident(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const existing = await repo.getResidentById(String(req.params.id), ctx.tenantId);
    if (!existing) throw new NotFoundError('Resident not found');
    const parsed = updateResidentSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid resident update', parsed.error.flatten());
    const updated = await repo.updateResident(existing.id, {
      ...parsed.data,
      dateOfBirth: parsed.data.dateOfBirth ? new Date(parsed.data.dateOfBirth) : undefined,
      joiningDate: parsed.data.joiningDate ? new Date(parsed.data.joiningDate) : undefined,
      expectedCheckoutDate: parsed.data.expectedCheckoutDate
        ? new Date(parsed.data.expectedCheckoutDate)
        : undefined,
      updatedBy: ctx.userId,
    });
    res.json({ success: true, data: updated });
  }

  async allocateOrAdmit(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = allocateBedSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid allocation payload', parsed.error.flatten());
    const result = await service.allocateOrTransferBed(String(req.params.id), ctx, parsed.data);
    res.json({ success: true, data: result });
  }

  async checkout(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = checkoutResidentSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid checkout payload', parsed.error.flatten());
    const result = await service.checkoutResident(String(req.params.id), ctx, parsed.data);
    res.json({ success: true, data: result });
  }
}
