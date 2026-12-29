'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Building2, CheckCircle2, Clock, Download, Plus, Zap } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';
import { formatCurrency } from '@/utils/format';

interface Invoice {
  id: string;
  invoiceNumber: string;
  propertyId: string;
  residentId: string;
  residentName?: string | null;
  roomNumber?: string | null;
  billingMonth: number;
  billingYear: number;
  totalAmount: string;
  paidAmount: string;
  outstandingAmount: string;
  status: string;
}

interface Property {
  id: string;
  name: string;
  city: string;
  propertyType: string;
}

interface RoomBed {
  id: string;
  bedNumber: string;
  status: string;
  assignedResidentId?: string | null;
  assignedResidentName?: string | null;
}

interface Room {
  id: string;
  propertyId: string;
  roomNumber: string;
  defaultMonthlyRent: string;
  beds: RoomBed[];
}

export default function BillingAndPaymentsPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [payInvoice, setPayInvoice] = useState<Invoice | null>(null);
  const [bulkForm, setBulkForm] = useState({
    billingMonth: new Date().getMonth() + 1,
    billingYear: new Date().getFullYear(),
  });
  const [payForm, setPayForm] = useState({
    amount: 0,
    paymentMode: 'UPI',
    transactionRef: '',
    remarks: '',
  });

  const { data: properties = [] } = useQuery<Property[]>({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const { data: rooms = [] } = useQuery<Room[]>({
    queryKey: ['rooms', selectedPropertyId],
    queryFn: async () => {
      const q = selectedPropertyId ? `?propertyId=${selectedPropertyId}` : '';
      return (await apiClient.get(`/rooms${q}`)).data.data;
    },
  });

  const { data: invoices = [], isLoading } = useQuery<Invoice[]>({
    queryKey: ['invoices'],
    queryFn: async () => (await apiClient.get('/invoices')).data.data,
  });

  const { data: payments = [] } = useQuery({
    queryKey: ['payments'],
    queryFn: async () => (await apiClient.get('/payments')).data.data,
  });

  const bulkMutation = useMutation({
    mutationFn: () => apiClient.post('/invoices/generate-monthly', bulkForm),
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ['invoices'] });
      const { createdCount, skippedCount } = res.data.data;
      showToast(`Generated ${createdCount} invoices (${skippedCount} skipped)`);
      setBulkOpen(false);
    },
    onError: () => showToast('Failed to generate monthly invoices', 'error'),
  });

  const payMutation = useMutation({
    mutationFn: () => {
      if (!payInvoice) throw new Error('No invoice selected');
      return apiClient.post('/payments', {
        invoiceId: payInvoice.id,
        ...payForm,
        idempotencyKey: `${payInvoice.id}-${Date.now()}`,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['invoices'] });
      qc.invalidateQueries({ queryKey: ['payments'] });
      qc.invalidateQueries({ queryKey: ['dashboard-summary'] });
      showToast('Payment recorded');
      setPayInvoice(null);
    },
    onError: () => showToast('Payment failed (check outstanding balance)', 'error'),
  });

  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

  const activePropertyId = selectedPropertyId || properties[0]?.id || '';
  const propertyRooms = rooms.filter((r) => r.propertyId === activePropertyId);
  const propertyInvoices = invoices.filter((i) => i.propertyId === activePropertyId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing & Payments</h1>
          <p className="text-sm text-slate-500">
            Select a PG property to inspect room-wise rent payment status
          </p>
        </div>
        <button
          onClick={() => setBulkOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Zap className="h-4 w-4" />
          Generate Monthly Invoices
        </button>
      </div>

      {/* PG Property Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {properties.map((p) => {
          const isSelected = p.id === activePropertyId;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPropertyId(p.id)}
              className={`text-left rounded-xl border p-4 transition shadow-sm ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                  : 'border-slate-200 bg-white hover:border-indigo-300'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-slate-900 text-sm">
                <Building2 className="h-4 w-4 text-indigo-600 shrink-0" />
                <span className="truncate">{p.name}</span>
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {p.city} • {p.propertyType}
              </div>
            </button>
          );
        })}
      </div>

      {/* Room-wise Billing Cards for Selected Property */}
      {activePropertyId && (
        <div className="space-y-3">
          <h2 className="text-base font-semibold text-slate-800">Room-wise Billing Status</h2>
          {propertyRooms.length === 0 ? (
            <div className="bg-white rounded-xl border border-slate-200 p-6 text-sm text-slate-500">
              No rooms found for this property.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {propertyRooms.map((room) => {
                const occupiedBeds = room.beds.filter((b) => b.status === 'OCCUPIED');
                const bedStatuses = occupiedBeds.map((bed) => {
                  const inv = propertyInvoices.find((i) => i.residentId === bed.assignedResidentId);
                  const isPaid = inv ? Number(inv.outstandingAmount) === 0 : false;
                  const amount = inv ? Number(inv.totalAmount) : Number(room.defaultMonthlyRent);
                  return { bed, inv, isPaid, amount };
                });

                const hasPending = bedStatuses.some((s) => !s.isPaid);
                const allPaid = occupiedBeds.length > 0 && !hasPending;

                const cardStyle =
                  occupiedBeds.length === 0
                    ? 'border-slate-200 bg-white'
                    : allPaid
                      ? 'border-emerald-300 bg-emerald-50/40'
                      : 'border-amber-300 bg-amber-50/40';

                return (
                  <div key={room.id} className={`rounded-xl border-2 p-4 shadow-sm space-y-2.5 ${cardStyle}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">Room {room.roomNumber}</span>
                      {occupiedBeds.length === 0 ? (
                        <span className="text-xs text-slate-500">Vacant</span>
                      ) : allPaid ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" /> All Paid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                          <Clock className="h-3.5 w-3.5" /> Pending
                        </span>
                      )}
                    </div>

                    {bedStatuses.length === 0 ? (
                      <div className="text-xs text-slate-500">No residents currently allocated</div>
                    ) : (
                      <div className="space-y-1.5">
                        {bedStatuses.map(({ bed, inv, isPaid, amount }) => (
                          <div
                            key={bed.id}
                            className="flex items-center justify-between bg-white/90 rounded-lg px-3 py-2 border border-slate-200/80 text-xs"
                          >
                            <div>
                              <div className="font-medium text-slate-900">
                                {bed.assignedResidentName || 'Resident'}
                              </div>
                              <div className="text-slate-500">Bed {bed.bedNumber}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-slate-900">{formatCurrency(amount)}</div>
                              <div className="flex items-center justify-end gap-2 mt-0.5">
                                <span
                                  className={`font-semibold ${
                                    isPaid ? 'text-emerald-700' : 'text-red-600'
                                  }`}
                                >
                                  {isPaid ? 'Paid' : 'Pending'}
                                </span>
                                {inv && !isPaid && (
                                  <button
                                    onClick={() => {
                                      setPayInvoice(inv);
                                      setPayForm({
                                        amount: Number(inv.outstandingAmount),
                                        paymentMode: 'UPI',
                                        transactionRef: '',
                                        remarks: '',
                                      });
                                    }}
                                    className="text-indigo-600 hover:underline font-medium"
                                  >
                                    Collect
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      <div>
        <h2 className="text-base font-semibold text-slate-800 mb-3">All Invoices</h2>
        <DataTable
          data={invoices}
          loading={isLoading}
          searchPlaceholder="Search invoices..."
          searchFn={(r, q) =>
            r.invoiceNumber.toLowerCase().includes(q) || (r.residentName?.toLowerCase().includes(q) ?? false)
          }
          columns={[
            { key: 'num', header: 'Invoice #', render: (r) => <span className="font-mono text-xs">{r.invoiceNumber}</span> },
            { key: 'res', header: 'Resident', render: (r) => r.residentName || r.residentId },
            { key: 'period', header: 'Period', render: (r) => `${r.billingMonth}/${r.billingYear}` },
            { key: 'total', header: 'Total', render: (r) => formatCurrency(Number(r.totalAmount)) },
            { key: 'paid', header: 'Paid', render: (r) => formatCurrency(Number(r.paidAmount)) },
            { key: 'out', header: 'Outstanding', render: (r) => <span className="font-semibold text-red-600">{formatCurrency(Number(r.outstandingAmount))}</span> },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'actions',
              header: 'Actions',
              render: (r) => (
                <div className="flex items-center gap-3 text-xs">
                  {Number(r.outstandingAmount) > 0 && (
                    <button
                      onClick={() => {
                        setPayInvoice(r);
                        setPayForm({ amount: Number(r.outstandingAmount), paymentMode: 'UPI', transactionRef: '', remarks: '' });
                      }}
                      className="text-indigo-600 hover:underline font-medium inline-flex items-center gap-1"
                    >
                      <Plus className="h-3 w-3" /> Collect
                    </button>
                  )}
                  <a
                    href={`${apiBase}/invoices/${r.id}/pdf`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-slate-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Download className="h-3 w-3" /> PDF
                  </a>
                </div>
              ),
            },
          ]}
        />
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-800 mb-3">Recent Payments</h2>
        <DataTable
          data={payments}
          columns={[
            { key: 'ref', header: 'Payment Ref', render: (p: { paymentRef: string }) => <span className="font-mono text-xs">{p.paymentRef}</span> },
            { key: 'res', header: 'Resident', render: (p: { residentName?: string }) => p.residentName || '-' },
            { key: 'mode', header: 'Mode', render: (p: { paymentMode: string }) => p.paymentMode },
            { key: 'amt', header: 'Amount', render: (p: { amount: string }) => <span className="font-semibold text-emerald-700">{formatCurrency(Number(p.amount))}</span> },
            { key: 'date', header: 'Date', render: (p: { paymentDate: string }) => new Date(p.paymentDate).toLocaleDateString() },
          ]}
        />
      </div>

      <Modal open={bulkOpen} title="Generate Monthly Invoices" onClose={() => setBulkOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            bulkMutation.mutate();
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              min={1}
              max={12}
              required
              value={bulkForm.billingMonth}
              onChange={(e) => setBulkForm({ ...bulkForm, billingMonth: Number(e.target.value) })}
              className="px-3 py-2 border rounded-lg text-sm"
            />
            <input
              type="number"
              min={2020}
              required
              value={bulkForm.billingYear}
              onChange={(e) => setBulkForm({ ...bulkForm, billingYear: Number(e.target.value) })}
              className="px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setBulkOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">Generate</button>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(payInvoice)}
        title={`Record Payment — ${payInvoice?.invoiceNumber || ''}`}
        onClose={() => setPayInvoice(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            payMutation.mutate();
          }}
          className="space-y-3"
        >
          <div>
            <label className="text-xs text-slate-500">Amount (Max: {payInvoice?.outstandingAmount})</label>
            <input
              type="number"
              step="0.01"
              required
              value={payForm.amount}
              onChange={(e) => setPayForm({ ...payForm, amount: Number(e.target.value) })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <select
            value={payForm.paymentMode}
            onChange={(e) => setPayForm({ ...payForm, paymentMode: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="UPI">GPay / UPI</option>
            <option value="RAZORPAY">Razorpay</option>
          </select>
          <input
            placeholder="Transaction Reference (UTR / Receipt #)"
            value={payForm.transactionRef}
            onChange={(e) => setPayForm({ ...payForm, transactionRef: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setPayInvoice(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium">Save Payment</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
