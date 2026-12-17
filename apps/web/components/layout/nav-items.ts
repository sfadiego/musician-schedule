import { CalendarCheckIcon, CalendarDaysIcon, CirclePlusIcon, CircleUserIcon, HouseIcon, UsersIcon } from "lucide-react";
import type { Role } from "@ensamble/shared";

export type NavItem = { href: string; label: string; icon: typeof HouseIcon };

const profile: NavItem = { href: "/profile", label: "Perfil", icon: CircleUserIcon };

export const navItems: Record<Role, NavItem[]> = {
  admin: [
    { href: "/dashboard", label: "Inicio", icon: HouseIcon },
    { href: "/calendar", label: "Agenda", icon: CalendarDaysIcon },
    { href: "/events/new", label: "Nuevo", icon: CirclePlusIcon },
    { href: "/musicians", label: "Músicos", icon: UsersIcon },
    profile,
  ],
  musician: [{ href: "/my-events", label: "Mis eventos", icon: CalendarCheckIcon }, profile],
};

/** Primera pantalla de cada rol al entrar. */
export const homePath = (role: Role) => navItems[role][0].href;

export const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
