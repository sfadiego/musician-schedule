import { Suspense } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Skeleton } from "@/components/ui/display/skeleton";
import { getSession } from "@/server/auth/session";

// La sesión se lee al pedir la página, por eso va dentro de Suspense
async function SessionShell({ children }: { children: React.ReactNode }) {
  const { role, bandName } = await getSession();
  return (
    <AppShell role={role} bandName={bandName}>
      {children}
    </AppShell>
  );
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<Skeleton className="m-4 h-8 w-40" />}>
      <SessionShell>{children}</SessionShell>
    </Suspense>
  );
}
