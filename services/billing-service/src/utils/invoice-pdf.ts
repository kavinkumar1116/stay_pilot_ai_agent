import PDFDocument from 'pdfkit';
import { Response } from 'express';

export function streamInvoicePdf(
  res: Response,
  invoice: {
    invoiceNumber: string;
    residentName?: string | null;
    roomNumber?: string | null;
    billingMonth: number;
    billingYear: number;
    baseRent: unknown;
    additionalCharges: unknown;
    discount: unknown;
    lateFee: unknown;
    totalAmount: unknown;
    paidAmount: unknown;
    outstandingAmount: unknown;
    dueDate: Date;
    status: string;
  },
): void {
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${invoice.invoiceNumber}.pdf"`);
  doc.pipe(res);

  doc.fontSize(20).text('StayPilot PG Invoice', { align: 'left' });
  doc.moveDown(0.5);
  doc.fontSize(11).text(`Invoice Number: ${invoice.invoiceNumber}`);
  doc.text(`Status: ${invoice.status}`);
  doc.text(`Billing Period: ${invoice.billingMonth}/${invoice.billingYear}`);
  doc.text(`Due Date: ${new Date(invoice.dueDate).toISOString().slice(0, 10)}`);
  doc.moveDown();

  doc.fontSize(12).text(`Resident: ${invoice.residentName || 'Resident'}`);
  if (invoice.roomNumber) doc.text(`Room: ${invoice.roomNumber}`);
  doc.moveDown();

  doc.fontSize(11);
  doc.text(`Base Rent: INR ${String(invoice.baseRent)}`);
  doc.text(`Additional Charges: INR ${String(invoice.additionalCharges)}`);
  doc.text(`Late Fee: INR ${String(invoice.lateFee)}`);
  doc.text(`Discount: -INR ${String(invoice.discount)}`);
  doc.moveDown(0.5);
  doc.fontSize(13).text(`Total Amount: INR ${String(invoice.totalAmount)}`);
  doc.text(`Paid Amount: INR ${String(invoice.paidAmount)}`);
  doc.text(`Outstanding Balance: INR ${String(invoice.outstandingAmount)}`);

  doc.end();
}
