'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { StatusBadge } from '@/components/ui/StatusBadge';

export default function ResidentRoomPage() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['resident-me'],
    queryFn: async () => (await apiClient.get('/residents/me')).data.data,
  });

  if (isLoading || !profile) return <div className="text-sm text-slate-500">Loading room info...</div>;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-xl space-y-3 text-sm">
      <h1 className="text-xl font-bold text-slate-900 mb-4">My Room & Bed</h1>
      <div><span className="text-slate-500">Property:</span> {profile.propertyName || '-'}</div>
      <div><span className="text-slate-500">Room Number:</span> {profile.roomNumber || 'Not assigned'}</div>
      <div><span className="text-slate-500">Bed Number:</span> {profile.bedNumber || 'Not assigned'}</div>
      <div><span className="text-slate-500">Status:</span> <StatusBadge status={profile.status} /></div>
    </div>
  );
}
