'use client';

import { useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/axios';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [devToken, setDevToken] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiClient.post('/auth/forgot-password', { email });
      setMessage(res.data.data.message);
      if (res.data.data.devResetToken) {
        setDevToken(res.data.data.devResetToken);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <h1 className="text-xl font-bold text-slate-900 mb-2">Forgot Password</h1>
        <p className="text-sm text-slate-500 mb-6">Enter your email to generate a reset token.</p>
        {message && (
          <div className="mb-4 rounded-lg bg-indigo-50 border border-indigo-200 p-3 text-sm text-indigo-800">
            {message}
            {devToken && (
              <div className="mt-2 text-xs break-all">
                Dev Reset Token: <code>{devToken}</code> —{' '}
                <Link href={`/reset-password?token=${devToken}`} className="underline font-semibold">
                  Reset now
                </Link>
              </div>
            )}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium"
          >
            {loading ? 'Sending...' : 'Request Reset'}
          </button>
        </form>
        <div className="mt-4 text-center text-sm">
          <Link href="/login" className="text-indigo-600 hover:underline">
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
}
