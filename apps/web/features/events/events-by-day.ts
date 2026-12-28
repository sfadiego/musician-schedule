import type { EventSummary } from "@ensamble/shared";
import { eventDay } from "./event-day";

/** Agrupa por día del evento, en la zona de la agrupación de cada evento. Conserva el orden recibido. */
export function eventsByDay(events: EventSummary[]) {
  const days = new Map<string, EventSummary[]>();
  for (const event of events) {
    const day = eventDay(event);
    days.set(day, [...(days.get(day) ?? []), event]);
  }
  return days;
}
