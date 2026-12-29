'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { apiClient } from '@/lib/axios';

function ResetPasswordForm() {
  const params = useSearchParams();
  const [token, setToken] = useState(params.get('token') || '');
  const [newPassword, setNewPassword] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    try {
      await apiClient.post('/auth/reset-password', { token, newPassword });
      setDone(true);
    } catch {
      setError('Invalid or expired reset token');
    }
  }

  return (
    <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
      <h1 className="text-xl font-bold text-slate-900 mb-4">Reset Password</h1>
      {done ? (
        <div className="space-y-4">
          <p className="text-sm text-green-700 bg-green-50 p-3 rounded-lg">
            Password reset successfully.
          </p>
          <Link href="/login" className="block text-center py-2 rounded-lg bg-indigo-600 text-white text-sm">
            Sign in
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <p className="text-sm text-red-600">{error}</p>}
          <input
            type="text"
            required
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Reset token"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
          <input
            type="password"
            required
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password (min 8 chars)"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
          <button type="submit" className="w-full py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium">
            Reset Password
          </button>
        </form>
      )}
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <Suspense fallback={<div>Loading...</div>}>
        <ResetPasswordForm />
      </Suspense>
    </div>
  );
}
