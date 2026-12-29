import { z } from 'zod';

export const createRentTypeSchema = z.object({
  name: z.string().min(2).max(100),
  billingFrequency: z.string().min(2).max(40).default('MONTHLY'),
  description: z.string().max(300).optional(),
});

export const createPaymentModeSchema = z.object({
  propertyId: z.string().uuid(),
  propertyName: z.string().optional(),
  provider: z.enum(['GPAY', 'RAZORPAY']),
  name: z.string().min(2).max(60).optional(),
  upiId: z.string().max(120).optional(),
  merchantName: z.string().max(120).optional(),
  razorpayKeyId: z.string().max(120).optional(),
  razorpayKeySecret: z.string().max(120).optional(),
});

export const updatePaymentModeSchema = createPaymentModeSchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});

export const createRentConfigSchema = z.object({
  propertyId: z.string().uuid(),
  roomTypeId: z.string().uuid(),
  roomTypeName: z.string().optional(),
  monthlyRent: z.coerce.number().positive(),
  securityDeposit: z.coerce.number().nonnegative().default(0),
  billingDay: z.coerce.number().int().min(1).max(28).default(1),
  dueDay: z.coerce.number().int().min(1).max(28).default(5),
  lateFee: z.coerce.number().nonnegative().default(0),
  effectiveFrom: z.string().optional(),
});

export const updateRentConfigSchema = createRentConfigSchema.partial().extend({
  status: z.enum(['ACTIVE', 'INACTIVE']).optional(),
});

export const assignResidentRentSchema = z.object({
  residentName: z.string().optional(),
  propertyId: z.string().uuid(),
  roomId: z.string().uuid().optional(),
  roomNumber: z.string().optional(),
  monthlyRent: z.coerce.number().positive(),
  securityDeposit: z.coerce.number().nonnegative().default(0),
  rentStartDate: z.string().optional(),
  billingCycle: z.string().default('MONTHLY'),
  dueDay: z.coerce.number().int().min(1).max(28).default(5),
  discount: z.coerce.number().nonnegative().default(0),
  reason: z.string().max(300).optional(),
});

export const createInvoiceSchema = z.object({
  propertyId: z.string().uuid(),
  residentId: z.string().uuid(),
  residentName: z.string().optional(),
  roomNumber: z.string().optional(),
  billingMonth: z.coerce.number().int().min(1).max(12),
  billingYear: z.coerce.number().int().min(2020).max(2100),
  baseRent: z.coerce.number().nonnegative(),
  additionalCharges: z.coerce.number().nonnegative().default(0),
  discount: z.coerce.number().nonnegative().default(0),
  lateFee: z.coerce.number().nonnegative().default(0),
  dueDate: z.string(),
  notes: z.string().max(500).optional(),
});

export const generateMonthlyInvoicesSchema = z.object({
  propertyId: z.string().uuid().optional(),
  billingMonth: z.coerce.number().int().min(1).max(12),
  billingYear: z.coerce.number().int().min(2020).max(2100),
});

export const recordPaymentSchema = z.object({
  invoiceId: z.string().uuid(),
  amount: z.coerce.number().positive(),
  paymentMode: z.string().min(2).max(60),
  paymentDate: z.string().optional(),
  transactionRef: z.string().max(100).optional(),
  remarks: z.string().max(400).optional(),
  idempotencyKey: z.string().max(100).optional(),
});

export const depositTransactionSchema = z.object({
  residentId: z.string().uuid(),
  residentName: z.string().optional(),
  propertyId: z.string().uuid(),
  type: z.enum(['COLLECTION', 'DEDUCTION', 'REFUND']),
  amount: z.coerce.number().positive(),
  remarks: z.string().max(400).optional(),
});
