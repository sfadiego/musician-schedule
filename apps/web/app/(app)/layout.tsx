import { AppShell } from "@/components/layout/app-shell";
import { getSession } from "@/server/auth/session";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { role, bandName } = await getSession();
  return (
    <AppShell role={role} bandName={bandName}>
      {children}
    </AppShell>
  );
}
