import Link from "next/link";
import { PlusIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/actions/button";
import { NotificationBell } from "./notification-bell";

/** Encabezado de Inicio y Agenda del administrador (reglas 2.4 y 2.5). */
export function AdminActions() {
  return (
    <>
      <NotificationBell count={0} />
      <Link href="/events/new" className={buttonVariants()}>
        <PlusIcon />
        Nuevo evento
      </Link>
    </>
  );
}
