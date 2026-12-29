export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    ACTIVE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    AVAILABLE: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    PAID: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    COLLECTED: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    OCCUPIED: 'bg-blue-50 text-blue-700 border-blue-200',
    PARTIALLY_OCCUPIED: 'bg-amber-50 text-amber-700 border-amber-200',
    PARTIALLY_PAID: 'bg-amber-50 text-amber-700 border-amber-200',
    PENDING_ADMISSION: 'bg-amber-50 text-amber-700 border-amber-200',
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    FULLY_OCCUPIED: 'bg-red-50 text-red-700 border-red-200',
    UNPAID: 'bg-red-50 text-red-700 border-red-200',
    OVERDUE: 'bg-red-50 text-red-700 border-red-200',
    SUSPENDED: 'bg-red-50 text-red-700 border-red-200',
    INACTIVE: 'bg-slate-100 text-slate-600 border-slate-200',
    MAINTENANCE: 'bg-slate-100 text-slate-600 border-slate-200',
    CHECKED_OUT: 'bg-slate-100 text-slate-600 border-slate-200',
    REFUNDED: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  };

  const cls = map[status] || 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${cls}`}>
      {status.replace(/_/g, ' ')}
    </span>
  );
}
