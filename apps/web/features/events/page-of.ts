import type { EventPage, EventSummary } from "@ensamble/shared";

/** Una página de una lista: desde `offset`, hasta `limit` elementos, y cuántos quedan después. */
export function pageOf(events: EventSummary[], offset: number, limit: number): EventPage {
  const page = events.slice(offset, offset + limit);
  return { events: page, remaining: events.length - offset - page.length };
}
