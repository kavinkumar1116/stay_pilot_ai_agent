import Link from 'next/link';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'Properties', href: '/properties' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Beds', href: '/beds' },
  { label: 'Residents', href: '/residents' },
  { label: 'Billing', href: '/billing' },
  { label: 'Payments', href: '/payments' },
  { label: 'Tickets', href: '/tickets' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'AI Assistant', href: '/ai-assistant' },
  { label: 'Documents', href: '/documents' },
  { label: 'Reports', href: '/reports' },
  { label: 'Tenants', href: '/tenants' },
  { label: 'Roles', href: '/roles' },
  { label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-slate-950 text-slate-100 p-4">
      <div className="text-lg font-bold mb-6">StayPilot AI</div>
      <nav className="space-y-1">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded px-3 py-2 text-sm hover:bg-slate-800"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
