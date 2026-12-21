import Link from "next/link";
import type { EventSummary } from "@ensamble/shared";
import { cn } from "@/lib/utils";
import { switchBandAndOpenEvent } from "@/features/bands/server/switch-band";
import { DraftDialog } from "./draft-dialog";

type Props = {
  event: Pick<EventSummary, "id" | "type" | "isDraft" | "band">;
  /** Agrupación activa; si el evento es de otra, abrirlo la cambia */
  activeBandId?: string;
  className?: string;
  children: React.ReactNode;
};

/** Lo que pasa al tocar un evento: un borrador se abre en una ventana, uno de otra agrupación cambia la activa y el resto abre su detalle. */
export function EventLink({ event, activeBandId, className, children }: Props) {
  if (event.isDraft) {
    return (
      <DraftDialog draft={{ id: event.id, type: event.type }} className={className}>
        {children}
      </DraftDialog>
    );
  }
  if (activeBandId && event.band.id !== activeBandId) {
    return (
      <form action={switchBandAndOpenEvent.bind(null, event.band.id, event.id)}>
        <button type="submit" className={cn("w-full text-left", className)}>
          {children}
        </button>
      </form>
    );
  }
  return (
    <Link href={`/events/${event.id}`} className={className}>
      {children}
    </Link>
  );
}
