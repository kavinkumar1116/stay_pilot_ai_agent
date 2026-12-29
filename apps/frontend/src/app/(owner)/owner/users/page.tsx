'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface StaffUser {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: 'WARDEN' | 'OWNER';
  status: 'ACTIVE' | 'INACTIVE';
}

export default function UsersAndRolesPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<StaffUser | null>(null);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'WARDEN' as 'WARDEN' | 'OWNER',
    status: 'ACTIVE' as 'ACTIVE' | 'INACTIVE',
  });

  const { data: staff = [], isLoading } = useQuery<StaffUser[]>({
    queryKey: ['staff'],
    queryFn: async () => (await apiClient.get('/auth/staff')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: async (): Promise<unknown> =>
      editing
        ? apiClient.patch(`/auth/staff/${editing.id}`, {
            name: form.name,
            phone: form.phone || undefined,
            role: form.role,
            status: form.status,
          })
        : apiClient.post('/auth/staff', {
            name: form.name,
            email: form.email,
            phone: form.phone || undefined,
            password: form.password,
            role: form.role,
          }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['staff'] });
      showToast(editing ? 'Staff updated' : 'Staff account created');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save staff account', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/auth/staff/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['staff'] });
      showToast('Staff account deleted');
    },
    onError: () => showToast('Cannot delete your own account', 'error'),
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Staff & Roles</h1>
          <p className="text-sm text-slate-500">Manage wardens and co-owners for your PG workspace</p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setForm({ name: '', email: '', phone: '', password: '', role: 'WARDEN', status: 'ACTIVE' });
            setOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Staff
        </button>
      </div>

      <DataTable
        data={staff}
        loading={isLoading}
        columns={[
          { key: 'name', header: 'Name', render: (u) => <span className="font-medium">{u.name}</span> },
          { key: 'email', header: 'Email', render: (u) => u.email },
          { key: 'role', header: 'Role', render: (u) => u.role },
          { key: 'status', header: 'Status', render: (u) => <StatusBadge status={u.status} /> },
          {
            key: 'actions',
            header: 'Actions',
            render: (u) => (
              <div className="flex items-center gap-3 text-xs">
                <button
                  onClick={() => {
                    setEditing(u);
                    setForm({
                      name: u.name,
                      email: u.email,
                      phone: u.phone || '',
                      password: '',
                      role: u.role,
                      status: u.status,
                    });
                    setOpen(true);
                  }}
                  className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm(`Delete staff member "${u.name}"?`)) deleteMutation.mutate(u.id);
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

      <Modal open={open} title={editing ? 'Edit Staff Member' : 'Add Staff Member'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-3"
        >
          <input
            required
            placeholder="Full Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          {!editing && (
            <>
              <input
                type="email"
                required
                placeholder="Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="Password (min 8 chars) *"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </>
          )}
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value as 'WARDEN' | 'OWNER' })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="WARDEN">Warden</option>
            <option value="OWNER">Owner</option>
          </select>
          {editing && (
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value as 'ACTIVE' | 'INACTIVE' })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
            </select>
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
              {editing ? 'Update Staff' : 'Create Staff'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
