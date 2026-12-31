import { MessageCircleIcon } from "lucide-react";
import { ExternalButtonLink } from "@/components/ui/actions/button-link";

// Función propia y fuera del componente: si se creara en cada render, el foco volvería a saltar
const focusOnMount = (element: HTMLElement | null) => element?.focus();

type Props = {
  whatsappUrl: string;
  /** Recién cancelado: la ventana y su botón ya no existen, así que el foco pasa aquí */
  justCancelled: boolean;
};

/** Avisar al grupo que un evento ya no se hace. */
export function CancelledCard({ whatsappUrl, justCancelled }: Props) {
  return (
    <section
      ref={justCancelled ? focusOnMount : undefined}
      tabIndex={-1}
      aria-label="Evento cancelado"
      className="mb-4 flex flex-col gap-3 rounded-2xl border bg-card p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex-row sm:items-center"
    >
      <p className="min-w-0 flex-1 text-sm text-muted-foreground">
        <span className="font-bold text-foreground">Evento cancelado.</span> Avisa al grupo que ya no se hace.
      </p>
      <ExternalButtonLink href={whatsappUrl}>
        <MessageCircleIcon />
        Avisar por WhatsApp
      </ExternalButtonLink>
    </section>
  );
}
