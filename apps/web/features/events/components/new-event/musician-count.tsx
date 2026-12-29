"use client";

import { UsersIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";

/** Cuántos músicos van marcados de los que lleva el formato. Un formato sin alineación no muestra nada. */
export function MusicianCount() {
  const { shortfall } = useForm();
  const { required, marked, missing } = shortfall;
  if (!required) return null;

  return (
    <p className={cn("flex shrink-0 flex-wrap items-center gap-x-2.5 text-sm", missing ? "rounded-xl bg-warning-muted px-3.5 py-2 text-warning" : "text-success")}>
      <UsersIcon className="size-4" aria-hidden="true" />
      <span className="font-bold">
        {marked} de {required} músicos
      </span>
      {/* Sin ninguno marcado no se puede continuar */}
      {missing > 0 && marked > 0 && <span>Puedes continuar así</span>}
    </p>
  );
}
