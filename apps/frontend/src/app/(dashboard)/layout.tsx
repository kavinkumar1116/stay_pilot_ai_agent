import { Sidebar } from '@/components/layout/Sidebar';
import { ProtectedRoute } from '@/components/guards/ProtectedRoute';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen flex">
        <Sidebar />
        <main className="flex-1 p-6 bg-slate-50">{children}</main>
      </div>
    </ProtectedRoute>
  );
}
