import crypto from 'node:crypto';
import { DepositStatus, DepositTxType, InvoiceStatus, MasterStatus, Prisma } from '../generated/prisma/index.js';
import { BadRequestError, ConflictError, NotFoundError } from '@staypilot/shared-errors';
import { prisma } from '../config/database.js';

export class BillingRepository {
  // Masters
  async listRentTypes(tenantId: string) {
    return prisma.rentType.findMany({ where: { tenantId }, orderBy: { name: 'asc' } });
  }
  async createRentType(tenantId: string, data: { name: string; billingFrequency: string; description?: string }) {
    return prisma.rentType.create({ data: { ...data, tenantId } });
  }
  async toggleRentTypeStatus(id: string, tenantId: string, status: MasterStatus) {
    return prisma.rentType.updateMany({ where: { id, tenantId }, data: { status } });
  }

  async listPaymentModes(tenantId: string, propertyId?: string) {
    return prisma.paymentMode.findMany({
      where: { tenantId, ...(propertyId ? { propertyId } : {}) },
      orderBy: { createdAt: 'desc' },
    });
  }
  async createPaymentMode(
    tenantId: string,
    data: {
      propertyId: string;
      propertyName?: string;
      provider: string;
      name?: string;
      upiId?: string;
      merchantName?: string;
      razorpayKeyId?: string;
      razorpayKeySecret?: string;
    },
  ) {
    return prisma.paymentMode.create({
      data: {
        tenantId,
        propertyId: data.propertyId,
        propertyName: data.propertyName,
        provider: data.provider,
        name: data.name || data.provider,
        upiId: data.upiId,
        merchantName: data.merchantName,
        razorpayKeyId: data.razorpayKeyId,
        razorpayKeySecret: data.razorpayKeySecret,
      },
    });
  }
  async updatePaymentMode(id: string, tenantId: string, data: Prisma.PaymentModeUncheckedUpdateInput) {
    const existing = await prisma.paymentMode.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Payment mode not found');
    return prisma.paymentMode.update({ where: { id }, data });
  }
  async deletePaymentMode(id: string, tenantId: string) {
    const existing = await prisma.paymentMode.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Payment mode not found');
    return prisma.paymentMode.delete({ where: { id } });
  }

  // Rent Configurations
  async listRentConfigs(tenantId: string, propertyId?: string) {
    return prisma.rentConfiguration.findMany({
      where: { tenantId, ...(propertyId ? { propertyId } : {}) },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createRentConfig(data: Prisma.RentConfigurationUncheckedCreateInput) {
    return prisma.rentConfiguration.create({ data });
  }

  async updateRentConfig(id: string, tenantId: string, data: Prisma.RentConfigurationUncheckedUpdateInput) {
    const existing = await prisma.rentConfiguration.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Rent configuration not found');
    return prisma.rentConfiguration.update({ where: { id }, data });
  }

  async deleteRentConfig(id: string, tenantId: string) {
    const existing = await prisma.rentConfiguration.findFirst({ where: { id, tenantId } });
    if (!existing) throw new NotFoundError('Rent configuration not found');
    return prisma.rentConfiguration.delete({ where: { id } });
  }

  // Resident Rent Assignment & History
  async assignOrUpdateResidentRent(
    tenantId: string,
    residentId: string,
    actorId: string,
    data: {
      residentName?: string;
      propertyId: string;
      roomId?: string;
      roomNumber?: string;
      monthlyRent: number;
      securityDeposit: number;
      rentStartDate: Date;
      billingCycle: string;
      dueDay: number;
      discount: number;
      reason?: string;
    },
  ) {
    return prisma.$transaction(async (tx) => {
      const existing = await tx.residentRentAssignment.findUnique({
        where: { tenantId_residentId: { tenantId, residentId } },
      });

      if (existing) {
        const updated = await tx.residentRentAssignment.update({
          where: { id: existing.id },
          data: {
            residentName: data.residentName ?? existing.residentName,
            propertyId: data.propertyId,
            roomId: data.roomId ?? existing.roomId,
            roomNumber: data.roomNumber ?? existing.roomNumber,
            monthlyRent: new Prisma.Decimal(data.monthlyRent),
            securityDeposit: new Prisma.Decimal(data.securityDeposit),
            dueDay: data.dueDay,
            discount: new Prisma.Decimal(data.discount),
          },
        });

        await tx.residentRentHistory.create({
          data: {
            tenantId,
            residentId,
            assignmentId: updated.id,
            previousRent: existing.monthlyRent,
            newRent: new Prisma.Decimal(data.monthlyRent),
            reason: data.reason || 'Rent updated',
            changedBy: actorId,
          },
        });

        return updated;
      }

      const created = await tx.residentRentAssignment.create({
        data: {
          tenantId,
          residentId,
          residentName: data.residentName,
          propertyId: data.propertyId,
          roomId: data.roomId,
          roomNumber: data.roomNumber,
          monthlyRent: new Prisma.Decimal(data.monthlyRent),
          securityDeposit: new Prisma.Decimal(data.securityDeposit),
          rentStartDate: data.rentStartDate,
          billingCycle: data.billingCycle,
          dueDay: data.dueDay,
          discount: new Prisma.Decimal(data.discount),
        },
      });

      await tx.residentRentHistory.create({
        data: {
          tenantId,
          residentId,
          assignmentId: created.id,
          previousRent: new Prisma.Decimal(0),
          newRent: new Prisma.Decimal(data.monthlyRent),
          reason: data.reason || 'Initial rent assignment',
          changedBy: actorId,
        },
      });

      return created;
    });
  }

  async listRentAssignments(tenantId: string, propertyId?: string) {
    return prisma.residentRentAssignment.findMany({
      where: { tenantId, ...(propertyId ? { propertyId } : {}) },
      include: { history: { orderBy: { createdAt: 'desc' } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getResidentRentHistory(tenantId: string, residentId: string) {
    return prisma.residentRentHistory.findMany({
      where: { tenantId, residentId },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Invoices
  async listInvoices(
    tenantId: string,
    filters: { propertyId?: string; residentId?: string; status?: InvoiceStatus; month?: number; year?: number },
  ) {
    return prisma.invoice.findMany({
      where: {
        tenantId,
        ...(filters.propertyId ? { propertyId: filters.propertyId } : {}),
        ...(filters.residentId ? { residentId: filters.residentId } : {}),
        ...(filters.status ? { status: filters.status } : {}),
        ...(filters.month ? { billingMonth: filters.month } : {}),
        ...(filters.year ? { billingYear: filters.year } : {}),
      },
      include: { items: true, payments: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getInvoiceById(id: string, tenantId: string) {
    return prisma.invoice.findFirst({
      where: { id, tenantId },
      include: { items: true, payments: true },
    });
  }

  async createInvoice(
    tenantId: string,
    actorId: string,
    data: {
      propertyId: string;
      residentId: string;
      residentName?: string;
      roomNumber?: string;
      billingMonth: number;
      billingYear: number;
      baseRent: number;
      additionalCharges: number;
      discount: number;
      lateFee: number;
      dueDate: Date;
      notes?: string;
    },
  ) {
    const existing = await prisma.invoice.findUnique({
      where: {
        tenantId_residentId_billingMonth_billingYear: {
          tenantId,
          residentId: data.residentId,
          billingMonth: data.billingMonth,
          billingYear: data.billingYear,
        },
      },
    });
    if (existing) {
      throw new ConflictError('An invoice already exists for this resident and billing period');
    }

    const base = new Prisma.Decimal(data.baseRent);
    const charges = new Prisma.Decimal(data.additionalCharges);
    const disc = new Prisma.Decimal(data.discount);
    const late = new Prisma.Decimal(data.lateFee);
    const total = base.plus(charges).plus(late).minus(disc);

    if (total.lessThan(0)) {
      throw new BadRequestError('Total invoice amount cannot be negative');
    }

    const invoiceNumber = `INV-${data.billingYear}${String(data.billingMonth).padStart(2, '0')}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;

    return prisma.$transaction(async (tx) => {
      const invoice = await tx.invoice.create({
        data: {
          tenantId,
          invoiceNumber,
          propertyId: data.propertyId,
          residentId: data.residentId,
          residentName: data.residentName,
          roomNumber: data.roomNumber,
          billingMonth: data.billingMonth,
          billingYear: data.billingYear,
          baseRent: base,
          additionalCharges: charges,
          discount: disc,
          lateFee: late,
          totalAmount: total,
          paidAmount: new Prisma.Decimal(0),
          outstandingAmount: total,
          dueDate: data.dueDate,
          notes: data.notes,
          status: InvoiceStatus.UNPAID,
          createdBy: actorId,
          items: {
            create: [
              { description: 'Monthly Base Rent', amount: base },
              ...(charges.greaterThan(0) ? [{ description: 'Additional Charges', amount: charges }] : []),
              ...(late.greaterThan(0) ? [{ description: 'Late Fee', amount: late }] : []),
            ],
          },
        },
        include: { items: true },
      });

      await tx.auditLog.create({
        data: {
          tenantId,
          actorId,
          action: 'INVOICE_CREATED',
          entity: 'Invoice',
          entityId: invoice.id,
          metadata: { invoiceNumber, totalAmount: total.toString() },
        },
      });

      return invoice;
    });
  }

  async generateMonthlyInvoices(
    tenantId: string,
    actorId: string,
    billingMonth: number,
    billingYear: number,
    propertyId?: string,
  ) {
    const assignments = await prisma.residentRentAssignment.findMany({
      where: {
        tenantId,
        status: MasterStatus.ACTIVE,
        ...(propertyId ? { propertyId } : {}),
      },
    });

    const created: unknown[] = [];
    const skipped: string[] = [];

    for (const a of assignments) {
      try {
        const dueDate = new Date(Date.UTC(billingYear, billingMonth - 1, a.dueDay));
        const inv = await this.createInvoice(tenantId, actorId, {
          propertyId: a.propertyId,
          residentId: a.residentId,
          residentName: a.residentName ?? undefined,
          roomNumber: a.roomNumber ?? undefined,
          billingMonth,
          billingYear,
          baseRent: Number(a.monthlyRent),
          additionalCharges: 0,
          discount: Number(a.discount),
          lateFee: 0,
          dueDate,
          notes: `Monthly rent for ${billingMonth}/${billingYear}`,
        });
        created.push(inv);
      } catch {
        skipped.push(a.residentId);
      }
    }

    return { createdCount: created.length, skippedCount: skipped.length, created };
  }

  // Payments
  async listPayments(tenantId: string, residentId?: string) {
    return prisma.payment.findMany({
      where: { tenantId, ...(residentId ? { residentId } : {}) },
      include: { invoice: { select: { invoiceNumber: true, billingMonth: true, billingYear: true } } },
      orderBy: { paymentDate: 'desc' },
    });
  }

  async getPaymentById(id: string, tenantId: string) {
    return prisma.payment.findFirst({
      where: { id, tenantId },
      include: { invoice: true },
    });
  }

  async recordPayment(
    tenantId: string,
    actorId: string,
    data: {
      invoiceId: string;
      amount: number;
      paymentMode: string;
      paymentDate?: Date;
      transactionRef?: string;
      remarks?: string;
      idempotencyKey?: string;
    },
  ) {
    return prisma.$transaction(async (tx) => {
      if (data.idempotencyKey) {
        const duplicate = await tx.payment.findUnique({
          where: { tenantId_idempotencyKey: { tenantId, idempotencyKey: data.idempotencyKey } },
        });
        if (duplicate) {
          throw new ConflictError('Duplicate payment submission detected');
        }
      }

      const invoice = await tx.invoice.findFirst({
        where: { id: data.invoiceId, tenantId },
      });
      if (!invoice) throw new NotFoundError('Invoice not found');

      const paymentAmount = new Prisma.Decimal(data.amount);
      if (paymentAmount.lessThanOrEqualTo(0)) {
        throw new BadRequestError('Payment amount must be greater than zero');
      }

      if (paymentAmount.greaterThan(invoice.outstandingAmount)) {
        throw new BadRequestError(
          `Payment amount (${paymentAmount.toString()}) exceeds outstanding balance (${invoice.outstandingAmount.toString()})`,
        );
      }

      const newPaid = invoice.paidAmount.plus(paymentAmount);
      const newOutstanding = invoice.totalAmount.minus(newPaid);
      const nextStatus = newOutstanding.equals(0)
        ? InvoiceStatus.PAID
        : InvoiceStatus.PARTIALLY_PAID;

      const paymentRef = `PAY-${Date.now().toString().slice(-6)}-${crypto
        .randomBytes(2)
        .toString('hex')
        .toUpperCase()}`;

      const payment = await tx.payment.create({
        data: {
          tenantId,
          paymentRef,
          idempotencyKey: data.idempotencyKey,
          residentId: invoice.residentId,
          residentName: invoice.residentName,
          invoiceId: invoice.id,
          paymentDate: data.paymentDate ?? new Date(),
          amount: paymentAmount,
          paymentMode: data.paymentMode,
          transactionRef: data.transactionRef,
          remarks: data.remarks,
          receivedBy: actorId,
        },
      });

      await tx.paymentAllocation.create({
        data: {
          paymentId: payment.id,
          invoiceId: invoice.id,
          amount: paymentAmount,
        },
      });

      const updatedInvoice = await tx.invoice.update({
        where: { id: invoice.id },
        data: {
          paidAmount: newPaid,
          outstandingAmount: newOutstanding,
          status: nextStatus,
        },
      });

      await tx.auditLog.create({
        data: {
          tenantId,
          actorId,
          action: 'PAYMENT_RECORDED',
          entity: 'Payment',
          entityId: payment.id,
          metadata: {
            invoiceId: invoice.id,
            amount: paymentAmount.toString(),
            newStatus: nextStatus,
          },
        },
      });

      return { payment, invoice: updatedInvoice };
    });
  }

  // Security Deposits
  async listDeposits(tenantId: string, propertyId?: string) {
    return prisma.securityDeposit.findMany({
      where: { tenantId, ...(propertyId ? { propertyId } : {}) },
      include: { transactions: { orderBy: { createdAt: 'desc' } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async processDepositTransaction(
    tenantId: string,
    actorId: string,
    data: {
      residentId: string;
      residentName?: string;
      propertyId: string;
      type: DepositTxType;
      amount: number;
      remarks?: string;
    },
  ) {
    return prisma.$transaction(async (tx) => {
      let deposit = await tx.securityDeposit.findUnique({
        where: { tenantId_residentId: { tenantId, residentId: data.residentId } },
      });

      const amt = new Prisma.Decimal(data.amount);

      if (!deposit) {
        deposit = await tx.securityDeposit.create({
          data: {
            tenantId,
            residentId: data.residentId,
            residentName: data.residentName,
            propertyId: data.propertyId,
            requiredAmount: amt,
            status: DepositStatus.PENDING,
          },
        });
      }

      let collected = deposit.collectedAmount;
      let deducted = deposit.deductedAmount;
      let refunded = deposit.refundedAmount;
      let status = deposit.status;

      if (data.type === DepositTxType.COLLECTION) {
        collected = collected.plus(amt);
        status = DepositStatus.COLLECTED;
      } else if (data.type === DepositTxType.DEDUCTION) {
        deducted = deducted.plus(amt);
      } else if (data.type === DepositTxType.REFUND) {
        const available = collected.minus(deducted).minus(refunded);
        if (amt.greaterThan(available)) {
          throw new BadRequestError('Refund amount exceeds available deposit balance');
        }
        refunded = refunded.plus(amt);
        status = refunded.plus(deducted).greaterThanOrEqualTo(collected)
          ? DepositStatus.REFUNDED
          : DepositStatus.PARTIALLY_REFUNDED;
      }

      const updated = await tx.securityDeposit.update({
        where: { id: deposit.id },
        data: {
          collectedAmount: collected,
          deductedAmount: deducted,
          refundedAmount: refunded,
          collectionDate: data.type === DepositTxType.COLLECTION ? new Date() : deposit.collectionDate,
          refundDate: data.type === DepositTxType.REFUND ? new Date() : deposit.refundDate,
          status,
        },
      });

      const txRecord = await tx.depositTransaction.create({
        data: {
          tenantId,
          depositId: deposit.id,
          type: data.type,
          amount: amt,
          remarks: data.remarks,
          processedBy: actorId,
        },
      });

      return { deposit: updated, transaction: txRecord };
    });
  }

  // Dashboard Metrics
  async getBillingSummary(
    tenantId: string,
    propertyId?: string,
    month?: number,
    year?: number,
    startDate?: Date,
    endDate?: Date,
  ) {
    const where: Prisma.InvoiceWhereInput = {
      tenantId,
      ...(propertyId ? { propertyId } : {}),
      ...(month ? { billingMonth: month } : {}),
      ...(year ? { billingYear: year } : {}),
      ...(startDate || endDate
        ? {
            invoiceDate: {
              ...(startDate ? { gte: startDate } : {}),
              ...(endDate ? { lte: endDate } : {}),
            },
          }
        : {}),
    };

    const [invoices, recentPayments] = await Promise.all([
      prisma.invoice.findMany({ where, orderBy: { createdAt: 'desc' } }),
      prisma.payment.findMany({
        where: { tenantId },
        orderBy: { paymentDate: 'desc' },
        take: 10,
      }),
    ]);

    let monthlyRevenue = new Prisma.Decimal(0);
    let pendingRent = new Prisma.Decimal(0);
    let overdueInvoices = 0;
    let paidInvoices = 0;
    let unpaidInvoices = 0;

    for (const inv of invoices) {
      monthlyRevenue = monthlyRevenue.plus(inv.paidAmount);
      pendingRent = pendingRent.plus(inv.outstandingAmount);
      if (inv.status === InvoiceStatus.PAID) paidInvoices += 1;
      else unpaidInvoices += 1;
      if (inv.status === InvoiceStatus.OVERDUE || (inv.outstandingAmount.greaterThan(0) && inv.dueDate < new Date())) {
        overdueInvoices += 1;
      }
    }

    return {
      monthlyRevenue: Number(monthlyRevenue),
      pendingRent: Number(pendingRent),
      overdueInvoices,
      paidInvoices,
      unpaidInvoices,
      recentInvoices: invoices.slice(0, 10),
      pendingRentList: invoices.filter((i) => i.outstandingAmount.greaterThan(0)).slice(0, 10),
      recentPayments,
    };
  }
}
