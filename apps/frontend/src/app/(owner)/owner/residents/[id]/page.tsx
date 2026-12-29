'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency } from '@/utils/format';

export default function ResidentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [tab, setTab] = useState<'personal' | 'allocations' | 'invoices' | 'payments'>('personal');

  const { data: resident, isLoading } = useQuery({
    queryKey: ['resident', id],
    queryFn: async () => (await apiClient.get(`/residents/${id}`)).data.data,
  });

  const { data: invoices = [] } = useQuery({
    queryKey: ['resident-invoices', id],
    queryFn: async () => (await apiClient.get(`/invoices?residentId=${id}`)).data.data,
  });

  const { data: payments = [] } = useQuery({
    queryKey: ['resident-payments', id],
    queryFn: async () => (await apiClient.get(`/payments?residentId=${id}`)).data.data,
  });

  if (isLoading || !resident) {
    return <div className="text-sm text-slate-500">Loading resident profile...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-mono text-indigo-600">{resident.residentCode}</div>
          <h1 className="text-2xl font-bold text-slate-900">{resident.fullName}</h1>
          <p className="text-sm text-slate-500">
            {resident.mobileNumber} {resident.email ? `• ${resident.email}` : ''}
          </p>
        </div>
        <StatusBadge status={resident.status} />
      </div>

      <div className="flex gap-2 border-b border-slate-200">
        {(
          [
            { key: 'personal', label: 'Personal & Room Info' },
            { key: 'allocations', label: 'Allocation History' },
            { key: 'invoices', label: 'Invoice History' },
            { key: 'payments', label: 'Payment History' },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 ${
              tab === t.key ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 text-sm">
        {tab === 'personal' && (
          <div className="grid sm:grid-cols-2 gap-4">
            <div><span className="text-slate-500">Property:</span> {resident.propertyName || '-'}</div>
            <div><span className="text-slate-500">Room / Bed:</span> {resident.roomNumber ? `Room ${resident.roomNumber} / Bed ${resident.bedNumber}` : 'Unassigned'}</div>
            <div><span className="text-slate-500">Monthly Rent:</span> {formatCurrency(Number(resident.monthlyRent))}</div>
            <div><span className="text-slate-500">Security Deposit:</span> {formatCurrency(Number(resident.securityDeposit))}</div>
            <div><span className="text-slate-500">Occupation:</span> {resident.occupation || '-'}</div>
            <div><span className="text-slate-500">Company / College:</span> {resident.companyOrCollege || '-'}</div>
            <div className="sm:col-span-2"><span className="text-slate-500">Permanent Address:</span> {resident.permanentAddress || '-'}</div>
          </div>
        )}

        {tab === 'allocations' && (
          <div className="space-y-3">
            {(resident.allocations ?? []).map((a: { id: string; propertyName?: string; roomNumber?: string; bedNumber?: string; monthlyRent: string; startDate: string; isActive: boolean }) => (
              <div key={a.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                <div>
                  <div className="font-medium">{a.propertyName} • Room {a.roomNumber} / Bed {a.bedNumber}</div>
                  <div className="text-xs text-slate-500">Start: {new Date(a.startDate).toLocaleDateString()}</div>
                </div>
                <div className="text-right">
                  <div>{formatCurrency(Number(a.monthlyRent))}</div>
                  <StatusBadge status={a.isActive ? 'ACTIVE' : 'INACTIVE'} />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'invoices' && (
          <div className="space-y-3">
            {invoices.map((inv: { id: string; invoiceNumber: string; billingMonth: number; billingYear: number; totalAmount: string; outstandingAmount: string; status: string }) => (
              <div key={inv.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                <div>
                  <div className="font-medium">{inv.invoiceNumber}</div>
                  <div className="text-xs text-slate-500">Period: {inv.billingMonth}/{inv.billingYear}</div>
                </div>
                <div className="text-right">
                  <div>Total: {formatCurrency(Number(inv.totalAmount))} (Due: {formatCurrency(Number(inv.outstandingAmount))})</div>
                  <StatusBadge status={inv.status} />
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'payments' && (
          <div className="space-y-3">
            {payments.map((p: { id: string; paymentRef: string; amount: string; paymentMode: string; paymentDate: string }) => (
              <div key={p.id} className="flex items-center justify-between border-b pb-2 last:border-0">
                <div>
                  <div className="font-medium">{p.paymentRef}</div>
                  <div className="text-xs text-slate-500">{p.paymentMode} • {new Date(p.paymentDate).toLocaleDateString()}</div>
                </div>
                <div className="font-semibold text-emerald-700">{formatCurrency(Number(p.amount))}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
