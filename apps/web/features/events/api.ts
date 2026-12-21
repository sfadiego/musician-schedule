// Llamadas a /api desde las pantallas. Hoy devuelven datos simulados.
import { agendaStatusOf, type Agenda, type AgendaFilters, type DashboardSummary } from "@ensamble/shared";
import { dayKey, monthOf } from "@/lib/calendar";
import { bandsMock, dashboardMock, eventsMock } from "./mock";

export async function getDashboard(): Promise<DashboardSummary> {
  return dashboardMock;
}

/** Eventos de un mes (en la zona de cada agrupación), filtrados y ordenados por inicio. `now` es la hora de la consulta. */
export async function getAgenda(filters: AgendaFilters, now: Date, activeBandId?: string): Promise<Agenda> {
  const activeBand = bandsMock.find((band) => band.id === activeBandId) ?? bandsMock[0];
  const today = dayKey(now.toISOString(), activeBand.timeZone);
  const month = filters.month ?? monthOf(today);
  const events = eventsMock
    .filter((event) => monthOf(dayKey(event.startsAt, event.band.timeZone)) === month)
    .filter((event) => !filters.bandId || event.band.id === filters.bandId)
    .filter((event) => !filters.status || agendaStatusOf(event, now) === filters.status)
    .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
  return { month, today, bands: bandsMock, activeBandId: activeBand.id, events };
}

/** Simulado: no elimina nada. Con el servidor desactivará el borrador, sin borrar información. */
export async function deleteDraft(id: string): Promise<void> {
  void id;
}
