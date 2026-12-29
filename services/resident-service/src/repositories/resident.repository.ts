import { Prisma, ResidentStatus } from '../generated/prisma/index.js';
import { prisma } from '../config/database.js';

export class ResidentRepository {
  async listResidents(tenantId: string, search?: string, status?: ResidentStatus, propertyId?: string) {
    return prisma.resident.findMany({
      where: {
        tenantId,
        ...(status ? { status } : {}),
        ...(propertyId ? { propertyId } : {}),
        ...(search
          ? {
              OR: [
                { fullName: { contains: search, mode: 'insensitive' } },
                { residentCode: { contains: search, mode: 'insensitive' } },
                { mobileNumber: { contains: search, mode: 'insensitive' } },
              ],
            }
          : {}),
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getResidentById(id: string, tenantId: string) {
    return prisma.resident.findFirst({
      where: { id, tenantId },
      include: {
        allocations: { orderBy: { createdAt: 'desc' } },
        checkouts: { orderBy: { createdAt: 'desc' } },
      },
    });
  }

  async getResidentByUserId(userId: string, tenantId: string) {
    return prisma.resident.findFirst({
      where: { userId, tenantId },
      include: {
        allocations: { orderBy: { createdAt: 'desc' } },
        checkouts: { orderBy: { createdAt: 'desc' } },
      },
    });
  }

  async countResidents(tenantId: string) {
    return prisma.resident.count({ where: { tenantId } });
  }

  async createResident(data: Prisma.ResidentUncheckedCreateInput) {
    return prisma.resident.create({ data });
  }

  async updateResident(id: string, data: Prisma.ResidentUncheckedUpdateInput) {
    return prisma.resident.update({ where: { id }, data });
  }

  async recordAllocation(
    residentId: string,
    tenantId: string,
    allocationData: {
      propertyId: string;
      propertyName?: string;
      floorId?: string;
      roomId: string;
      roomNumber?: string;
      bedId: string;
      bedNumber?: string;
      monthlyRent: number;
      securityDeposit: number;
      startDate: Date;
      notes?: string;
      actorId: string;
    },
  ) {
    return prisma.$transaction(async (tx) => {
      await tx.residentAllocation.updateMany({
        where: { residentId, tenantId, isActive: true },
        data: { isActive: false, endDate: new Date() },
      });

      const allocation = await tx.residentAllocation.create({
        data: {
          tenantId,
          residentId,
          propertyId: allocationData.propertyId,
          propertyName: allocationData.propertyName,
          roomId: allocationData.roomId,
          roomNumber: allocationData.roomNumber,
          bedId: allocationData.bedId,
          bedNumber: allocationData.bedNumber,
          monthlyRent: allocationData.monthlyRent,
          securityDeposit: allocationData.securityDeposit,
          startDate: allocationData.startDate,
          isActive: true,
          notes: allocationData.notes,
          createdBy: allocationData.actorId,
        },
      });

      const resident = await tx.resident.update({
        where: { id: residentId },
        data: {
          propertyId: allocationData.propertyId,
          propertyName: allocationData.propertyName,
          floorId: allocationData.floorId,
          roomId: allocationData.roomId,
          roomNumber: allocationData.roomNumber,
          bedId: allocationData.bedId,
          bedNumber: allocationData.bedNumber,
          monthlyRent: allocationData.monthlyRent,
          securityDeposit: allocationData.securityDeposit,
          status: ResidentStatus.ACTIVE,
          updatedBy: allocationData.actorId,
        },
      });

      return { resident, allocation };
    });
  }

  async recordCheckout(
    residentId: string,
    tenantId: string,
    data: {
      allocationId?: string;
      checkoutDate: Date;
      pendingRent: number;
      depositAmount: number;
      deductionAmount: number;
      refundAmount: number;
      remarks?: string;
      processedBy: string;
    },
  ) {
    return prisma.$transaction(async (tx) => {
      await tx.residentAllocation.updateMany({
        where: { residentId, tenantId, isActive: true },
        data: { isActive: false, endDate: data.checkoutDate },
      });

      const checkout = await tx.residentCheckout.create({
        data: {
          tenantId,
          residentId,
          allocationId: data.allocationId,
          checkoutDate: data.checkoutDate,
          pendingRent: data.pendingRent,
          depositAmount: data.depositAmount,
          deductionAmount: data.deductionAmount,
          refundAmount: data.refundAmount,
          remarks: data.remarks,
          processedBy: data.processedBy,
        },
      });

      const resident = await tx.resident.update({
        where: { id: residentId },
        data: {
          status: ResidentStatus.CHECKED_OUT,
          bedId: null,
          bedNumber: null,
          updatedBy: data.processedBy,
        },
      });

      return { resident, checkout };
    });
  }
}
