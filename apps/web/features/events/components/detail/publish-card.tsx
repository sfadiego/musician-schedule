import { SendIcon } from "lucide-react";
import type { PublishField } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ConfirmDialog } from "@/components/ui/overlays/confirm-dialog";
import { publishLabels } from "../../publish-labels";

type Props = { missing: PublishField[]; dateIsPast: boolean; onPublish: () => Promise<void> };

/** Un borrador dice qué le falta; completo, se publica con una confirmación. */
export function PublishCard({ missing, dateIsPast, onPublish }: Props) {
  const ready = missing.length === 0;
  // "Falta: Fecha" confunde cuando la fecha está puesta pero ya pasó
  const others = missing.filter((field) => !(dateIsPast && field === "date")).map((field) => publishLabels[field]);
  const problems = [dateIsPast && "La fecha ya pasó: cámbiala.", others.length > 0 && `Falta: ${others.join(", ")}.`].filter(Boolean).join(" ");
  const publishButton = (
    <Button type="button" disabled={!ready} className="w-full sm:w-auto">
      <SendIcon />
      Publicar
    </Button>
  );

  return (
    <section aria-label="Publicar" className="mb-4 flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <p className="font-bold">{ready ? "Revisa el detalle" : "Borrador incompleto"}</p>
        <p className="text-sm text-muted-foreground">{ready ? "Aún no está publicado ni se ha avisado a nadie." : problems}</p>
      </div>
      {ready ? (
        <ConfirmDialog trigger={publishButton} title="¿Publicar el evento?" description="Deja de ser borrador y queda apartado o confirmado, según el anticipo." confirmLabel="Publicar" pendingLabel="Publicando…" onConfirm={onPublish} />
      ) : (
        publishButton
      )}
    </section>
  );
}
