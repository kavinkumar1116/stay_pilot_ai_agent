'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface Property {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  propertyType: string;
  totalFloors: number;
  status: string;
}

const EMPTY_FORM = {
  name: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
  propertyType: 'COLIVING',
  totalFloors: 1,
};

export default function PropertiesMasterPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Property | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const { data: properties = [], isLoading } = useQuery<Property[]>({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: (payload: typeof form) =>
      editing ? apiClient.patch(`/properties/${editing.id}`, payload) : apiClient.post('/properties', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['properties'] });
      showToast(editing ? 'Property updated' : 'Property created');
      setOpen(false);
      setEditing(null);
      setForm(EMPTY_FORM);
    },
    onError: () => showToast('Failed to save property', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/properties/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['properties'] });
      showToast('Property deleted');
    },
    onError: () => showToast('Cannot delete property with occupied beds', 'error'),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      apiClient.patch(`/properties/${id}`, { status: status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['properties'] });
      showToast('Property status updated');
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">PG Property Master</h1>
          <p className="text-sm text-slate-500">Manage your PG buildings and locations</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setForm(EMPTY_FORM);
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700"
        >
          <Plus className="h-4 w-4" />
          Add Property
        </button>
      </div>

      <DataTable
        data={properties}
        loading={isLoading}
        searchPlaceholder="Search properties by name, city..."
        searchFn={(row, q) =>
          row.name.toLowerCase().includes(q) || row.city.toLowerCase().includes(q)
        }
        columns={[
          { key: 'name', header: 'Property Name', render: (r) => <span className="font-medium">{r.name}</span> },
          { key: 'type', header: 'Type', render: (r) => r.propertyType },
          { key: 'city', header: 'City', render: (r) => `${r.city}, ${r.state}` },
          { key: 'floors', header: 'Floors', render: (r) => r.totalFloors },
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
                      address: r.address,
                      city: r.city,
                      state: r.state,
                      pinCode: r.pinCode,
                      propertyType: r.propertyType,
                      totalFloors: r.totalFloors,
                    });
                    setOpen(true);
                  }}
                  className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => toggleMutation.mutate({ id: r.id, status: r.status })}
                  className="text-slate-600 hover:underline"
                >
                  {r.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete property "${r.name}"?`)) deleteMutation.mutate(r.id);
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

      <Modal open={open} title={editing ? 'Edit PG Property' : 'Add PG Property'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate(form);
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600">Property Name *</label>
              <input
                required
                placeholder="Property Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600">Property Type *</label>
              <select
                value={form.propertyType}
                onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              >
                <option value="COLIVING">Co-Living</option>
                <option value="MENS">Mens PG</option>
                <option value="WOMENS">Womens PG</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Address *</label>
            <input
              required
              placeholder="Address *"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600">City *</label>
              <input
                required
                placeholder="City *"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600">State *</label>
              <input
                required
                placeholder="State *"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-600">PIN Code *</label>
              <input
                required
                placeholder="PIN Code *"
                value={form.pinCode}
                onChange={(e) => setForm({ ...form, pinCode: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-600">Total Floors</label>
            <input
              type="number"
              min={1}
              value={form.totalFloors}
              onChange={(e) => setForm({ ...form, totalFloors: Number(e.target.value) })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <div className="flex justify-end gap-2 pt-3">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded-lg text-sm">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saveMutation.isPending}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
            >
              {saveMutation.isPending ? 'Saving...' : editing ? 'Update Property' : 'Save Property'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
