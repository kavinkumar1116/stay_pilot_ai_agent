'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BedDouble, Building2, CheckCircle2, Clock, DoorOpen, IndianRupee, Users } from 'lucide-react';
import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { apiClient } from '@/lib/axios';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { formatCurrency } from '@/utils/format';

export default function OwnerDashboardPage() {
  const [propertyId, setPropertyId] = useState('');
  const [month, setMonth] = useState(String(new Date().getMonth() + 1));
  const [year, setYear] = useState(String(new Date().getFullYear()));

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const { data: summary, isLoading } = useQuery({
    queryKey: ['dashboard-summary', propertyId, month, year],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (propertyId) params.set('propertyId', propertyId);
      if (month) params.set('month', month);
      if (year) params.set('year', year);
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
    overdueInvoices: 0,
  };

  const statCards = [
    { label: 'Total Properties', value: cards.totalProperties, icon: Building2 },
    { label: 'Total Rooms', value: cards.totalRooms, icon: DoorOpen },
    { label: 'Total Beds', value: cards.totalBeds, icon: BedDouble },
    { label: 'Occupied Beds', value: cards.occupiedBeds, icon: CheckCircle2 },
    { label: 'Available Beds', value: cards.availableBeds, icon: BedDouble },
    { label: 'Total Residents', value: cards.totalResidents, icon: Users },
    { label: 'Monthly Revenue', value: formatCurrency(cards.monthlyRevenue), icon: IndianRupee },
    { label: 'Pending Rent', value: formatCurrency(cards.pendingRent), icon: Clock },
  ];

  const occupancyData = [
    { name: 'Occupied', value: cards.occupiedBeds },
    { name: 'Available', value: cards.availableBeds },
  ];

  const invoiceChart = summary?.charts?.paidVsPending ?? [
    { name: 'Paid', value: 0 },
    { name: 'Pending', value: 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Owner Dashboard</h1>
          <p className="text-sm text-slate-500">Live operational metrics from PostgreSQL</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="">All Properties</option>
            {properties.map((p: { id: string; name: string }) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
              <option key={m} value={m}>
                Month {m}
              </option>
            ))}
          </select>

          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-24 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="flex items-center justify-between text-slate-500 text-xs font-medium uppercase">
                <span>{c.label}</span>
                <Icon className="h-4 w-4 text-indigo-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-slate-900">
                {isLoading ? '...' : c.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">
            Occupancy ({cards.occupancyPercentage}%)
          </h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={occupancyData} dataKey="value" nameKey="name" outerRadius={80} label>
                  <Cell fill="#4f46e5" />
                  <Cell fill="#10b981" />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-4">Paid vs Pending Invoices</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={invoiceChart}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-3">Recent Residents</h2>
          <div className="space-y-2 text-sm">
            {(summary?.tables?.recentResidents ?? []).length === 0 ? (
              <p className="text-slate-500">No residents yet.</p>
            ) : (
              summary.tables.recentResidents.map((r: { id: string; fullName: string; roomNumber?: string; status: string }) => (
                <div key={r.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <div className="font-medium text-slate-900">{r.fullName}</div>
                    <div className="text-xs text-slate-500">Room {r.roomNumber || 'Unassigned'}</div>
                  </div>
                  <StatusBadge status={r.status} />
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-3">Pending Rent Collection</h2>
          <div className="space-y-2 text-sm">
            {(summary?.tables?.pendingRentCollection ?? []).length === 0 ? (
              <p className="text-slate-500">No pending dues.</p>
            ) : (
              summary.tables.pendingRentCollection.map((inv: { id: string; invoiceNumber: string; residentName?: string; outstandingAmount: string; status: string }) => (
                <div key={inv.id} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                  <div>
                    <div className="font-medium text-slate-900">{inv.residentName || inv.invoiceNumber}</div>
                    <div className="text-xs text-slate-500">{inv.invoiceNumber}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-red-600">{formatCurrency(Number(inv.outstandingAmount))}</div>
                    <StatusBadge status={inv.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
