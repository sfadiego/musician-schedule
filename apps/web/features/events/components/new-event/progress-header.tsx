"use client";

import { ArrowRightIcon, CheckIcon } from "lucide-react";
import { publishField, saveStatus, type PublishField, type SaveStatus } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { Badge } from "@/components/ui/display/badge";
import { ProgressBar } from "@/components/ui/display/progress-bar";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";
import { MusicianCount } from "./musician-count";

const labels: Record<PublishField, string> = {
  client: "Cliente",
  date: "Fecha",
  place: "Lugar",
  schedule: "Horario",
  hours: "Horas contratadas",
  price: "Precio final",
  deposit: "Anticipo válido",
  musicians: "Al menos un músico",
};

const messages: Record<SaveStatus, string> = {
  [saveStatus.enum.idle]: "",
  [saveStatus.enum.saving]: "Guardando…",
  [saveStatus.enum.saved]: "Borrador guardado",
  [saveStatus.enum.invalid]: "Revisa los datos marcados",
  [saveStatus.enum.failed]: "No pudimos guardar. Lo que escribiste sigue aquí.",
};

function title(pending: number) {
  if (!pending) return "Todo listo para continuar";
  return pending === 1 ? "Falta 1 dato para publicar" : `Faltan ${pending} datos para publicar`;
}

/**
 * Qué falta para publicar y los dos botones. En celular solo quedan fijos el avance y los botones;
 * desde `md`, la tarjeta completa. Sus dos mitades son hermanas del formulario para que la primera pueda fijarse sola.
 */
export function ProgressHeader() {
  const { missing, status, save } = useForm();
  const total = publishField.options.length;
  const ready = total - missing.length;
  const saving = status === saveStatus.enum.saving;

  return (
    <div className="contents md:sticky md:top-0 md:z-10 md:mb-4 md:block md:rounded-2xl md:border md:bg-card">
      <div className="sticky top-0 z-10 flex flex-col gap-4 rounded-t-2xl border bg-card p-4 md:static md:flex-row md:items-center md:gap-8 md:rounded-none md:border-0 md:bg-transparent md:p-6 md:pb-5">
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <p className="font-bold">{title(missing.length)}</p>
            <p className="shrink-0 text-sm text-muted-foreground">
              {ready} de {total}
            </p>
          </div>
          <ProgressBar label="Avance para publicar" value={ready} max={total} />
          <p role="status" className={cn("text-sm empty:hidden", status === saveStatus.enum.saved ? "text-success" : "text-destructive", saving && "text-muted-foreground")}>
            {messages[status]}
          </p>
        </div>
        <div className="flex gap-2.5">
          <Button type="button" variant="outline" className="flex-1" disabled={saving} onClick={() => void save(false)}>
            Guardar borrador
          </Button>
          <Button type="button" className="flex-1" disabled={saving || missing.length > 0} onClick={() => void save(true)}>
            Continuar
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
      <div className="mb-4 flex flex-col gap-3 rounded-b-2xl border border-t-0 bg-card p-4 md:mb-0 md:flex-row md:items-center md:justify-between md:rounded-none md:border-0 md:border-t md:bg-transparent md:px-6">
        {missing.length ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-sm text-muted-foreground">Falta</span>
            <ul className="contents">
              {missing.map((field) => (
                <li key={field}>
                  <Badge variant="outline" className="h-7 border-dashed border-input px-3 text-[13px] text-muted-foreground">
                    {labels[field]}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="flex items-center gap-2 text-sm font-semibold text-success">
            <CheckIcon className="size-4" aria-hidden="true" />
            Datos completos
          </p>
        )}
        <MusicianCount />
      </div>
    </div>
  );
}
