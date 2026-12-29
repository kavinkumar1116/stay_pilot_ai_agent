import { TenantContext } from '@staypilot/shared-types';
import { env } from '../config/env.js';
import { BillingRepository } from '../repositories/billing.repository.js';

export class DashboardService {
  constructor(private readonly billingRepo = new BillingRepository()) {}

  private async fetchServiceJson<T>(url: string, ctx: TenantContext): Promise<T | null> {
    try {
      const res = await fetch(url, {
        headers: {
          'x-tenant-id': ctx.tenantId,
          'x-user-id': ctx.userId,
          'x-user-role': ctx.role,
          'x-user-email': ctx.email,
        },
      });
      if (!res.ok) return null;
      const body = (await res.json()) as { data?: T };
      return body.data ?? null;
    } catch {
      return null;
    }
  }

  async getSummary(
    ctx: TenantContext,
    propertyId?: string,
    month?: number,
    year?: number,
    startDate?: Date,
    endDate?: Date,
  ) {
    const propertyQuery = propertyId ? `?propertyId=${encodeURIComponent(propertyId)}` : '';
    const [availability, residents, billing] = await Promise.all([
      this.fetchServiceJson<{
        summary: {
          totalProperties: number;
          totalRooms: number;
          totalBeds: number;
          occupiedBeds: number;
          availableBeds: number;
          occupancyPercentage: number;
        };
      }>(`${env.propertyServiceUrl}/api/v1/rooms/availability${propertyQuery}`, ctx),
      this.fetchServiceJson<Array<{ id: string; status: string; fullName: string; roomNumber?: string; joiningDate: string }>>(
        `${env.residentServiceUrl}/api/v1/residents${propertyQuery}`,
        ctx,
      ),
      this.billingRepo.getBillingSummary(ctx.tenantId, propertyId, month, year, startDate, endDate),
    ]);

    const occ = availability?.summary ?? {
      totalProperties: 0,
      totalRooms: 0,
      totalBeds: 0,
      occupiedBeds: 0,
      availableBeds: 0,
      occupancyPercentage: 0,
    };

    const residentList = residents ?? [];

    return {
      cards: {
        totalProperties: occ.totalProperties,
        totalRooms: occ.totalRooms,
        totalBeds: occ.totalBeds,
        occupiedBeds: occ.occupiedBeds,
        availableBeds: occ.availableBeds,
        occupancyPercentage: occ.occupancyPercentage,
        totalResidents: residentList.length,
        monthlyRevenue: billing.monthlyRevenue,
        pendingRent: billing.pendingRent,
        overdueInvoices: billing.overdueInvoices,
      },
      charts: {
        paidVsPending: [
          { name: 'Paid', value: billing.paidInvoices },
          { name: 'Pending', value: billing.unpaidInvoices },
        ],
      },
      tables: {
        recentResidents: residentList.slice(0, 5),
        recentPayments: billing.recentPayments,
        pendingRentCollection: billing.pendingRentList,
        recentInvoices: billing.recentInvoices,
      },
    };
  }
}
