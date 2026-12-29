'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface Amenity {
  id: string;
  name: string;
  description?: string | null;
  status: string;
}

export default function AmenitiesMasterPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Amenity | null>(null);
  const [form, setForm] = useState({ name: '', description: '' });

  const { data = [], isLoading } = useQuery<Amenity[]>({
    queryKey: ['amenities'],
    queryFn: async () => (await apiClient.get('/amenities')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: (payload: typeof form) =>
      editing ? apiClient.patch(`/amenities/${editing.id}`, payload) : apiClient.post('/amenities', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['amenities'] });
      showToast(editing ? 'Amenity updated' : 'Amenity added');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save amenity', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/amenities/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['amenities'] });
      showToast('Amenity deleted');
    },
    onError: () => showToast('Failed to delete amenity', 'error'),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Amenities Master</h1>
          <p className="text-sm text-slate-500">WiFi, Laundry, Meals, Power Backup, Housekeeping</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setForm({ name: '', description: '' });
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Amenity
        </button>
      </div>

      <DataTable
        data={data}
        loading={isLoading}
        searchFn={(r, q) => r.name.toLowerCase().includes(q)}
        columns={[
          { key: 'name', header: 'Amenity', render: (r) => <span className="font-medium">{r.name}</span> },
          { key: 'desc', header: 'Description', render: (r) => r.description || '-' },
          { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              <div className="flex items-center gap-3 text-xs">
                <button
                  onClick={() => {
                    setEditing(r);
                    setForm({ name: r.name, description: r.description || '' });
                    setOpen(true);
                  }}
                  className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete amenity "${r.name}"?`)) deleteMutation.mutate(r.id);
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

      <Modal open={open} title={editing ? 'Edit Amenity' : 'Add Amenity'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate(form);
          }}
          className="space-y-3"
        >
          <input
            required
            placeholder="Amenity Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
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
