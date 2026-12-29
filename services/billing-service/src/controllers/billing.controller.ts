import { Request, Response } from 'express';
import { DepositTxType, InvoiceStatus, MasterStatus } from '../generated/prisma/index.js';
import { assertRole, extractTenantContext } from '@staypilot/shared-auth';
import { UserRole } from '@staypilot/shared-types';
import { NotFoundError, ValidationError } from '@staypilot/shared-errors';
import { BillingRepository } from '../repositories/billing.repository.js';
import { DashboardService } from '../services/dashboard.service.js';
import { streamInvoicePdf } from '../utils/invoice-pdf.js';
import {
  assignResidentRentSchema,
  createInvoiceSchema,
  createPaymentModeSchema,
  createRentConfigSchema,
  createRentTypeSchema,
  depositTransactionSchema,
  generateMonthlyInvoicesSchema,
  recordPaymentSchema,
  updatePaymentModeSchema,
  updateRentConfigSchema,
} from '../validators/billing.validator.js';

const repo = new BillingRepository();
const dashboardService = new DashboardService(repo);
const OWNER_STAFF = [UserRole.OWNER, UserRole.WARDEN, UserRole.SUPER_ADMIN];

export class BillingController {
  // Masters
  async listRentTypes(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    res.json({ success: true, data: await repo.listRentTypes(ctx.tenantId) });
  }

  async createRentType(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createRentTypeSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid rent type', parsed.error.flatten());
    res.status(201).json({ success: true, data: await repo.createRentType(ctx.tenantId, parsed.data) });
  }

  async toggleRentType(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const status = req.body?.status === 'INACTIVE' ? MasterStatus.INACTIVE : MasterStatus.ACTIVE;
    await repo.toggleRentTypeStatus(String(req.params.id), ctx.tenantId, status);
    res.json({ success: true });
  }

  async listPaymentModes(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    res.json({ success: true, data: await repo.listPaymentModes(ctx.tenantId, propertyId) });
  }

  async createPaymentMode(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createPaymentModeSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid payment mode', parsed.error.flatten());
    res.status(201).json({ success: true, data: await repo.createPaymentMode(ctx.tenantId, parsed.data) });
  }

  async updatePaymentMode(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updatePaymentModeSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid payment mode update', parsed.error.flatten());
    const updated = await repo.updatePaymentMode(String(req.params.id), ctx.tenantId, parsed.data);
    res.json({ success: true, data: updated });
  }

  async deletePaymentMode(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deletePaymentMode(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Payment mode deleted' });
  }

  // Rent Configurations
  async listRentConfigs(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    res.json({ success: true, data: await repo.listRentConfigs(ctx.tenantId, propertyId) });
  }

  async createRentConfig(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createRentConfigSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid rent config', parsed.error.flatten());
    const created = await repo.createRentConfig({
      ...parsed.data,
      effectiveFrom: parsed.data.effectiveFrom ? new Date(parsed.data.effectiveFrom) : new Date(),
      tenantId: ctx.tenantId,
    });
    res.status(201).json({ success: true, data: created });
  }

  async updateRentConfig(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = updateRentConfigSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid rent config update', parsed.error.flatten());
    const updated = await repo.updateRentConfig(String(req.params.id), ctx.tenantId, {
      ...parsed.data,
      effectiveFrom: parsed.data.effectiveFrom ? new Date(parsed.data.effectiveFrom) : undefined,
    });
    res.json({ success: true, data: updated });
  }

  async deleteRentConfig(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    await repo.deleteRentConfig(String(req.params.id), ctx.tenantId);
    res.json({ success: true, message: 'Rent configuration deleted' });
  }

  // Resident Rent Assignment & History
  async listRentAssignments(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    res.json({ success: true, data: await repo.listRentAssignments(ctx.tenantId, propertyId) });
  }

  async assignResidentRent(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = assignResidentRentSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid rent assignment', parsed.error.flatten());
    const data = await repo.assignOrUpdateResidentRent(ctx.tenantId, String(req.params.id), ctx.userId, {
      ...parsed.data,
      rentStartDate: parsed.data.rentStartDate ? new Date(parsed.data.rentStartDate) : new Date(),
    });
    res.json({ success: true, data });
  }

  async getResidentRentHistory(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const data = await repo.getResidentRentHistory(ctx.tenantId, String(req.params.id));
    res.json({ success: true, data });
  }

  async getRentDues(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const residentId =
      ctx.role === UserRole.RESIDENT
        ? (typeof req.query.residentId === 'string' ? req.query.residentId : undefined)
        : typeof req.query.residentId === 'string'
          ? req.query.residentId
          : undefined;
    const invoices = await repo.listInvoices(ctx.tenantId, { residentId });
    res.json({
      success: true,
      data: invoices.filter((i) => Number(i.outstandingAmount) > 0),
    });
  }

  // Invoices
  async listInvoices(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const residentId = typeof req.query.residentId === 'string' ? req.query.residentId : undefined;
    const status = typeof req.query.status === 'string' ? (req.query.status as InvoiceStatus) : undefined;
    const month = typeof req.query.month === 'string' ? Number(req.query.month) : undefined;
    const year = typeof req.query.year === 'string' ? Number(req.query.year) : undefined;
    res.json({
      success: true,
      data: await repo.listInvoices(ctx.tenantId, { propertyId, residentId, status, month, year }),
    });
  }

  async getInvoice(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const invoice = await repo.getInvoiceById(String(req.params.id), ctx.tenantId);
    if (!invoice) throw new NotFoundError('Invoice not found');
    res.json({ success: true, data: invoice });
  }

  async downloadInvoicePdf(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const invoice = await repo.getInvoiceById(String(req.params.id), ctx.tenantId);
    if (!invoice) throw new NotFoundError('Invoice not found');
    streamInvoicePdf(res, invoice);
  }

  async createInvoice(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = createInvoiceSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid invoice payload', parsed.error.flatten());
    const invoice = await repo.createInvoice(ctx.tenantId, ctx.userId, {
      ...parsed.data,
      dueDate: new Date(parsed.data.dueDate),
    });
    res.status(201).json({ success: true, data: invoice });
  }

  async generateMonthlyInvoices(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = generateMonthlyInvoicesSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid monthly generation payload', parsed.error.flatten());
    const result = await repo.generateMonthlyInvoices(
      ctx.tenantId,
      ctx.userId,
      parsed.data.billingMonth,
      parsed.data.billingYear,
      parsed.data.propertyId,
    );
    res.status(201).json({ success: true, data: result });
  }

  // Payments
  async listPayments(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const residentId = typeof req.query.residentId === 'string' ? req.query.residentId : undefined;
    res.json({ success: true, data: await repo.listPayments(ctx.tenantId, residentId) });
  }

  async getPayment(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const payment = await repo.getPaymentById(String(req.params.id), ctx.tenantId);
    if (!payment) throw new NotFoundError('Payment not found');
    res.json({ success: true, data: payment });
  }

  async recordPayment(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = recordPaymentSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid payment payload', parsed.error.flatten());
    const result = await repo.recordPayment(ctx.tenantId, ctx.userId, {
      ...parsed.data,
      paymentDate: parsed.data.paymentDate ? new Date(parsed.data.paymentDate) : undefined,
    });
    res.status(201).json({ success: true, data: result });
  }

  // Deposits
  async listDeposits(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    res.json({ success: true, data: await repo.listDeposits(ctx.tenantId, propertyId) });
  }

  async processDeposit(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    assertRole(ctx.role, OWNER_STAFF);
    const parsed = depositTransactionSchema.safeParse(req.body);
    if (!parsed.success) throw new ValidationError('Invalid deposit payload', parsed.error.flatten());
    const result = await repo.processDepositTransaction(ctx.tenantId, ctx.userId, {
      ...parsed.data,
      type: parsed.data.type as DepositTxType,
    });
    res.status(201).json({ success: true, data: result });
  }

  // Dashboard
  async getDashboardSummary(req: Request, res: Response): Promise<void> {
    const ctx = extractTenantContext(req.headers);
    const propertyId = typeof req.query.propertyId === 'string' ? req.query.propertyId : undefined;
    const month = typeof req.query.month === 'string' ? Number(req.query.month) : undefined;
    const year = typeof req.query.year === 'string' ? Number(req.query.year) : undefined;
    const startDate = typeof req.query.startDate === 'string' && req.query.startDate ? new Date(req.query.startDate) : undefined;
    const endDate = typeof req.query.endDate === 'string' && req.query.endDate ? new Date(req.query.endDate) : undefined;
    const summary = await dashboardService.getSummary(ctx, propertyId, month, year, startDate, endDate);
    res.json({ success: true, data: summary });
  }
}
