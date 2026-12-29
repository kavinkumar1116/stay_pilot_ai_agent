'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { formatCurrency } from '@/utils/format';

export default function ResidentPaymentsPage() {
  const { data: profile } = useQuery({
    queryKey: ['resident-me'],
    queryFn: async () => (await apiClient.get('/residents/me')).data.data,
  });

  const { data: payments = [], isLoading } = useQuery({
    queryKey: ['resident-my-payments', profile?.id],
    enabled: Boolean(profile?.id),
    queryFn: async () => (await apiClient.get(`/payments?residentId=${profile.id}`)).data.data,
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-slate-900">Payment History</h1>
      <DataTable
        data={payments}
        loading={isLoading}
        columns={[
          { key: 'ref', header: 'Payment Ref', render: (p: { paymentRef: string }) => <span className="font-mono text-xs">{p.paymentRef}</span> },
          { key: 'mode', header: 'Mode', render: (p: { paymentMode: string }) => p.paymentMode },
          { key: 'amt', header: 'Amount', render: (p: { amount: string }) => <span className="font-semibold text-emerald-700">{formatCurrency(Number(p.amount))}</span> },
          { key: 'date', header: 'Date', render: (p: { paymentDate: string }) => new Date(p.paymentDate).toLocaleDateString() },
        ]}
      />
    </div>
  );
}
