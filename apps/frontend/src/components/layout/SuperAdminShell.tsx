'use client';

import { ReactNode, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Building2, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export function SuperAdminShell({ children }: { children: ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'SUPER_ADMIN')) {
      router.push('/login');
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">Loading admin console...</div>;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col shrink-0">
        <div className="h-16 px-5 flex items-center gap-2 font-bold border-b border-slate-800">
          <ShieldCheck className="h-5 w-5 text-indigo-400" />
          <span>StayPilot Admin</span>
        </div>
        <nav className="flex-1 p-3 space-y-1 text-sm">
          <Link href="/super-admin/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800">
            <Building2 className="h-4 w-4" />
            <span>Platform & Tenants</span>
          </Link>
        </nav>
        <div className="p-3 border-t border-slate-800">
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-slate-800"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
