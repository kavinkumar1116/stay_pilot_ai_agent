import { Router } from 'express';
import { asyncHandler } from '@staypilot/shared-utils';
import { BillingController } from '../controllers/billing.controller.js';

export const billingRouter: Router = Router();
const controller = new BillingController();

// Masters
billingRouter.get('/api/v1/rent-types', asyncHandler(controller.listRentTypes.bind(controller)));
billingRouter.post('/api/v1/rent-types', asyncHandler(controller.createRentType.bind(controller)));
billingRouter.patch('/api/v1/rent-types/:id', asyncHandler(controller.toggleRentType.bind(controller)));

billingRouter.get('/api/v1/payment-modes', asyncHandler(controller.listPaymentModes.bind(controller)));
billingRouter.post('/api/v1/payment-modes', asyncHandler(controller.createPaymentMode.bind(controller)));
billingRouter.patch('/api/v1/payment-modes/:id', asyncHandler(controller.updatePaymentMode.bind(controller)));
billingRouter.delete('/api/v1/payment-modes/:id', asyncHandler(controller.deletePaymentMode.bind(controller)));

// Rent Config & Assignments
billingRouter.get('/api/v1/rent-configurations', asyncHandler(controller.listRentConfigs.bind(controller)));
billingRouter.post('/api/v1/rent-configurations', asyncHandler(controller.createRentConfig.bind(controller)));
billingRouter.patch('/api/v1/rent-configurations/:id', asyncHandler(controller.updateRentConfig.bind(controller)));
billingRouter.delete('/api/v1/rent-configurations/:id', asyncHandler(controller.deleteRentConfig.bind(controller)));
billingRouter.get('/api/v1/rent/assignments', asyncHandler(controller.listRentAssignments.bind(controller)));
billingRouter.post('/api/v1/residents/:id/rent', asyncHandler(controller.assignResidentRent.bind(controller)));
billingRouter.get('/api/v1/residents/:id/rent/history', asyncHandler(controller.getResidentRentHistory.bind(controller)));
billingRouter.get('/api/v1/rent/dues', asyncHandler(controller.getRentDues.bind(controller)));

// Invoices
billingRouter.get('/api/v1/invoices', asyncHandler(controller.listInvoices.bind(controller)));
billingRouter.post('/api/v1/invoices', asyncHandler(controller.createInvoice.bind(controller)));
billingRouter.post('/api/v1/invoices/generate-monthly', asyncHandler(controller.generateMonthlyInvoices.bind(controller)));
billingRouter.get('/api/v1/invoices/:id', asyncHandler(controller.getInvoice.bind(controller)));
billingRouter.get('/api/v1/invoices/:id/pdf', asyncHandler(controller.downloadInvoicePdf.bind(controller)));

// Payments
billingRouter.get('/api/v1/payments', asyncHandler(controller.listPayments.bind(controller)));
billingRouter.post('/api/v1/payments', asyncHandler(controller.recordPayment.bind(controller)));
billingRouter.get('/api/v1/payments/:id', asyncHandler(controller.getPayment.bind(controller)));

// Deposits
billingRouter.get('/api/v1/deposits', asyncHandler(controller.listDeposits.bind(controller)));
billingRouter.post('/api/v1/deposits/transactions', asyncHandler(controller.processDeposit.bind(controller)));

// Dashboard
billingRouter.get('/api/v1/dashboard/summary', asyncHandler(controller.getDashboardSummary.bind(controller)));
billingRouter.get('/api/v1/dashboard/revenue', asyncHandler(controller.getDashboardSummary.bind(controller)));
billingRouter.get('/api/v1/dashboard/occupancy', asyncHandler(controller.getDashboardSummary.bind(controller)));
billingRouter.get('/api/v1/dashboard/pending-rent', asyncHandler(controller.getRentDues.bind(controller)));
