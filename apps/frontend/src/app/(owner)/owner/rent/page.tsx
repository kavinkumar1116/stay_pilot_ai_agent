'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';
import { formatCurrency } from '@/utils/format';

interface RentConfig {
  id: string;
  propertyId: string;
  roomTypeId: string;
  roomTypeName?: string | null;
  monthlyRent: string;
  securityDeposit: string;
  billingDay: number;
  dueDay: number;
  lateFee: string;
  status: string;
}

export default function RentManagementPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<RentConfig | null>(null);
  const [form, setForm] = useState({
    propertyId: '',
    roomTypeId: '',
    roomTypeName: '',
    monthlyRent: 8000,
    securityDeposit: 10000,
    billingDay: 1,
    dueDay: 5,
    lateFee: 200,
  });

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });
  const { data: roomTypes = [] } = useQuery({
    queryKey: ['room-types'],
    queryFn: async () => (await apiClient.get('/room-types')).data.data,
  });
  const { data: configs = [], isLoading } = useQuery<RentConfig[]>({
    queryKey: ['rent-configurations'],
    queryFn: async () => (await apiClient.get('/rent-configurations')).data.data,
  });
  const { data: dues = [] } = useQuery({
    queryKey: ['rent-dues'],
    queryFn: async () => (await apiClient.get('/rent/dues')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: () => {
      const rt = roomTypes.find((r: { id: string; name: string }) => r.id === form.roomTypeId);
      const payload = { ...form, roomTypeName: rt?.name };
      return editing
        ? apiClient.patch(`/rent-configurations/${editing.id}`, payload)
        : apiClient.post('/rent-configurations', payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rent-configurations'] });
      showToast(editing ? 'Rent configuration updated' : 'Rent configuration saved');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save rent configuration', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/rent-configurations/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rent-configurations'] });
      showToast('Rent configuration deleted');
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rent Management</h1>
          <p className="text-sm text-slate-500">Property & Room Type rent configurations and due tracker</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setForm({
              propertyId: '',
              roomTypeId: '',
              roomTypeName: '',
              monthlyRent: 8000,
              securityDeposit: 10000,
              billingDay: 1,
              dueDay: 5,
              lateFee: 200,
            });
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Rent Configuration
        </button>
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-800 mb-3">Rent Configurations</h2>
        <DataTable
          data={configs}
          loading={isLoading}
          columns={[
            { key: 'rt', header: 'Room Type', render: (r) => r.roomTypeName || '-' },
            { key: 'rent', header: 'Monthly Rent', render: (r) => formatCurrency(Number(r.monthlyRent)) },
            { key: 'dep', header: 'Security Deposit', render: (r) => formatCurrency(Number(r.securityDeposit)) },
            { key: 'due', header: 'Billing / Due Day', render: (r) => `Day ${r.billingDay} / Due ${r.dueDay}` },
            { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
            {
              key: 'actions',
              header: 'Actions',
              render: (r) => (
                <div className="flex items-center gap-3 text-xs">
                  <button
                    onClick={() => {
                      setEditing(r);
                      setForm({
                        propertyId: r.propertyId,
                        roomTypeId: r.roomTypeId,
                        roomTypeName: r.roomTypeName || '',
                        monthlyRent: Number(r.monthlyRent),
                        securityDeposit: Number(r.securityDeposit),
                        billingDay: r.billingDay,
                        dueDay: r.dueDay,
                        lateFee: Number(r.lateFee),
                      });
                      setOpen(true);
                    }}
                    className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Delete this rent configuration?')) deleteMutation.mutate(r.id);
                    }}
                    className="text-red-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              ),
            },
          ]}
        />
      </div>

      <div>
        <h2 className="text-base font-semibold text-slate-800 mb-3">Rent Due Tracker</h2>
        <DataTable
          data={dues}
          columns={[
            { key: 'res', header: 'Resident', render: (r: { residentName?: string; invoiceNumber: string }) => r.residentName || r.invoiceNumber },
            { key: 'rm', header: 'Room', render: (r: { roomNumber?: string }) => r.roomNumber || '-' },
            { key: 'period', header: 'Period', render: (r: { billingMonth: number; billingYear: number }) => `${r.billingMonth}/${r.billingYear}` },
            { key: 'total', header: 'Total', render: (r: { totalAmount: string }) => formatCurrency(Number(r.totalAmount)) },
            { key: 'out', header: 'Outstanding', render: (r: { outstandingAmount: string }) => <span className="font-semibold text-red-600">{formatCurrency(Number(r.outstandingAmount))}</span> },
            { key: 'status', header: 'Status', render: (r: { status: string }) => <StatusBadge status={r.status} /> },
          ]}
        />
      </div>

      <Modal open={open} title={editing ? 'Edit Rent Configuration' : 'Add Rent Configuration'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-3"
        >
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">PG Property *</label>
            <select
              required
              value={form.propertyId}
              onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              <option value="">Select Property *</option>
              {properties.map((p: { id: string; name: string }) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Room Type *</label>
            <select
              required
              value={form.roomTypeId}
              onChange={(e) => setForm({ ...form, roomTypeId: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              <option value="">Select Room Type *</option>
              {roomTypes.map((rt: { id: string; name: string }) => (
                <option key={rt.id} value={rt.id}>{rt.name}</option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Monthly Rent *</label>
              <input
                type="number"
                required
                value={form.monthlyRent}
                onChange={(e) => setForm({ ...form, monthlyRent: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Security Deposit *</label>
              <input
                type="number"
                required
                value={form.securityDeposit}
                onChange={(e) => setForm({ ...form, securityDeposit: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
              {editing ? 'Update' : 'Save'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
