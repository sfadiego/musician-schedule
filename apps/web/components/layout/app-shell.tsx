import { Suspense } from "react";
import type { Role } from "@ensamble/shared";
import { SidebarInset, SidebarProvider } from "@/components/ui/navigation/sidebar";
import { AppSidebar, AppSidebarFallback } from "./app-sidebar";
import { BottomNav, BottomNavFallback } from "./bottom-nav";
import { Brand } from "./brand";

type Props = { role: Role; bandName: string; children: React.ReactNode };

export function AppShell({ role, children }: Props) {
  return (
    <SidebarProvider>
      {/* Suspense: las rutas con parámetros no conocen la URL al compilar */}
      <Suspense fallback={<AppSidebarFallback role={role} />}>
        <AppSidebar role={role} />
      </Suspense>
      <SidebarInset className="min-w-0 bg-background">
        <header className="mx-auto flex w-full max-w-5xl items-center gap-3 px-4 pt-4 md:px-8">
          <span className="md:hidden">
            <Brand />
          </span>
        </header>
        <div className="mx-auto w-full max-w-5xl px-4 pt-4 pb-24 md:px-8 md:pb-8">{children}</div>
      </SidebarInset>
      <Suspense fallback={<BottomNavFallback role={role} />}>
        <BottomNav role={role} />
      </Suspense>
    </SidebarProvider>
  );
}
