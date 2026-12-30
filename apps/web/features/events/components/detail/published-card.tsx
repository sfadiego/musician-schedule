import { CircleCheckIcon, MessageCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/actions/button";
import { ExternalButtonLink } from "@/components/ui/actions/button-link";

type Props = {
  whatsappUrl: string;
  justPublished: boolean;
  saved: boolean;
  pending: boolean;
  /** Solo en un apartado de cliente de confianza */
  onConfirm?: () => void;
};

/** Lo que se hace con un evento publicado: enviarlo al grupo y, si toca, confirmarlo a mano. */
export function PublishedCard({ whatsappUrl, justPublished, saved, pending, onConfirm }: Props) {
  return (
    <section aria-label="Acciones del evento" className="mb-4 flex flex-col gap-3 rounded-2xl border bg-card p-4 sm:flex-row sm:items-center">
      <p role="status" className="min-w-0 flex-1 text-sm text-muted-foreground">
        {saved ? <span className="font-bold text-success">Cambios guardados. </span> : justPublished && <span className="font-bold text-success">Evento publicado. </span>}
        {saved ? "Puedes reenviar el detalle al grupo." : "Envía el detalle al grupo para que confirmen asistencia."}
      </p>
      {onConfirm && (
        <Button type="button" variant="outline" disabled={pending} onClick={onConfirm}>
          <CircleCheckIcon />
          Confirmar evento
        </Button>
      )}
      <ExternalButtonLink href={whatsappUrl}>
        <MessageCircleIcon />
        Enviar por WhatsApp
      </ExternalButtonLink>
    </section>
  );
}
