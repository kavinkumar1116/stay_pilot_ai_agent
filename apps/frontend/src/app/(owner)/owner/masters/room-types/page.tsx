'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface RoomType {
  id: string;
  name: string;
  sharingCapacity: number;
  isAc: boolean;
  description?: string | null;
  status: string;
}

export default function RoomTypesMasterPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<RoomType | null>(null);
  const [form, setForm] = useState({ name: '', sharingCapacity: 2, isAc: false, description: '' });

  const { data: roomTypes = [], isLoading } = useQuery<RoomType[]>({
    queryKey: ['room-types'],
    queryFn: async () => (await apiClient.get('/room-types')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: (payload: typeof form) =>
      editing ? apiClient.patch(`/room-types/${editing.id}`, payload) : apiClient.post('/room-types', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['room-types'] });
      showToast(editing ? 'Room type updated' : 'Room type added');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save room type', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/room-types/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['room-types'] });
      showToast('Room type deleted');
    },
    onError: () => showToast('Cannot delete room type in use', 'error'),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Room Type Master</h1>
          <p className="text-sm text-slate-500">Single, Double, Triple, Four Sharing & AC options</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setForm({ name: '', sharingCapacity: 2, isAc: false, description: '' });
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Room Type
        </button>
      </div>

      <DataTable
        data={roomTypes}
        loading={isLoading}
        searchFn={(r, q) => r.name.toLowerCase().includes(q)}
        columns={[
          { key: 'name', header: 'Name', render: (r) => <span className="font-medium">{r.name}</span> },
          { key: 'cap', header: 'Sharing Capacity', render: (r) => r.sharingCapacity },
          { key: 'ac', header: 'AC / Non-AC', render: (r) => (r.isAc ? 'AC' : 'Non-AC') },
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
                      name: r.name,
                      sharingCapacity: r.sharingCapacity,
                      isAc: r.isAc,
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
                    if (confirm(`Delete room type "${r.name}"?`)) deleteMutation.mutate(r.id);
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

      <Modal open={open} title={editing ? 'Edit Room Type' : 'Add Room Type'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate(form);
          }}
          className="space-y-3"
        >
          <input
            required
            placeholder="Room Type Name (e.g. Double Sharing AC) *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <input
            type="number"
            min={1}
            required
            placeholder="Sharing Capacity"
            value={form.sharingCapacity}
            onChange={(e) => setForm({ ...form, sharingCapacity: Number(e.target.value) })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.isAc}
              onChange={(e) => setForm({ ...form, isAc: e.target.checked })}
            />
            Air Conditioned (AC)
          </label>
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
