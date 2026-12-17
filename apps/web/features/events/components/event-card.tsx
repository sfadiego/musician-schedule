import Link from "next/link";
import { connection } from "next/server";
import { MapPinIcon } from "lucide-react";
import { depositStatus, type EventSummary } from "@ensamble/shared";
import { formatDateParts, formatTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { EventTags } from "./event-tags";

const tones = {
  clash: { card: "border-destructive/40", date: "bg-destructive/10 text-destructive" },
  pending: { card: "border-warning/40", date: "bg-warning-muted text-warning" },
  normal: { card: "border-border", date: "bg-primary/10 text-primary" },
};

/** Tarjeta de un evento en una lista (prototipo). Sin botones: toda ella abre el detalle. */
export async function EventCard({ event, timeZone }: { event: EventSummary; timeZone: string }) {
  const date = formatDateParts(event.startsAt, timeZone);
  // El año solo se escribe si no es el actual. "Hoy" se lee en cada visita, no al prerenderizar
  await connection();
  const currentYear = formatDateParts(new Date().toISOString(), timeZone).year;
  // El rojo gana al ámbar
  const tone = tones[event.hasClash ? "clash" : event.depositStatus === depositStatus.enum.pending ? "pending" : "normal"];

  return (
    <Link href={`/events/${event.id}`} className={cn("flex gap-3.5 rounded-2xl border-2 bg-card p-3 hover:bg-muted", tone.card)}>
      <span className={cn("flex w-16 shrink-0 flex-col items-center justify-center rounded-xl p-2 text-xs font-bold uppercase", tone.date)}>
        <span>{date.weekday}</span>
        <span className="text-2xl leading-tight">{date.day}</span>
        <span>{date.month}</span>
        {date.year !== currentYear && <span>{date.year}</span>}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 wrap-anywhere">
        <span className="flex items-start justify-between gap-3">
          <span className="font-bold">{event.type}</span>
          <span className="shrink-0 text-sm text-muted-foreground tabular-nums">{formatTime(event.startsAt, timeZone)}</span>
        </span>
        <span className="flex items-start gap-1.5 text-sm text-muted-foreground">
          <MapPinIcon className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
          <span className="min-w-0">{event.place}</span>
        </span>
        <EventTags status={event.status} depositStatus={event.depositStatus} isDraft={event.isDraft} hasClash={event.hasClash} />
      </span>
    </Link>
  );
}
