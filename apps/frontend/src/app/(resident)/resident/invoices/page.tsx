'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency } from '@/utils/format';

export default function ResidentInvoicesPage() {
  const { data: profile } = useQuery({
    queryKey: ['resident-me'],
    queryFn: async () => (await apiClient.get('/residents/me')).data.data,
  });

  const { data: invoices = [], isLoading } = useQuery({
    queryKey: ['resident-my-invoices', profile?.id],
    enabled: Boolean(profile?.id),
    queryFn: async () => (await apiClient.get(`/invoices?residentId=${profile.id}`)).data.data,
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">My Invoices</h1>
      <DataTable
        data={invoices}
        loading={isLoading}
        columns={[
          { key: 'num', header: 'Invoice #', render: (i: { invoiceNumber: string }) => <span className="font-mono text-xs">{i.invoiceNumber}</span> },
          { key: 'period', header: 'Period', render: (i: { billingMonth: number; billingYear: number }) => `${i.billingMonth}/${i.billingYear}` },
          { key: 'total', header: 'Total', render: (i: { totalAmount: string }) => formatCurrency(Number(i.totalAmount)) },
          { key: 'out', header: 'Outstanding', render: (i: { outstandingAmount: string }) => formatCurrency(Number(i.outstandingAmount)) },
          { key: 'status', header: 'Status', render: (i: { status: string }) => <StatusBadge status={i.status} /> },
        ]}
      />
    </div>
  );
}
