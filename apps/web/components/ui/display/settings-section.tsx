"use client";

import { RefreshCw } from "lucide-react";
import { createContext, useContext, useId } from "react";
import { saveStatus, type SaveStatus } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/display/accordion";
import { cn } from "@/lib/utils";

const messages: Record<SaveStatus, string> = {
  [saveStatus.enum.idle]: "",
  [saveStatus.enum.saving]: "Guardando…",
  [saveStatus.enum.saved]: "Guardado",
  [saveStatus.enum.invalid]: "Revisa los datos marcados",
  [saveStatus.enum.failed]: "No pudimos guardar. Lo que escribiste sigue aquí.",
};

type Props = { id: string; title: string; note?: string; action?: React.ReactNode; status?: SaveStatus; onRetry?: () => void; children: React.ReactNode };

const AccordionContext = createContext(false);

/** Las secciones de adentro se pliegan y solo una queda abierta: así un formulario largo cabe en una ventana. */
export function SectionAccordion({ defaultOpen, children }: { /** `id` de la sección que empieza abierta */ defaultOpen: string; children: React.ReactNode }) {
  return (
    <AccordionContext value>
      <Accordion defaultValue={[defaultOpen]} className="shrink-0 gap-2">
        {children}
      </Accordion>
    </AccordionContext>
  );
}

/** Sección de ajustes. Si se guarda sola, recibe `status` y `onRetry`. `id` sirve de ancla para los accesos rápidos. */
export function SettingsSection({ id, title, note, action, status = saveStatus.enum.idle, onRetry, children }: Props) {
  const titleId = useId();
  const failed = status === saveStatus.enum.failed;
  const accordion = useContext(AccordionContext);

  if (accordion) {
    return (
      <AccordionItem value={id} data-section={id} className="rounded-2xl border bg-card not-last:border-b">
        <AccordionTrigger className="min-h-12 items-center gap-3 rounded-2xl px-4 text-base font-bold hover:no-underline">
          <span className="flex-1">{title}</span>
          {note && <span className="text-sm font-normal text-muted-foreground">{note}</span>}
        </AccordionTrigger>
        {/* Sigue montado al plegarse: así se puede ir al campo con error */}
        <AccordionContent keepMounted className="flex flex-col gap-4 px-4 pt-2 pb-4">
          {children}
        </AccordionContent>
      </AccordionItem>
    );
  }

  return (
    <section id={id} aria-labelledby={titleId} className="flex scroll-mt-4 flex-col gap-4 rounded-2xl border bg-card p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 id={titleId} className="text-lg font-bold">
          {title}
        </h2>
        {note && <p className="ml-auto text-sm text-muted-foreground">{note}</p>}
        {action && <div className={cn("-my-2 self-center", !note && "ml-auto")}>{action}</div>}
        <p
          role="status"
          className={cn("text-sm text-muted-foreground", status === saveStatus.enum.saved && "text-success", (failed || status === saveStatus.enum.invalid) && "text-destructive")}
        >
          {messages[status]}
        </p>
      </div>
      {children}
      {failed && (
        <Button type="button" variant="outline" className="self-start" onClick={onRetry}>
          <RefreshCw />
          Reintentar
        </Button>
      )}
    </section>
  );
}
