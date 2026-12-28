import { RefreshCw } from "lucide-react";
import { useId } from "react";
import { saveStatus, type SaveStatus } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { cn } from "@/lib/utils";

const messages: Record<SaveStatus, string> = {
  [saveStatus.enum.idle]: "",
  [saveStatus.enum.saving]: "Guardando…",
  [saveStatus.enum.saved]: "Guardado",
  [saveStatus.enum.invalid]: "Revisa los datos marcados",
  [saveStatus.enum.failed]: "No pudimos guardar. Lo que escribiste sigue aquí.",
};

type Props = { id: string; title: string; note?: string; status?: SaveStatus; onRetry?: () => void; children: React.ReactNode };

/** Sección de ajustes. Si se guarda sola, recibe `status` y `onRetry`. `id` sirve de ancla para los accesos rápidos. */
export function SettingsSection({ id, title, note, status = saveStatus.enum.idle, onRetry, children }: Props) {
  const titleId = useId();
  const failed = status === saveStatus.enum.failed;

  return (
    <section id={id} aria-labelledby={titleId} className="flex scroll-mt-4 flex-col gap-4 rounded-2xl border bg-card p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h2 id={titleId} className="text-lg font-bold">
          {title}
        </h2>
        {note && <p className="ml-auto text-sm text-muted-foreground">{note}</p>}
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
