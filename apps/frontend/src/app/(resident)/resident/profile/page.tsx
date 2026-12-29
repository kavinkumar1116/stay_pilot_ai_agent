'use client';

import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';

export default function ResidentProfilePage() {
  const { data: profile, isLoading } = useQuery({
    queryKey: ['resident-me'],
    queryFn: async () => (await apiClient.get('/residents/me')).data.data,
  });

  if (isLoading || !profile) return <div className="text-sm text-slate-500">Loading profile...</div>;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 max-w-2xl space-y-3 text-sm">
      <h1 className="text-xl font-bold text-slate-900 mb-4">My Profile</h1>
      <div><span className="text-slate-500">Resident ID:</span> {profile.residentCode}</div>
      <div><span className="text-slate-500">Name:</span> {profile.fullName}</div>
      <div><span className="text-slate-500">Mobile:</span> {profile.mobileNumber}</div>
      <div><span className="text-slate-500">Email:</span> {profile.email || '-'}</div>
      <div><span className="text-slate-500">Occupation:</span> {profile.occupation || '-'}</div>
      <div><span className="text-slate-500">Permanent Address:</span> {profile.permanentAddress || '-'}</div>
    </div>
  );
}
