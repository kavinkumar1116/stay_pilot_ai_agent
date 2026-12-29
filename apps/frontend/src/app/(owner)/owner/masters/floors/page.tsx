'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface Floor {
  id: string;
  propertyId: string;
  floorNumber: number;
  floorName: string;
  description?: string | null;
  status: string;
  property?: { name: string };
}

export default function FloorsMasterPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Floor | null>(null);
  const [form, setForm] = useState({ propertyId: '', floorNumber: 1, floorName: '', description: '' });

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const { data: floors = [], isLoading } = useQuery<Floor[]>({
    queryKey: ['floors'],
    queryFn: async () => (await apiClient.get('/floors')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: (payload: typeof form) =>
      editing ? apiClient.patch(`/floors/${editing.id}`, payload) : apiClient.post('/floors', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['floors'] });
      showToast(editing ? 'Floor updated' : 'Floor added');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save floor', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/floors/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['floors'] });
      showToast('Floor deleted');
    },
    onError: () => showToast('Failed to delete floor', 'error'),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Floor Master</h1>
          <p className="text-sm text-slate-500">Configure floors per property</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setForm({ propertyId: '', floorNumber: 1, floorName: '', description: '' });
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Floor
        </button>
      </div>

      <DataTable
        data={floors}
        loading={isLoading}
        searchFn={(r, q) =>
          r.floorName.toLowerCase().includes(q) || (r.property?.name.toLowerCase().includes(q) ?? false)
        }
        columns={[
          { key: 'property', header: 'Property', render: (r) => r.property?.name || '-' },
          { key: 'num', header: 'Floor #', render: (r) => r.floorNumber },
          { key: 'name', header: 'Floor Name', render: (r) => <span className="font-medium">{r.floorName}</span> },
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
                      floorNumber: r.floorNumber,
                      floorName: r.floorName,
                      description: r.description || '',
                    });
                    setOpen(true);
                  }}
                  className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete floor "${r.floorName}"?`)) deleteMutation.mutate(r.id);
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

      <Modal open={open} title={editing ? 'Edit Floor' : 'Add Floor'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate(form);
          }}
          className="space-y-3"
        >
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
          <input
            type="number"
            required
            placeholder="Floor Number"
            value={form.floorNumber}
            onChange={(e) => setForm({ ...form, floorNumber: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <input
            required
            placeholder="Floor Name (e.g. First Floor) *"
            value={form.floorName}
            onChange={(e) => setForm({ ...form, floorName: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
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
