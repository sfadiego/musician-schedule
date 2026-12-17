import { Suspense } from "react";
import type { Role } from "@ensamble/shared";
import { SidebarInset, SidebarProvider } from "@/components/ui/navigation/sidebar";
import { NotificationBell } from "@/features/notifications/components/notification-bell";
import { AppSidebar, AppSidebarFallback } from "./app-sidebar";
import { BandLabel } from "./band-label";
import { BottomNav, BottomNavFallback } from "./bottom-nav";
import { Brand } from "./brand";

type Props = { role: Role; bandName: string; children: React.ReactNode };

export function AppShell({ role, bandName, children }: Props) {
  const band = <BandLabel name={bandName} />;
  return (
    <SidebarProvider>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-card focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:shadow-md focus:ring-2 focus:ring-ring"
      >
        Saltar al contenido
      </a>
      {/* Suspense: las rutas con parámetros no conocen la URL al compilar */}
      <Suspense fallback={<AppSidebarFallback role={role}>{band}</AppSidebarFallback>}>
        <AppSidebar role={role}>{band}</AppSidebar>
      </Suspense>
      <SidebarInset id="contenido" tabIndex={-1} className="min-w-0 bg-background outline-none">
        {/* Celular: no hay menú lateral, así que la campana va arriba */}
        <header className="flex w-full items-center justify-between gap-3 px-4 pt-4 md:hidden">
          <Brand />
          <NotificationBell count={0} />
        </header>
        <div className="mx-auto w-full max-w-5xl px-4 pt-4 pb-24 md:px-8 md:pb-8">{children}</div>
      </SidebarInset>
      <Suspense fallback={<BottomNavFallback role={role} />}>
        <BottomNav role={role} />
      </Suspense>
    </SidebarProvider>
  );
}
