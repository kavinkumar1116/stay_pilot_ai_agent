'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BedDouble, Pencil, Plus, Trash2 } from 'lucide-react';
import { apiClient } from '@/lib/axios';
import { Modal } from '@/components/ui/Modal';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { useToast } from '@/components/ui/ToastProvider';
import { formatCurrency } from '@/utils/format';

interface Bed {
  id: string;
  bedNumber: string;
  bedCode: string;
  status: string;
  assignedResidentName?: string | null;
}

interface Room {
  id: string;
  propertyId: string;
  floorId: string;
  roomTypeId: string;
  roomNumber: string;
  bedCapacity: number;
  defaultMonthlyRent: string;
  status: string;
  property: { id: string; name: string };
  floor: { id: string; floorName: string };
  roomType: { id: string; name: string };
  beds: Bed[];
}

export default function RoomsAndAvailabilityPage() {
  const qc = useQueryClient();
  const { showToast } = useToast();
  const [propertyId, setPropertyId] = useState('');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Room | null>(null);
  const [form, setForm] = useState({
    propertyId: '',
    floorId: '',
    roomTypeId: '',
    roomNumber: '',
    bedCapacity: 2,
    defaultMonthlyRent: 8000,
    autoCreateBeds: true,
  });

  const { data: properties = [] } = useQuery({
    queryKey: ['properties'],
    queryFn: async () => (await apiClient.get('/properties')).data.data,
  });
  const { data: floors = [] } = useQuery({
    queryKey: ['floors'],
    queryFn: async () => (await apiClient.get('/floors')).data.data,
  });
  const { data: roomTypes = [] } = useQuery({
    queryKey: ['room-types'],
    queryFn: async () => (await apiClient.get('/room-types')).data.data,
  });

  const { data: availability, isLoading } = useQuery({
    queryKey: ['rooms-availability', propertyId],
    queryFn: async () => {
      const q = propertyId ? `?propertyId=${propertyId}` : '';
      return (await apiClient.get(`/rooms/availability${q}`)).data.data;
    },
  });

  const saveRoomMutation = useMutation({
    mutationFn: async (payload: typeof form): Promise<unknown> =>
      editing
        ? apiClient.patch(`/rooms/${editing.id}`, {
          roomTypeId: payload.roomTypeId,
          roomNumber: payload.roomNumber,
          bedCapacity: payload.bedCapacity,
          defaultMonthlyRent: payload.defaultMonthlyRent,
        })
        : apiClient.post('/rooms', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rooms-availability'] });
      showToast(editing ? 'Room updated' : 'Room and beds created');
      setOpen(false);
      setEditing(null);
    },
    onError: () => showToast('Failed to save room (check duplicate room number)', 'error'),
  });

  const deleteRoomMutation = useMutation({
    mutationFn: (id: string) => apiClient.delete(`/rooms/${id}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['rooms-availability'] });
      showToast('Room deleted');
    },
    onError: () => showToast('Cannot delete room while any bed is occupied', 'error'),
  });

  const rooms: Room[] = availability?.rooms ?? [];
  const summary = availability?.summary ?? { totalRooms: 0, totalBeds: 0, occupiedBeds: 0, availableBeds: 0 };

  const roomCardBorder: Record<string, string> = {
    AVAILABLE: 'border-emerald-300 bg-emerald-50/30',
    PARTIALLY_OCCUPIED: 'border-amber-300 bg-amber-50/30',
    FULLY_OCCUPIED: 'border-red-300 bg-red-50/30',
    MAINTENANCE: 'border-slate-300 bg-slate-100',
    INACTIVE: 'border-slate-300 bg-slate-100',
  };

  const bedPillColor: Record<string, string> = {
    AVAILABLE: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    OCCUPIED: 'bg-blue-100 text-blue-800 border-blue-200',
    MAINTENANCE: 'bg-slate-200 text-slate-700 border-slate-300',
    INACTIVE: 'bg-slate-200 text-slate-700 border-slate-300',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Rooms & Bed Availability Grid</h1>
          <p className="text-sm text-slate-500">
            Rooms: {summary.totalRooms} | Total Beds: {summary.totalBeds} | Occupied: {summary.occupiedBeds} | Available: {summary.availableBeds}
          </p>
        </div>

        <div className="flex gap-3">
          <select
            value={propertyId}
            onChange={(e) => setPropertyId(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm"
          >
            <option value="">All Properties</option>
            {properties.map((p: { id: string; name: string }) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
          <button
            onClick={() => {
              setEditing(null);
              setForm({
                propertyId: '',
                floorId: '',
                roomTypeId: '',
                roomNumber: '',
                bedCapacity: 2,
                defaultMonthlyRent: 8000,
                autoCreateBeds: true,
              });
              setOpen(true);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
          >
            <Plus className="h-4 w-4" />
            Add Room
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="text-sm text-slate-500">Loading room grid...</div>
      ) : rooms.length === 0 ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
          No rooms configured yet. Add a Property, Floor, and Room Type first, then create rooms.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {rooms.map((room) => {
            const hasOccupiedBed = room.beds.some((b) => b.status === 'OCCUPIED');
            return (
              <div
                key={room.id}
                className={`rounded-xl border-2 p-5 bg-white shadow-sm ${roomCardBorder[room.status] || 'border-slate-200'}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Room {room.roomNumber}</h3>
                    <p className="text-xs text-slate-500">
                      {room.property.name} • {room.floor.floorName} • {room.roomType.name}
                    </p>
                  </div>
                  <StatusBadge status={room.status} />
                </div>

                <div className="text-xs font-medium text-slate-600 mb-3">
                  Default Rent: {formatCurrency(Number(room.defaultMonthlyRent))} / month
                </div>

                <div className="space-y-2 mb-3">
                  {room.beds.map((bed) => (
                    <div
                      key={bed.id}
                      className={`flex items-center justify-between px-3 py-2 rounded-lg border text-xs font-medium ${bedPillColor[bed.status] || 'bg-slate-100'
                        }`}
                    >
                      <span className="flex items-center gap-2">
                        <BedDouble className="h-3.5 w-3.5" />
                        Bed {bed.bedNumber} ({bed.bedCode})
                      </span>
                      <span>{bed.assignedResidentName ? `${bed.assignedResidentName}` : bed.status}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-end gap-3 text-xs border-t pt-2.5">
                  <button
                    onClick={() => {
                      setEditing(room);
                      setForm({
                        propertyId: room.property.id,
                        floorId: room.floor.id,
                        roomTypeId: room.roomType.id,
                        roomNumber: room.roomNumber,
                        bedCapacity: room.bedCapacity,
                        defaultMonthlyRent: Number(room.defaultMonthlyRent),
                        autoCreateBeds: false,
                      });
                      setOpen(true);
                    }}
                    className="text-indigo-600 hover:underline inline-flex items-center gap-1"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  <button
                    disabled={hasOccupiedBed}
                    title={hasOccupiedBed ? 'Cannot delete room while a bed is occupied' : 'Delete room'}
                    onClick={() => {
                      if (!hasOccupiedBed && confirm(`Delete Room ${room.roomNumber}?`)) {
                        deleteRoomMutation.mutate(room.id);
                      }
                    }}
                    className={`inline-flex items-center gap-1 ${hasOccupiedBed ? 'text-slate-400 cursor-not-allowed' : 'text-red-600 hover:underline'
                      }`}
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={open} title={editing ? `Edit Room ${editing.roomNumber}` : 'Add Room (Auto-creates Beds)'} onClose={() => setOpen(false)}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveRoomMutation.mutate(form);
          }}
          className="space-y-3"
        >
          <select
            required
            disabled={Boolean(editing)}
            value={form.propertyId}
            onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Select Property *</option>
            {properties.map((p: { id: string; name: string }) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>

          <select
            required
            disabled={Boolean(editing)}
            value={form.floorId}
            onChange={(e) => setForm({ ...form, floorId: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Select Floor *</option>
            {floors
              .filter((f: { propertyId: string }) => !form.propertyId || f.propertyId === form.propertyId)
              .map((f: { id: string; floorName: string }) => (
                <option key={f.id} value={f.id}>{f.floorName}</option>
              ))}
          </select>

          <select
            required
            value={form.roomTypeId}
            onChange={(e) => setForm({ ...form, roomTypeId: e.target.value })}
            className="w-full px-3 py-2 border rounded-lg text-sm"
          >
            <option value="">Select Room Type *</option>
            {roomTypes.map((rt: { id: string; name: string; sharingCapacity: number }) => (
              <option key={rt.id} value={rt.id}>{rt.name} ({rt.sharingCapacity} sharing)</option>
            ))}
          </select>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs text-slate-600">Room # *</label>
              <input
                required
                placeholder="Room # *"
                value={form.roomNumber}
                onChange={(e) => setForm({ ...form, roomNumber: e.target.value })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-600">Bed Capacity</label>
              <input
                type="number"
                min={1}
                required
                value={form.bedCapacity}
                onChange={(e) => setForm({ ...form, bedCapacity: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-slate-600">Monthly Rent</label>
              <input
                type="number"
                min={1}
                required
                value={form.defaultMonthlyRent}
                onChange={(e) => setForm({ ...form, defaultMonthlyRent: Number(e.target.value) })}
                className="w-full px-3 py-2 border rounded-lg text-sm"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 border rounded-lg text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
              {editing ? 'Update Room' : 'Save Room'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
