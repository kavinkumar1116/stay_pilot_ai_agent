import { describe, it, expect } from 'vitest';
import { recordPaymentSchema, createInvoiceSchema } from '../../src/validators/billing.validator.js';

describe('Billing & Payment Validation', () => {
  it('rejects non-positive payment amounts', () => {
    const res = recordPaymentSchema.safeParse({
      invoiceId: '550e8400-e29b-41d4-a716-446655440000',
      amount: 0,
      paymentMode: 'UPI',
    });
    expect(res.success).toBe(false);
  });

  it('validates monthly invoice creation payload', () => {
    const res = createInvoiceSchema.safeParse({
      propertyId: '550e8400-e29b-41d4-a716-446655440000',
      residentId: '550e8400-e29b-41d4-a716-446655440001',
      billingMonth: 12,
      billingYear: 2026,
      baseRent: 8500,
      dueDate: '2026-12-05',
    });
    expect(res.success).toBe(true);
  });
});
