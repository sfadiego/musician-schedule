import type { EventSummary } from "@ensamble/shared";
import { dayKey } from "@/lib/calendar";

/** Agrupa por día de inicio, en la zona de la agrupación de cada evento. Conserva el orden recibido. */
export function eventsByDay(events: EventSummary[]) {
  const days = new Map<string, EventSummary[]>();
  for (const event of events) {
    const day = dayKey(event.startsAt, event.band.timeZone);
    days.set(day, [...(days.get(day) ?? []), event]);
  }
  return days;
}
