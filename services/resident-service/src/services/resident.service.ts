import { TenantContext } from '@staypilot/shared-types';
import { AppError, ConflictError, ErrorCode, NotFoundError } from '@staypilot/shared-errors';
import { env } from '../config/env.js';
import { ResidentRepository } from '../repositories/resident.repository.js';

export class ResidentService {
  constructor(private readonly repo = new ResidentRepository()) {}

  private async callPropertyService(
    path: string,
    method: 'POST',
    ctx: TenantContext,
    body?: Record<string, unknown>,
  ) {
    const res = await fetch(`${env.propertyServiceUrl}${path}`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'x-tenant-id': ctx.tenantId,
        'x-user-id': ctx.userId,
        'x-user-role': ctx.role,
        'x-user-email': ctx.email,
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!res.ok) {
      const payload = (await res.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      const message = payload.error?.message || 'Property service bed operation failed';
      if (res.status === 409) throw new ConflictError(message);
      throw new AppError(message, res.status, ErrorCode.BAD_REQUEST);
    }
    return res.json();
  }

  async generateResidentCode(tenantId: string): Promise<string> {
    const count = await this.repo.countResidents(tenantId);
    return `RES-${String(count + 1).padStart(4, '0')}`;
  }

  async allocateOrTransferBed(
    residentId: string,
    ctx: TenantContext,
    input: {
      propertyId: string;
      propertyName?: string;
      floorId?: string;
      roomId: string;
      roomNumber?: string;
      bedId: string;
      bedNumber?: string;
      monthlyRent: number;
      securityDeposit: number;
      startDate?: string;
      notes?: string;
    },
  ) {
    const resident = await this.repo.getResidentById(residentId, ctx.tenantId);
    if (!resident) throw new NotFoundError('Resident not found');

    const previousBedId = resident.bedId;

    // 1. Reserve target bed in property-service
    await this.callPropertyService(`/api/v1/beds/${input.bedId}/allocate`, 'POST', ctx, {
      residentId: resident.id,
      residentName: resident.fullName,
    });

    try {
      // 2. Save allocation in resident-service
      const result = await this.repo.recordAllocation(resident.id, ctx.tenantId, {
        ...input,
        startDate: input.startDate ? new Date(input.startDate) : new Date(),
        actorId: ctx.userId,
      });

      // 3. If transferring from a previous bed, release the old bed
      if (previousBedId && previousBedId !== input.bedId) {
        await this.callPropertyService(`/api/v1/beds/${previousBedId}/release`, 'POST', ctx).catch(
          () => undefined,
        );
      }

      return result;
    } catch (err) {
      // Compensating action: release newly allocated bed if DB persistence fails
      await this.callPropertyService(`/api/v1/beds/${input.bedId}/release`, 'POST', ctx).catch(
        () => undefined,
      );
      throw err;
    }
  }

  async checkoutResident(
    residentId: string,
    ctx: TenantContext,
    input: {
      checkoutDate?: string;
      pendingRent: number;
      depositAmount: number;
      deductionAmount: number;
      refundAmount: number;
      remarks?: string;
    },
  ) {
    const resident = await this.repo.getResidentById(residentId, ctx.tenantId);
    if (!resident) throw new NotFoundError('Resident not found');

    const activeAllocation = resident.allocations.find((a) => a.isActive);
    const bedIdToRelease = resident.bedId;

    const result = await this.repo.recordCheckout(resident.id, ctx.tenantId, {
      allocationId: activeAllocation?.id,
      checkoutDate: input.checkoutDate ? new Date(input.checkoutDate) : new Date(),
      pendingRent: input.pendingRent,
      depositAmount: input.depositAmount,
      deductionAmount: input.deductionAmount,
      refundAmount: input.refundAmount,
      remarks: input.remarks,
      processedBy: ctx.userId,
    });

    if (bedIdToRelease) {
      await this.callPropertyService(`/api/v1/beds/${bedIdToRelease}/release`, 'POST', ctx);
    }

    return result;
  }
}
