import Link from "next/link";
import type { EventSummary } from "@ensamble/shared";
import { cn } from "@/lib/utils";
import { MonthCalendar } from "@/components/ui/display/month-calendar";
import { formatLongDay } from "@/lib/format";
import { eventTone, toneClasses } from "../event-tone";
import { eventsByDay } from "../events-by-day";
import { DayChip } from "./day-chip";

// Con más eventos que estos no caben en la casilla: se muestran dos y "+N más"
const MAX_CHIPS = 3;

type Props = {
  month: string;
  today: string;
  label: string;
  events: EventSummary[];
  activeBandId?: string;
  /** A dónde lleva tocar un día con eventos */
  dayHref: (day: string) => string;
};

/** Calendario del mes con eventos. En celular, un punto por evento; en computadora, un chip por evento. */
export function EventMonthCalendar({ month, today, label, events, activeBandId, dayHref }: Props) {
  const byDay = eventsByDay(events);
  return (
    <MonthCalendar
      month={month}
      today={today}
      label={label}
      renderDay={({ date }) => {
        const dayEvents = byDay.get(date) ?? [];
        if (dayEvents.length === 0) {
          // Un día de hoy o posterior vacío abre el alta con esa fecha
          return date >= today ? (
            <Link href={`/events/new?date=${date}`} className="absolute inset-0 hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none">
              <span className="sr-only">Nuevo evento el {formatLongDay(date)}</span>
            </Link>
          ) : null;
        }
        const shown = dayEvents.length > MAX_CHIPS ? dayEvents.slice(0, MAX_CHIPS - 1) : dayEvents;
        return (
          <>
            <Link href={dayHref(date)} className="absolute inset-0 hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none md:hidden">
              <span className="sr-only">
                {dayEvents.length} {dayEvents.length === 1 ? "evento" : "eventos"} el {formatLongDay(date)}
              </span>
            </Link>
            <span className="mt-1 flex justify-center gap-0.5 md:hidden" aria-hidden="true">
              {dayEvents.slice(0, 3).map((event) => (
                <i key={event.id} className={cn("size-1.5 rounded-full", toneClasses[eventTone(event, activeBandId)].dot)} />
              ))}
            </span>
            <ul className="mt-1 hidden flex-col gap-0.5 md:flex">
              {shown.map((event) => (
                <li key={event.id}>
                  <DayChip event={event} activeBandId={activeBandId} />
                </li>
              ))}
              {shown.length < dayEvents.length && (
                <li>
                  <Link href={dayHref(date)} className="block rounded px-1 text-xs text-muted-foreground hover:underline">
                    +{dayEvents.length - shown.length} más
                  </Link>
                </li>
              )}
            </ul>
          </>
        );
      }}
    />
  );
}
