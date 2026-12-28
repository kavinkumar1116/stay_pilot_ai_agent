'use client';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="p-8">
      <h2 className="text-lg font-semibold text-red-600">Something went wrong</h2>
      <p className="text-sm text-slate-600 my-2">{error.message}</p>
      <button onClick={reset} className="px-3 py-1.5 rounded bg-slate-900 text-white text-sm">
        Try again
      </button>
    </div>
  );
}
