import { ResidentShell } from '@/components/layout/ResidentShell';

export default function ResidentLayout({ children }: { children: React.ReactNode }) {
  return <ResidentShell>{children}</ResidentShell>;
}
