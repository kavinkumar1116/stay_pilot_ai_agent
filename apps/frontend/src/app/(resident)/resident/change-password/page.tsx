'use client';

import { useState } from 'react';
import { apiClient } from '@/lib/axios';
import { useToast } from '@/components/ui/ToastProvider';

export default function ResidentChangePasswordPage() {
  const { showToast } = useToast();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await apiClient.post('/auth/change-password', { currentPassword, newPassword });
      showToast('Password updated');
      setCurrentPassword('');
      setNewPassword('');
    } catch {
      showToast('Failed to update password', 'error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-6 max-w-md space-y-4">
      <h1 className="text-xl font-bold text-slate-900">Change Password</h1>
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
  );
}
