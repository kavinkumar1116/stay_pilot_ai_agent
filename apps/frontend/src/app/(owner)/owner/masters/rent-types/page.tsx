'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

export default function RentTypesMasterPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', billingFrequency: 'MONTHLY', description: '' });

  const { data = [], isLoading } = useQuery({
    queryKey: ['rent-types'],
    queryFn: async () => (await apiClient.get('/rent-types')).data.data,
  });

  const createMutation = useMutation({
    mutationFn: (payload: typeof form) => apiClient.post('/rent-types', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rent-types'] });
      showToast('Rent type added');
      setOpen(false);
    },
    onError: () => showToast('Failed to add rent type', 'error'),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rent Type Master</h1>
          <p className="text-sm text-slate-500">Monthly, Daily, Short-Stay billing frequencies</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Rent Type
        </button>
      </div>

      <DataTable
        data={data}
        loading={isLoading}
        searchFn={(r: { name: string }, q) => r.name.toLowerCase().includes(q)}
        columns={[
          { key: 'name', header: 'Name', render: (r: { name: string }) => <span className="font-medium">{r.name}</span> },
          { key: 'freq', header: 'Billing Frequency', render: (r: { billingFrequency: string }) => r.billingFrequency },
          { key: 'status', header: 'Status', render: (r: { status: string }) => <StatusBadge status={r.status} /> },
        ]}
      />

      <Modal open={open} title="Add Rent Type" onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createMutation.mutate(form);
          }}
          className="space-y-3"
        >
          <input
            required
            placeholder="Rent Type Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <select
            value={form.billingFrequency}
            onChange={(e) => setForm({ ...form, billingFrequency: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="MONTHLY">Monthly</option>
            <option value="DAILY">Daily</option>
            <option value="WEEKLY">Weekly</option>
          </select>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">Save</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
