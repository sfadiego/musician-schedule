"use server";

import { agendaFilters, pageOffset, role, type AgendaFilters, type EventPage } from "@ensamble/shared";
import type { LoadMorePage } from "@/hooks/use-load-more";
import { getSession } from "@/server/auth/session";
import { getBands, getEventsPage, getNextEvents } from "../api";
import { EventItem } from "../components/event-item";
import { pageSizes } from "../page-sizes";
import { visibleBandId } from "../event-tone";

/** Solo el administrador ve la Agenda y Próximos eventos; se comprueba aquí, no en el cliente. */
async function adminSession() {
  const session = await getSession();
  if (session.role !== role.enum.admin) throw new Error("No autorizado");
  return session;
}

function toPage(page: EventPage, activeBandId?: string): LoadMorePage {
  return {
    items: page.events.map((event) => ({ id: event.id, node: <EventItem event={event} activeBandId={activeBandId} /> })),
    remaining: page.remaining,
  };
}

/** Siguiente bloque de la lista del mes en la Agenda (reglas 2.5). */
export async function loadMoreAgendaEvents(filters: AgendaFilters, offset: number): Promise<LoadMorePage> {
  const { activeBandId } = await adminSession();
  const page = await getEventsPage(agendaFilters.parse(filters), pageOffset.parse(offset), pageSizes.agenda, new Date(), activeBandId);
  return toPage(page, visibleBandId(await getBands(), activeBandId));
}

/** Siguiente bloque de "Próximos eventos" en Inicio (reglas 2.4). */
export async function loadMoreNextEvents(offset: number): Promise<LoadMorePage> {
  await adminSession();
  return toPage(await getNextEvents(pageOffset.parse(offset), pageSizes.home, new Date()));
}
