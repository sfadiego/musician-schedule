"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOutIcon } from "lucide-react";
import type { Role } from "@ensamble/shared";
import { isActive, navItems } from "./nav-items";

const itemClass = "flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-semibold";

/** Menú inferior (celular). */
function BottomNavView({ role, pathname }: { role: Role; pathname: string }) {
  return (
    <nav
      aria-label="Menú principal"
      className="fixed inset-x-0 bottom-0 z-10 flex border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {navItems[role].map(({ href, label, icon: Icon }) => {
        const active = isActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`${itemClass} ${active ? "text-primary" : "text-muted-foreground"}`}
          >
            <Icon className="size-5" />
            {label}
          </Link>
        );
      })}
      <Link href="/login" className={`${itemClass} text-muted-foreground`}>
        <LogOutIcon className="size-5" />
        Salir
      </Link>
    </nav>
  );
}

export function BottomNav({ role }: { role: Role }) {
  return <BottomNavView role={role} pathname={usePathname()} />;
}

export function BottomNavFallback({ role }: { role: Role }) {
  return <BottomNavView role={role} pathname="" />;
}
