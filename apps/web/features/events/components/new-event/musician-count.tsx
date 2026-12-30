"use client";

import { UsersIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";

/** Cuántos puestos van cubiertos, con la misma cuenta que "Puestos de este evento". Sin puestos no muestra nada. */
export function MusicianCount() {
  const { draft, progress } = useForm();
  const { filled, total, missing, extra } = progress;
  if (!total && !extra) return null;

  return (
    <p className={cn("flex shrink-0 flex-wrap items-center gap-x-2.5 text-sm", missing || extra ? "rounded-xl bg-warning-muted px-3.5 py-2 text-warning" : "text-success")}>
      <UsersIcon className="size-4" aria-hidden="true" />
      <span className="font-bold">
        {filled} de {total} músicos
      </span>
      {extra > 0 && <span>Sobran {extra}</span>}
      {/* Sin ninguno marcado no se puede continuar */}
      {missing > 0 && draft.musicians.length > 0 && <span>Puedes continuar así</span>}
    </p>
  );
}
