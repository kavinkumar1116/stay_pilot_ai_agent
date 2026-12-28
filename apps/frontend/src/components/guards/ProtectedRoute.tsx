'use client';

import { ReactNode } from 'react';

export function ProtectedRoute({ children }: { children: ReactNode }) {
  // Route protection hook/redirect logic to be wired with auth state
  return <>{children}</>;
}
