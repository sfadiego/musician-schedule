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

/** Menú lateral (computadora). Perfil y salir van abajo. */
function SidebarView({ role, pathname }: { role: Role; pathname: string }) {
  const items = navItems[role];
  const profile = items[items.length - 1];
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <Brand />
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarMenu>
          {items.slice(0, -1).map((item) => (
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

export function AppSidebar({ role }: { role: Role }) {
  return <SidebarView role={role} pathname={usePathname()} />;
}

/** Mismo menú sin sección marcada, mientras se conoce la ruta. */
export function AppSidebarFallback({ role }: { role: Role }) {
  return <SidebarView role={role} pathname="" />;
}
