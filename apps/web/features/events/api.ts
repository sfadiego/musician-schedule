// Llamadas a /api desde las pantallas. Hoy devuelven datos simulados.
import { agendaStatusOf, isUpcomingEvent, type Agenda, type AgendaFilters, type BandRef, type DashboardSummary, type EventPage } from "@ensamble/shared";
import { dayKey, monthOf } from "@/lib/calendar";
import { eventDay } from "./event-day";
import { bandsMock, dashboardTotalsMock, eventsMock, nextEventsMock } from "./mock";
import { pageOf } from "./page-of";
import { pageSizes } from "./page-sizes";

/** Agrupaciones del administrador. */
export async function getBands(): Promise<BandRef[]> {
  return bandsMock;
}

/** Primer bloque de próximos eventos (con cuántos faltan) e indicadores. */
export async function getDashboard(now: Date): Promise<DashboardSummary> {
  const upcoming = upcomingEvents(now);
  const first = pageOf(upcoming, 0, pageSizes.home);
  return { ...dashboardTotalsMock, upcomingCount: upcoming.length, nextEvents: first.events, moreNext: first.remaining };
}

/** Siguiente bloque de próximos eventos, desde `offset`. */
export async function getNextEvents(offset: number, limit: number, now: Date): Promise<EventPage> {
  return pageOf(upcomingEvents(now), offset, limit);
}

function upcomingEvents(now: Date) {
  return nextEventsMock.filter((event) => isUpcomingEvent(event, now));
}

/** Eventos de un mes (en la zona de cada agrupación), filtrados y ordenados por inicio. Los usan la Agenda y sus páginas. */
function monthEvents(filters: AgendaFilters, now: Date, activeBandId?: string) {
  const activeBand = bandsMock.find((band) => band.id === activeBandId) ?? bandsMock[0];
  const today = dayKey(now, activeBand.timeZone);
  const month = filters.month ?? monthOf(today);
  const events = eventsMock
    .filter((event) => monthOf(eventDay(event)) === month)
    .filter((event) => !filters.bandId || event.band.id === filters.bandId)
    .filter((event) => !filters.status || agendaStatusOf(event, now) === filters.status)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  return { activeBand, today, month, events };
}

/** Eventos de un mes completos (los necesita el calendario). `now` es la hora de la consulta. */
export async function getAgenda(filters: AgendaFilters, now: Date, activeBandId?: string): Promise<Agenda> {
  const { activeBand, today, month, events } = monthEvents(filters, now, activeBandId);
  return { month, today, bands: bandsMock, activeBandId: activeBand.id, events };
}

/** Un bloque de la lista del mes, desde `offset`. Con el servidor real será por cursor, no por posición. */
export async function getEventsPage(filters: AgendaFilters, offset: number, limit: number, now: Date, activeBandId?: string): Promise<EventPage> {
  return pageOf(monthEvents(filters, now, activeBandId).events, offset, limit);
}

/** Simulado: no elimina nada. Con el servidor desactivará el borrador, sin borrar información. */
export async function deleteDraft(id: string): Promise<void> {
  void id;
}
