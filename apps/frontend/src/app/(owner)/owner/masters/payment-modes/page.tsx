'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { CreditCard, Pencil, Plus, QrCode, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';

interface PaymentModeConfig {
  id: string;
  propertyId: string;
  propertyName?: string | null;
  provider: 'GPAY' | 'RAZORPAY';
  name: string;
  upiId?: string | null;
  merchantName?: string | null;
  razorpayKeyId?: string | null;
  razorpayKeySecret?: string | null;
  status: string;
}

export default function PaymentModesMasterPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [selectedPropertyId, setSelectedPropertyId] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<PaymentModeConfig | null>(null);
  const [form, setForm] = useState({
    propertyId: '',
    provider: 'GPAY' as 'GPAY' | 'RAZORPAY',
    upiId: '',
    merchantName: '',
    razorpayKeyId: '',
    razorpayKeySecret: '',
  });

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const { data: modes = [], isLoading } = useQuery<PaymentModeConfig[]>({
    queryKey: ['payment-modes', selectedPropertyId],
    queryFn: async () => {
      const q = selectedPropertyId ? `?propertyId=${selectedPropertyId}` : '';
      return (await apiClient.get(`/payment-modes${q}`)).data.data;
    },
  });

  const saveMutation = useMutation({
    mutationFn: () => {
      const prop = properties.find((p: { id: string; name: string }) => p.id === form.propertyId);
      const payload = {
        ...form,
        propertyName: prop?.name,
        name: form.provider === 'GPAY' ? 'GPay Merchant UPI' : 'Razorpay Gateway',
      };
      return editing
        ? apiClient.patch(`/payment-modes/${editing.id}`, payload)
        : apiClient.post('/payment-modes', payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['payment-modes'] });
      showToast(editing ? 'Payment configuration updated' : 'Payment configuration saved');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save (one GPay & one Razorpay per property)', 'error'),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/payment-modes/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['payment-modes'] });
      showToast('Payment configuration deleted');
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Payment Gateway & Merchant Master</h1>
          <p className="text-sm text-slate-500">
            Configure GPay (UPI) & Razorpay dummy integration details per PG Property
          </p>
        </div>

        <div className="flex gap-3">
          <select
            value={selectedPropertyId}
            onChange={(e) => setSelectedPropertyId(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="">All PG Properties</option>
            {properties.map((p: { id: string; name: string }) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setEditing(null);
              setForm({
                propertyId: selectedPropertyId || '',
                provider: 'GPAY',
                upiId: '',
                merchantName: '',
                razorpayKeyId: '',
                razorpayKeySecret: '',
              });
              setOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
          >
            <Plus className="h-4 w-4" />
            Configure Payment
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="text-sm text-slate-500">Loading payment configurations...</div>
      ) : modes.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          No GPay or Razorpay merchant details configured yet. Click &quot;Configure Payment&quot; to add one for a PG Property.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {modes.map((m) => (
            <div key={m.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                    {m.provider === 'GPAY' ? <QrCode className="h-5 w-5" /> : <CreditCard className="h-5 w-5" />}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900">
                      {m.provider === 'GPAY' ? 'GPay Merchant (UPI)' : 'Razorpay Integration'}
                    </div>
                    <div className="text-xs text-slate-500">{m.propertyName || 'PG Property'}</div>
                  </div>
                </div>
                <StatusBadge status={m.status} />
              </div>

              {m.provider === 'GPAY' ? (
                <div className="text-sm text-slate-700 space-y-1 bg-slate-50 p-3 rounded-lg">
                  <div><span className="text-slate-500">Merchant Name:</span> {m.merchantName || '-'}</div>
                  <div><span className="text-slate-500">GPay UPI ID:</span> <span className="font-mono">{m.upiId || '-'}</span></div>
                </div>
              ) : (
                <div className="text-sm text-slate-700 space-y-1 bg-slate-50 p-3 rounded-lg">
                  <div><span className="text-slate-500">Razorpay Key ID:</span> <span className="font-mono">{m.razorpayKeyId || '-'}</span></div>
                  <div><span className="text-slate-500">Key Secret:</span> <span className="font-mono">{m.razorpayKeySecret ? '••••••••••••' : '-'}</span></div>
                </div>
              )}

              <div className="flex justify-end gap-3 text-xs pt-1">
                <button
                  onClick={() => {
                    setEditing(m);
                    setForm({
                      propertyId: m.propertyId,
                      provider: m.provider,
                      upiId: m.upiId || '',
                      merchantName: m.merchantName || '',
                      razorpayKeyId: m.razorpayKeyId || '',
                      razorpayKeySecret: m.razorpayKeySecret || '',
                    });
                    setOpen(true);
                  }}
                  className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                >
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm('Delete this payment configuration?')) deleteMutation.mutate(m.id);
                  }}
                  className="text-red-600 hover:underline inline-flex items-center gap-1"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={open}
        title={editing ? 'Edit Property Payment Details' : 'Configure Property Payment Details'}
        onClose={() => setOpen(false)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveMutation.mutate();
          }}
          className="space-y-3"
        >
          <div>
            <label className="text-xs font-medium text-slate-600">PG Property *</label>
            <select
              required
              disabled={Boolean(editing)}
              value={form.propertyId}
              onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              <option value="">Select PG Property *</option>
              {properties.map((p: { id: string; name: string }) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-xs font-medium text-slate-600">Payment Provider *</label>
            <select
              disabled={Boolean(editing)}
              value={form.provider}
              onChange={(e) => setForm({ ...form, provider: e.target.value as 'GPAY' | 'RAZORPAY' })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            >
              <option value="GPAY">GPay (Merchant UPI)</option>
              <option value="RAZORPAY">Razorpay (Gateway)</option>
            </select>
          </div>

          {form.provider === 'GPAY' ? (
            <>
              <div>
                <label className="text-xs font-medium text-slate-600">Merchant Display Name *</label>
                <input
                  required
                  placeholder="e.g. Sunrise PG Hostel"
                  value={form.merchantName}
                  onChange={(e) => setForm({ ...form, merchantName: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">GPay UPI ID *</label>
                <input
                  required
                  placeholder="e.g. sunrisepg@okicici"
                  value={form.upiId}
                  onChange={(e) => setForm({ ...form, upiId: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="text-xs font-medium text-slate-600">Razorpay Key ID (Dummy / Test) *</label>
                <input
                  required
                  placeholder="rzp_test_xxxxxxxxxxxx"
                  value={form.razorpayKeyId}
                  onChange={(e) => setForm({ ...form, razorpayKeyId: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-slate-600">Razorpay Key Secret (Dummy / Test) *</label>
                <input
                  required
                  type="password"
                  placeholder="Secret key"
                  value={form.razorpayKeySecret}
                  onChange={(e) => setForm({ ...form, razorpayKeySecret: e.target.value })}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
              </div>
            </>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
              {editing ? 'Update' : 'Save Configuration'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
