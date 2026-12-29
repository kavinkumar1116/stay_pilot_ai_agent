'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency } from '@/utils/format';

export default function ResidentDashboardPage() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['resident-me'],
    queryFn: async () => (await apiClient.get('/residents/me')).data.data,
  });

  const { data: invoices = [] } = useQuery({
    queryKey: ['resident-my-invoices', profile?.id],
    enabled: Boolean(profile?.id),
    queryFn: async () => (await apiClient.get(`/invoices?residentId=${profile.id}`)).data.data,
  });

  if (isLoading) return <div className="text-sm text-slate-500">Loading your dashboard...</div>;
  if (!profile) return <div className="text-sm text-slate-500">No resident record linked to this account yet.</div>;

  const pendingDues = invoices.reduce((sum: number, i: { outstandingAmount: string }) => sum + Number(i.outstandingAmount), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {profile.fullName}</h1>
        <p className="text-sm text-slate-500">Resident ID: {profile.residentCode}</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500 uppercase">Assigned Room / Bed</div>
          <div className="mt-2 text-xl font-bold">
            {profile.roomNumber ? `Room ${profile.roomNumber} / Bed ${profile.bedNumber}` : 'Not Assigned'}
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500 uppercase">Monthly Rent</div>
          <div className="mt-2 text-xl font-bold">{formatCurrency(Number(profile.monthlyRent))}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500 uppercase">Pending Dues</div>
          <div className="mt-2 text-xl font-bold text-red-600">{formatCurrency(pendingDues)}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <div className="text-xs text-slate-500 uppercase">Status</div>
          <div className="mt-2"><StatusBadge status={profile.status} /></div>
        </div>
      </div>
    </div>
  );
}
