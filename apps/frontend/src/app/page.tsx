import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-4">StayPilot AI</h1>
      <p className="text-slate-600 mb-6">AI-Powered Multi-Tenant PG Management SaaS</p>
      <div className="flex gap-4">
        <Link href="/login" className="px-4 py-2 rounded bg-slate-900 text-white">
          Sign In
        </Link>
        <Link href="/owner/dashboard" className="px-4 py-2 rounded border border-slate-300">
          Owner Dashboard
        </Link>
      </div>
    </main>
  );
}
