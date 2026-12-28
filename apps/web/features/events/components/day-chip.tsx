import { eventStatus, type EventSummary } from "@ensamble/shared";
import { formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { eventTone, toneClasses } from "../event-tone";
import { EventLink } from "./event-link";

/** Evento dentro de la casilla de un día (computadora): hora y tipo, con el color de su estado. */
export function DayChip({ event, activeBandId }: { event: EventSummary; activeBandId?: string }) {
  const tone = toneClasses[eventTone(event, activeBandId)];
  const time = event.untimed ? "" : formatTime(event.startsAt, event.band.timeZone);
  return (
    <EventLink event={event} activeBandId={activeBandId} className={cn("block truncate rounded px-1 text-xs hover:brightness-95", tone.chip, event.status === eventStatus.enum.cancelled && "line-through")}>
      {activeBandId && <span className="sr-only">{event.band.name}, </span>}
      {time} {event.type}
    </EventLink>
  );
}
