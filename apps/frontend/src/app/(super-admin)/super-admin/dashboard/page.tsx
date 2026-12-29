'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface TenantRow {
  id: string;
  name: string;
  ownerName: string;
  email: string;
  status: string;
  subscriptionPlan: string;
  _count: { users: number };
}

export default function SuperAdminDashboardPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();

  const { data: tenants = [], isLoading } = useQuery<TenantRow[]>({
    queryKey: ['admin-tenants'],
    queryFn: async () => (await apiClient.get('/auth/tenants')).data.data,
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) =>
      apiClient.patch(`/auth/tenants/${id}`, { status: status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-tenants'] });
      showToast('Tenant status updated');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Platform Tenant Management</h1>
        <p className="text-sm text-slate-500">
          Total Tenants: {tenants.length} • Active: {tenants.filter((t) => t.status === 'ACTIVE').length}
        </p>
      </div>

      <DataTable
        data={tenants}
        loading={isLoading}
        searchFn={(t, q) => t.name.toLowerCase().includes(q) || t.email.toLowerCase().includes(q)}
        columns={[
          { key: 'name', header: 'PG Workspace', render: (t) => <span className="font-medium">{t.name}</span> },
          { key: 'owner', header: 'Owner', render: (t) => t.ownerName },
          { key: 'email', header: 'Email', render: (t) => t.email },
          { key: 'users', header: 'Users', render: (t) => t._count.users },
          { key: 'plan', header: 'Plan', render: (t) => t.subscriptionPlan },
          { key: 'status', header: 'Status', render: (t) => <StatusBadge status={t.status} /> },
          {
            key: 'action',
            header: 'Actions',
            render: (t) => (
              <button
                onClick={() => toggleMutation.mutate({ id: t.id, status: t.status })}
                className="text-xs text-indigo-600 hover:underline font-medium"
              >
                {t.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
              </button>
            ),
          },
        ]}
      />
    </div>
  );
}
