'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { formatCurrency } from '@/utils/format';

export default function ReportsPage() {
  const [propertyId, setPropertyId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const { data: summary, isLoading } = useQuery({
    queryKey: ['dashboard-summary-reports', propertyId, startDate, endDate],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (propertyId) params.set('propertyId', propertyId);
      if (startDate) params.set('startDate', startDate);
      if (endDate) params.set('endDate', endDate);
      return (await apiClient.get(`/dashboard/summary?${params.toString()}`)).data.data;
    },
  });

  const cards = summary?.cards ?? {
    totalProperties: 0,
    totalRooms: 0,
    totalBeds: 0,
    occupiedBeds: 0,
    availableBeds: 0,
    occupancyPercentage: 0,
    totalResidents: 0,
    monthlyRevenue: 0,
    pendingRent: 0,
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
          <p className="text-sm text-slate-500">
            Occupancy, Monthly Revenue, Pending Rent & Resident Reports filtered by Property & Date
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="">All PG Properties</option>
            {properties.map((p: { id: string; name: string }) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
            aria-label="Start Date"
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
            aria-label="End Date"
          />
        </div>
      </div>

      {isLoading ? (
        <div className="text-sm text-slate-500">Loading report metrics...</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-2">Occupancy Report</h2>
            <p className="text-sm text-slate-600">
              {cards.occupiedBeds} of {cards.totalBeds} beds occupied ({cards.occupancyPercentage}%) across {cards.totalProperties} properties and {cards.totalRooms} rooms.
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-2">Monthly Revenue Report</h2>
            <p className="text-sm text-slate-600">
              Collected: <span className="font-semibold text-emerald-700">{formatCurrency(cards.monthlyRevenue)}</span>
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-2">Pending Rent Report</h2>
            <p className="text-sm text-slate-600">
              Outstanding dues: <span className="font-semibold text-red-600">{formatCurrency(cards.pendingRent)}</span>
            </p>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="font-semibold text-slate-900 mb-2">Resident Report</h2>
            <p className="text-sm text-slate-600">
              Total registered residents: <span className="font-semibold">{cards.totalResidents}</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
