'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { DataTable } from '@/components/ui/DataTable';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';
import { formatCurrency } from '@/utils/format';

interface Resident {
  id: string;
  residentCode: string;
  fullName: string;
  mobileNumber: string;
  email?: string | null;
  propertyId?: string | null;
  propertyName?: string | null;
  roomNumber?: string | null;
  bedNumber?: string | null;
  monthlyRent: string;
  securityDeposit: string;
  joiningDate: string;
  status: string;
}

function readFileAsBase64(file: File): Promise<{ name: string; data: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, data: String(reader.result || '') });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ResidentsPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [addOpen, setAddOpen] = useState(false);
  const [allocResident, setAllocResident] = useState<Resident | null>(null);
  const [checkoutResident, setCheckoutResident] = useState<Resident | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    mobileNumber: '',
    email: '',
    occupation: '',
    companyOrCollege: '',
    permanentAddress: '',
    emergencyContactName: '',
    emergencyContactNumber: '',
    aadharDocName: '',
    aadharDocData: '',
    licenceDocName: '',
    licenceDocData: '',
    panDocName: '',
    panDocData: '',
    createLoginAccount: false,
    loginPassword: '',
  });

  const [allocForm, setAllocForm] = useState({
    propertyId: '',
    roomId: '',
    bedId: '',
    monthlyRent: 8000,
    securityDeposit: 10000,
  });

  const [checkoutForm, setCheckoutForm] = useState({
    pendingRent: 0,
    depositAmount: 0,
    deductionAmount: 0,
    refundAmount: 0,
    remarks: '',
  });

  const { data: residents = [], isLoading } = useQuery<Resident[]>({
    queryKey: ['residents'],
    queryFn: async () => (await apiClient.get('/residents')).data.data,
  });

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });

  const { data: rooms = [] } = useQuery({
    queryKey: ['rooms'],
    queryFn: async () => (await apiClient.get('/rooms')).data.data,
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      let userId: string | undefined;
      if (form.createLoginAccount && form.email && form.loginPassword) {
        const acc = await apiClient.post('/auth/residents/account', {
          name: form.fullName,
          email: form.email,
          phone: form.mobileNumber,
          password: form.loginPassword,
        });
        userId = acc.data.data.id;
      }
      return apiClient.post('/residents', {
        fullName: form.fullName,
        mobileNumber: form.mobileNumber,
        email: form.email,
        occupation: form.occupation,
        companyOrCollege: form.companyOrCollege,
        permanentAddress: form.permanentAddress,
        emergencyContactName: form.emergencyContactName,
        emergencyContactNumber: form.emergencyContactNumber,
        aadharDocName: form.aadharDocName,
        aadharDocData: form.aadharDocData,
        licenceDocName: form.licenceDocName,
        licenceDocData: form.licenceDocData,
        panDocName: form.panDocName,
        panDocData: form.panDocData,
        userId,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['residents'] });
      showToast('Resident registered');
      setAddOpen(false);
    },
    onError: () => showToast('Please fill all required fields and KYC documents', 'error'),
  });

  const allocateMutation = useMutation({
    mutationFn: async () => {
      if (!allocResident) return;
      const prop = properties.find((p: { id: string; name: string }) => p.id === allocForm.propertyId);
      const room = rooms.find((r: { id: string; roomNumber: string; beds: Array<{ id: string; bedNumber: string }> }) => r.id === allocForm.roomId);
      const bed = room?.beds?.find((b: { id: string; bedNumber: string }) => b.id === allocForm.bedId);

      await apiClient.post(`/residents/${allocResident.id}/admit`, {
        propertyId: allocForm.propertyId,
        propertyName: prop?.name,
        roomId: allocForm.roomId,
        roomNumber: room?.roomNumber,
        bedId: allocForm.bedId,
        bedNumber: bed?.bedNumber,
        monthlyRent: allocForm.monthlyRent,
        securityDeposit: allocForm.securityDeposit,
      });

      await apiClient.post(`/residents/${allocResident.id}/rent`, {
        residentName: allocResident.fullName,
        propertyId: allocForm.propertyId,
        roomId: allocForm.roomId,
        roomNumber: room?.roomNumber,
        monthlyRent: allocForm.monthlyRent,
        securityDeposit: allocForm.securityDeposit,
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['residents'] });
      qc.invalidateQueries({ queryKey: ['rooms'] });
      qc.invalidateQueries({ queryKey: ['rooms-availability'] });
      showToast('Bed allocated & rent assigned');
      setAllocResident(null);
    },
    onError: () => showToast('Bed allocation failed (bed may be occupied)', 'error'),
  });

  const checkoutMutation = useMutation({
    mutationFn: () => {
      if (!checkoutResident) throw new Error('No resident');
      return apiClient.post(`/residents/${checkoutResident.id}/checkout`, checkoutForm);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['residents'] });
      qc.invalidateQueries({ queryKey: ['rooms'] });
      showToast('Resident checked out & bed released');
      setCheckoutResident(null);
    },
    onError: () => showToast('Checkout failed', 'error'),
  });

  const selectedRoom = rooms.find((r: { id: string }) => r.id === allocForm.roomId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">PG People & Admission</h1>
          <p className="text-sm text-slate-500">Register residents with KYC documents, allocate/transfer beds, and process checkouts</p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          Add Resident
        </button>
      </div>

      <DataTable
        data={residents}
        loading={isLoading}
        searchPlaceholder="Search by name, code, mobile..."
        searchFn={(r, q) =>
          r.fullName.toLowerCase().includes(q) ||
          r.residentCode.toLowerCase().includes(q) ||
          r.mobileNumber.includes(q)
        }
        columns={[
          {
            key: 'code',
            header: 'Resident ID',
            render: (r) => (
              <Link href={`/owner/residents/${r.id}`} className="font-mono text-xs text-indigo-600 hover:underline">
                {r.residentCode}
              </Link>
            ),
          },
          { key: 'name', header: 'Name', render: (r) => <span className="font-medium">{r.fullName}</span> },
          { key: 'mobile', header: 'Mobile', render: (r) => r.mobileNumber },
          { key: 'room', header: 'Property / Room / Bed', render: (r) => (r.roomNumber ? `${r.propertyName || ''} • Rm ${r.roomNumber} / Bed ${r.bedNumber || '-'}` : 'Unassigned') },
          { key: 'rent', header: 'Monthly Rent', render: (r) => formatCurrency(Number(r.monthlyRent)) },
          { key: 'status', header: 'Status', render: (r) => <StatusBadge status={r.status} /> },
          {
            key: 'actions',
            header: 'Actions',
            render: (r) => (
              <div className="flex gap-2 text-xs">
                <Link href={`/owner/residents/${r.id}`} className="text-slate-600 hover:underline">
                  View
                </Link>
                {r.status !== 'CHECKED_OUT' && (
                  <>
                    <button
                      onClick={() => {
                        setAllocResident(r);
                        setAllocForm({
                          propertyId: r.propertyId || '',
                          roomId: '',
                          bedId: '',
                          monthlyRent: Number(r.monthlyRent) || 8000,
                          securityDeposit: Number(r.securityDeposit) || 10000,
                        });
                      }}
                      className="text-indigo-600 hover:underline font-medium"
                    >
                      {r.roomNumber ? 'Transfer' : 'Allocate Bed'}
                    </button>
                    <button
                      onClick={() => {
                        setCheckoutResident(r);
                        setCheckoutForm({
                          pendingRent: 0,
                          depositAmount: Number(r.securityDeposit) || 0,
                          deductionAmount: 0,
                          refundAmount: Number(r.securityDeposit) || 0,
                          remarks: '',
                        });
                      }}
                      className="text-red-600 hover:underline font-medium"
                    >
                      Checkout
                    </button>
                  </>
                )}
              </div>
            ),
          },
        ]}
      />

      {/* Register Resident Modal */}
      <Modal open={addOpen} title="Register Resident" onClose={() => setAddOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            createMutation.mutate();
          }}
          className="space-y-3"
        >
          <input
            required
            placeholder="Full Name *"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              required
              placeholder="Mobile Number *"
              value={form.mobileNumber}
              onChange={(e) => setForm({ ...form, mobileNumber: e.target.value })}
              className="px-3 py-2 border rounded-lg text-sm"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="px-3 py-2 border rounded-lg text-sm"
            />
            <input
              required
              placeholder="Occupation *"
              value={form.occupation}
              onChange={(e) => setForm({ ...form, occupation: e.target.value })}
              className="px-3 py-2 border rounded-lg text-sm"
            />
            <input
              placeholder="Company / College"
              value={form.companyOrCollege}
              onChange={(e) => setForm({ ...form, companyOrCollege: e.target.value })}
              className="px-3 py-2 border rounded-lg text-sm"
            />
          </div>
          <input
            required
            placeholder="Permanent Address *"
            value={form.permanentAddress}
            onChange={(e) => setForm({ ...form, permanentAddress: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />

          <div className="border-t pt-3 space-y-2">
            <div className="text-xs font-semibold text-slate-700">PG People KYC Documents (All Required)</div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Aadhar Card *</label>
              <input
                type="file"
                required
                accept="image/*,.pdf"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const res = await readFileAsBase64(file);
                    setForm((f) => ({ ...f, aadharDocName: res.name, aadharDocData: res.data }));
                  }
                }}
                className="w-full text-xs"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Driving Licence *</label>
              <input
                type="file"
                required
                accept="image/*,.pdf"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const res = await readFileAsBase64(file);
                    setForm((f) => ({ ...f, licenceDocName: res.name, licenceDocData: res.data }));
                  }
                }}
                className="w-full text-xs"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">PAN Card *</label>
              <input
                type="file"
                required
                accept="image/*,.pdf"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const res = await readFileAsBase64(file);
                    setForm((f) => ({ ...f, panDocName: res.name, panDocData: res.data }));
                  }
                }}
                className="w-full text-xs"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-slate-700 pt-1">
            <input
              type="checkbox"
              checked={form.createLoginAccount}
              onChange={(e) => setForm({ ...form, createLoginAccount: e.target.checked })}
            />
            Create Resident Portal Login Account (requires Email & Password)
          </label>
          {form.createLoginAccount && (
            <input
              type="password"
              required
              minLength={8}
              placeholder="Resident Portal Password (min 8 chars) *"
              value={form.loginPassword}
              onChange={(e) => setForm({ ...form, loginPassword: e.target.value })}
              className="w-full px-3 py-2 border rounded-lg text-sm"
            />
          )}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAddOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
            >
              {createMutation.isPending ? 'Saving...' : 'Save Resident'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Allocate / Transfer Bed Modal */}
      <Modal
        open={Boolean(allocResident)}
        title={`Allocate / Transfer Bed — ${allocResident?.fullName || ''}`}
        onClose={() => setAllocResident(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            allocateMutation.mutate();
          }}
          className="space-y-3"
        >
          <select
            required
            value={allocForm.propertyId}
            onChange={(e) => setAllocForm({ ...allocForm, propertyId: e.target.value, roomId: '', bedId: '' })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Select Property *</option>
            {properties.map((p: { id: string; name: string }) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            required
            value={allocForm.roomId}
            onChange={(e) => {
              const rm = rooms.find((r: { id: string; defaultMonthlyRent: string }) => r.id === e.target.value);
              setAllocForm({
                ...allocForm,
                roomId: e.target.value,
                bedId: '',
                monthlyRent: rm ? Number(rm.defaultMonthlyRent) : allocForm.monthlyRent,
              });
            }}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Select Room *</option>
            {rooms
              .filter((r: { property: { id: string } }) => !allocForm.propertyId || r.property.id === allocForm.propertyId)
              .map((r: { id: string; roomNumber: string }) => (
                <option key={r.id} value={r.id}>Room {r.roomNumber}</option>
              ))}
          </select>

          <select
            required
            value={allocForm.bedId}
            onChange={(e) => setAllocForm({ ...allocForm, bedId: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Select Available Bed *</option>
            {(selectedRoom?.beds ?? [])
              .filter((b: { status: string }) => b.status === 'AVAILABLE')
              .map((b: { id: string; bedNumber: string; bedCode: string }) => (
                <option key={b.id} value={b.id}>Bed {b.bedNumber} ({b.bedCode})</option>
              ))}
          </select>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500">Monthly Rent</label>
              <input
                type="number"
                required
                value={allocForm.monthlyRent}
                onChange={(e) => setAllocForm({ ...allocForm, monthlyRent: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Security Deposit</label>
              <input
                type="number"
                required
                value={allocForm.securityDeposit}
                onChange={(e) => setAllocForm({ ...allocForm, securityDeposit: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setAllocResident(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">Confirm Allocation</button>
          </div>
        </form>
      </Modal>

      {/* Checkout Modal */}
      <Modal
        open={Boolean(checkoutResident)}
        title={`Checkout Resident — ${checkoutResident?.fullName || ''}`}
        onClose={() => setCheckoutResident(null)}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            checkoutMutation.mutate();
          }}
          className="space-y-3"
        >
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500">Pending Rent</label>
              <input
                type="number"
                value={checkoutForm.pendingRent}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, pendingRent: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Deposit Held</label>
              <input
                type="number"
                value={checkoutForm.depositAmount}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, depositAmount: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Deduction Amount</label>
              <input
                type="number"
                value={checkoutForm.deductionAmount}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, deductionAmount: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-500">Refund Amount</label>
              <input
                type="number"
                value={checkoutForm.refundAmount}
                onChange={(e) => setCheckoutForm({ ...checkoutForm, refundAmount: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>
          <textarea
            placeholder="Checkout remarks..."
            value={checkoutForm.remarks}
            onChange={(e) => setCheckoutForm({ ...checkoutForm, remarks: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          />
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setCheckoutResident(null)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-red-600 text-white text-sm font-medium">Confirm Checkout</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
