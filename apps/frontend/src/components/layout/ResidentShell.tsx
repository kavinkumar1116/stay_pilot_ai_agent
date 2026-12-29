'use client';

import { ReactNode, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { BedDouble, CreditCard, KeyRound, LayoutDashboard, LogOut, Receipt, User, Wallet } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const RESIDENT_NAV = [
  { label: 'Dashboard', href: '/resident/dashboard', icon: LayoutDashboard },
  { label: 'My Profile', href: '/resident/profile', icon: User },
  { label: 'My Room', href: '/resident/room', icon: BedDouble },
  { label: 'My Rent', href: '/resident/rent', icon: Wallet },
  { label: 'My Invoices', href: '/resident/invoices', icon: Receipt },
  { label: 'Payment History', href: '/resident/payments', icon: CreditCard },
  { label: 'Change Password', href: '/resident/change-password', icon: KeyRound },
];

export function ResidentShell({ children }: { children: ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && (!user || user.role !== 'RESIDENT')) {
      router.push('/login');
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">Loading resident portal...</div>;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="h-16 px-5 flex items-center font-bold text-indigo-600 border-b border-slate-200">
          StayPilot Resident
        </div>
        <nav className="flex-1 p-3 space-y-1 text-sm">
          {RESIDENT_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium ${
                  active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-slate-200">
          <button
            onClick={logout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <span className="font-semibold text-slate-800">{user.tenantName}</span>
          <span className="text-sm text-slate-600">{user.name}</span>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
