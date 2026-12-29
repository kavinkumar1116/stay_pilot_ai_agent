'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { formatCurrency } from '@/utils/format';

export default function ResidentRentPage() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['resident-me'],
    queryFn: async () => (await apiClient.get('/residents/me')).data.data,
  });

  if (isLoading || !profile) return <div className="text-sm text-slate-500">Loading rent details...</div>;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-xl space-y-3 text-sm">
      <h1 className="text-xl font-bold text-slate-900 mb-4">My Rent</h1>
      <div><span className="text-slate-500">Monthly Rent:</span> <span className="font-semibold">{formatCurrency(Number(profile.monthlyRent))}</span></div>
      <div><span className="text-slate-500">Security Deposit:</span> <span className="font-semibold">{formatCurrency(Number(profile.securityDeposit))}</span></div>
      <div><span className="text-slate-500">Joining Date:</span> {new Date(profile.joiningDate).toLocaleDateString()}</div>
    </div>
  );
}
