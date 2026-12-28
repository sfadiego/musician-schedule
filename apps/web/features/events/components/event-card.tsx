import { connection } from "next/server";
import { MapPinIcon, UsersIcon } from "lucide-react";
import { currentStatusOf, eventStatus, type EventSummary } from "@ensamble/shared";
import { crossesMidnight } from "@/lib/calendar";
import { formatDateParts, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { eventTone, toneClasses } from "../event-tone";
import { eventDay } from "../event-day";
import { EventLink } from "./event-link";
import { EventTags } from "./event-tags";

type Props = {
  event: EventSummary;
  /** Agrupación activa. Si se indica, la tarjeta dice de qué agrupación es el evento y atenúa las de otra */
  activeBandId?: string;
};

/** Tarjeta de un evento en una lista (prototipo). Sin botones: toda ella abre el evento. */
export async function EventCard({ event, activeBandId }: Props) {
  // Cada evento se muestra en la zona de su agrupación
  const { timeZone } = event.band;
  // Mediodía UTC: así el día escrito no cambia con ninguna zona
  const date = formatDateParts(`${eventDay(event)}T12:00:00Z`, "UTC");
  // El año solo se escribe si no es el actual. "Hoy" se lee en cada visita, no al prerenderizar
  await connection();
  const now = new Date();
  const currentYear = formatDateParts(now, timeZone).year;
  const tone = toneClasses[eventTone(event, activeBandId, now)];
  const endsNextDay = crossesMidnight(event.startsAt, event.endsAt, timeZone);
  const cancelled = event.status === eventStatus.enum.cancelled;

  return (
    <EventLink event={event} activeBandId={activeBandId} className={cn("flex gap-3.5 rounded-2xl border-2 bg-card p-3 hover:bg-muted", tone.card)}>
      <span className={cn("flex w-16 shrink-0 flex-col items-center justify-center rounded-xl p-2 text-xs font-bold uppercase", tone.date)}>
        <span>{date.weekday}</span>
        <span className="text-2xl leading-tight">{date.day}</span>
        <span>{date.month}</span>
        {date.year !== currentYear && <span>{date.year}</span>}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 wrap-anywhere">
        <span className="flex items-start justify-between gap-3">
          <span className={cn("font-bold", cancelled && "text-muted-foreground line-through")}>{event.type}</span>
          {!event.untimed && (
            <span className="shrink-0 text-right text-sm text-muted-foreground tabular-nums">
              {formatTime(event.startsAt, timeZone)}
              {endsNextDay && <span className="block text-xs">hasta {formatTime(event.endsAt, timeZone)}</span>}
            </span>
          )}
        </span>
        <span className="flex items-start gap-1.5 text-sm text-muted-foreground">
          <MapPinIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span className="min-w-0">{event.place}</span>
        </span>
        {activeBandId && (
          <span className="flex items-start gap-1.5 text-sm text-muted-foreground">
            <UsersIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0">{event.band.name}</span>
          </span>
        )}
        <EventTags status={currentStatusOf(event, now)} depositStatus={event.depositStatus} isDraft={event.isDraft} hasClash={event.hasClash} />
      </span>
    </EventLink>
  );
}
