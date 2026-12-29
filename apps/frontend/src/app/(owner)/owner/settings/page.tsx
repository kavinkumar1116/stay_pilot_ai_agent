'use client';

import { useState } from 'react';
import { apiClient } from '@/lib/axios';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/ToastProvider';

export default function SettingsPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiClient.post('/auth/change-password', { currentPassword, newPassword });
      showToast('Password updated successfully');
      setCurrentPassword('');
      setNewPassword('');
    } catch {
      showToast('Failed to change password', 'error');
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500">Owner profile and security settings</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-2 text-sm">
        <h2 className="font-semibold text-slate-900">Profile</h2>
        <div><span className="text-slate-500">Name:</span> {user?.name}</div>
        <div><span className="text-slate-500">Email:</span> {user?.email}</div>
        <div><span className="text-slate-500">Workspace:</span> {user?.tenantName}</div>
        <div><span className="text-slate-500">Role:</span> {user?.role}</div>
      </div>

      <form onSubmit={handleChangePassword} className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
        <h2 className="font-semibold text-slate-900 text-sm">Change Password</h2>
        <input
          type="password"
          required
          placeholder="Current Password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm"
        />
        <input
          type="password"
          required
          minLength={8}
          placeholder="New Password (min 8 chars)"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg text-sm"
        />
        <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium">
          Update Password
        </button>
      </form>
    </div>
  );
}
