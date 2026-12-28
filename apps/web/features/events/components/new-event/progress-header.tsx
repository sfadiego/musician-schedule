"use client";

import { ArrowRightIcon } from "lucide-react";
import { publishField, saveStatus, type PublishField, type SaveStatus } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ProgressBar } from "@/components/ui/display/progress-bar";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";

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

/** Qué falta para publicar y los dos botones; siempre a la vista. */
export function ProgressHeader() {
  const { missing, status, save } = useForm();
  const total = publishField.options.length;
  const ready = total - missing.length;
  const saving = status === saveStatus.enum.saving;

  return (
    <div className="sticky top-0 z-10 mb-4 flex flex-col gap-2 rounded-2xl border bg-card p-3 md:flex-row md:items-center md:gap-4">
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">
          Para publicar: {ready} de {total}
        </p>
        <ProgressBar label="Avance para publicar" value={ready} max={total} />
        <p className="text-sm text-muted-foreground">{missing.length ? `Falta: ${missing.map((field) => labels[field]).join(", ")}` : "Todo listo"}</p>
        <p role="status" className={cn("text-sm", status === saveStatus.enum.saved ? "text-success" : "text-destructive", saving && "text-muted-foreground")}>
          {messages[status]}
        </p>
      </div>
      <div className="flex gap-2">
        <Button type="button" variant="outline" className="flex-1" disabled={saving} onClick={() => void save(false)}>
          Guardar borrador
        </Button>
        <Button type="button" className="flex-1" disabled={saving || missing.length > 0} onClick={() => void save(true)}>
          Continuar
          <ArrowRightIcon />
        </Button>
      </div>
    </div>
  );
}
