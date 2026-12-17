"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOutIcon } from "lucide-react";
import type { Role } from "@ensamble/shared";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/navigation/sidebar";
import { NotificationBell } from "@/features/notifications/components/notification-bell";
import { Brand } from "./brand";
import { isActive, navItems, type NavItem } from "./nav-items";

const itemClass = "h-11 gap-3 px-3 text-sm font-semibold [&_svg]:size-4.5";

function Item({ href, label, icon: Icon, active }: NavItem & { active: boolean }) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={active}
        className={itemClass}
        render={<Link href={href} aria-current={active ? "page" : undefined} />}
      >
        <Icon />
        <span>{label}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

type Props = { role: Role; children: React.ReactNode };

/** Menú lateral (computadora). Arriba la campana y la agrupación; perfil y salir van abajo. */
function SidebarView({ role, children, pathname }: Props & { pathname: string }) {
  const items = navItems[role];
  const profile = items[items.length - 1];
  return (
    <Sidebar>
      <SidebarHeader className="gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <Brand />
          <NotificationBell count={0} />
        </div>
        {children}
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarMenu>
          {/* "Nuevo" solo va en el menú inferior: en computadora se crea desde la página */}
          {items.slice(0, -1).filter((item) => item.href !== "/events/new").map((item) => (
            <Item key={item.href} {...item} active={isActive(pathname, item.href)} />
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="px-2 pb-4">
        <SidebarMenu>
          <Item {...profile} active={isActive(pathname, profile.href)} />
          <SidebarMenuItem>
            <SidebarMenuButton className={itemClass} render={<Link href="/login" />}>
              <LogOutIcon />
              <span>Cerrar sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppSidebar(props: Props) {
  return <SidebarView {...props} pathname={usePathname()} />;
}

/** Mismo menú sin sección marcada, mientras se conoce la ruta. */
export function AppSidebarFallback(props: Props) {
  return <SidebarView {...props} pathname="" />;
}
