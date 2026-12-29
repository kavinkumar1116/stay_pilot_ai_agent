'use client';

import { ReactNode, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BarChart3,
  BedDouble,
  Building2,
  ChevronDown,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Receipt,
  Settings,
  Shield,
  Users,
  Wallet,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const OWNER_NAV = [
  { label: 'Dashboard', href: '/owner/dashboard', icon: LayoutDashboard },
  {
    label: 'Masters',
    icon: Building2,
    children: [
      { label: 'PG Property Master', href: '/owner/masters/properties' },
      { label: 'Floor Master', href: '/owner/masters/floors' },
      { label: 'Room Type Master', href: '/owner/masters/room-types' },
      { label: 'Amenities Master', href: '/owner/masters/amenities' },
      { label: 'Rent Type Master', href: '/owner/masters/rent-types' },
      { label: 'Payment Mode Master', href: '/owner/masters/payment-modes' },
    ],
  },
  { label: 'PG People & Admission', href: '/owner/residents', icon: Users },
  { label: 'Rooms & Bed Grid', href: '/owner/rooms', icon: BedDouble },
  { label: 'Rent Management', href: '/owner/rent', icon: Wallet },
  { label: 'Billing & Payments', href: '/owner/billing', icon: Receipt },
  { label: 'Reports', href: '/owner/reports', icon: BarChart3 },
  { label: 'Staff & Roles', href: '/owner/users', icon: Shield },
  { label: 'Settings', href: '/owner/settings', icon: Settings },
];

export function OwnerShell({ children }: { children: ReactNode }) {
  const { user, isLoading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mastersOpen, setMastersOpen] = useState(true);

  useEffect(() => {
    if (!isLoading && (!user || (user.role !== 'OWNER' && user.role !== 'WARDEN' && user.role !== 'SUPER_ADMIN'))) {
      router.push('/login');
    }
  }, [isLoading, user, router]);

  if (isLoading || !user) {
    return <div className="min-h-screen flex items-center justify-center text-sm text-slate-500">Loading workspace...</div>;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <aside
        className={`${
          collapsed ? 'w-16' : 'w-64'
        } bg-white border-r border-slate-200 flex flex-col transition-all duration-200 shrink-0`}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200">
          {!collapsed && (
            <div className="flex items-center gap-2 font-bold text-indigo-600">
              <Building2 className="h-5 w-5" />
              <span>StayPilot</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto text-sm">
          {OWNER_NAV.map((item) => {
            const Icon = item.icon;
            if (item.children) {
              return (
                <div key={item.label}>
                  <button
                    onClick={() => setMastersOpen(!mastersOpen)}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 font-medium"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-slate-500" />
                      {!collapsed && item.label}
                    </span>
                    {!collapsed && (
                      <ChevronDown className={`h-3.5 w-3.5 transition ${mastersOpen ? 'rotate-180' : ''}`} />
                    )}
                  </button>
                  {!collapsed && mastersOpen && (
                    <div className="ml-7 mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block px-2.5 py-1.5 rounded-md text-xs ${
                            pathname === sub.href
                              ? 'bg-indigo-50 text-indigo-700 font-semibold'
                              : 'text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            const active = pathname.startsWith(item.href!);
            return (
              <Link
                key={item.href}
                href={item.href!}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg font-medium ${
                  active
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-indigo-600' : 'text-slate-500'}`} />
                {!collapsed && <span>{item.label}</span>}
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
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <div className="text-sm text-slate-500 flex items-center gap-2">
            <CreditCard className="h-4 w-4 text-indigo-600" />
            <span className="font-semibold text-slate-800">{user.tenantName}</span>
            <span>/</span>
            <span className="capitalize">{pathname.split('/').slice(2).join(' / ') || 'dashboard'}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <div className="text-right">
              <div className="font-medium text-slate-900">{user.name}</div>
              <div className="text-xs text-slate-500">{user.role}</div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
