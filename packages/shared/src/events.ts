import { z } from "zod";
import { depositStatus, eventStatus, type EventStatus } from "./statuses";

/** Agrupación de un evento, con su zona horaria (la zona es de cada agrupación) */
export const bandRef = z.object({ id: z.string(), name: z.string(), timeZone: z.string() });
export type BandRef = z.infer<typeof bandRef>;

/** Un evento dentro de una lista. Inicio y fin llevan zona (el fin puede ser otro día); el choque lo marca el servidor. */
export const eventSummary = z.object({
  id: z.string(),
  type: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
  endsAt: z.iso.datetime({ offset: true }),
  band: bandRef,
  place: z.string(),
  status: eventStatus,
  depositStatus,
  isDraft: z.boolean(),
  hasClash: z.boolean(),
  /** AAAA-MM-DD, solo si el evento no es del día en que empieza (llegada antes de medianoche e inicio después) */
  day: z.string().optional(),
  /** Borrador sin hora de inicio */
  untimed: z.boolean().optional(),
});
export type EventSummary = z.infer<typeof eventSummary>;

/** Resumen de Inicio del administrador (reglas 2.4). El dinero va en centavos. */
export const dashboardSummary = z.object({
  upcomingCount: z.number().int(),
  receivableCents: z.number().int(),
  cashCents: z.number().int(),
  pendingDepositCount: z.number().int(),
  /** Primer bloque de próximos eventos, ya filtrados y ordenados por inicio */
  nextEvents: z.array(eventSummary),
  /** Cuántos próximos faltan por cargar después del primer bloque */
  moreNext: z.number().int().min(0),
});
export type DashboardSummary = z.infer<typeof dashboardSummary>;

/** Una página de una lista de eventos y cuántos quedan después de ella. */
export const eventPage = z.object({
  events: z.array(eventSummary),
  remaining: z.number().int().min(0),
});
export type EventPage = z.infer<typeof eventPage>;

/** Desde qué posición pide su página "Cargar más" */
export const pageOffset = z.number().int().min(0);

/** Estado que ve la Agenda: los guardados más "borrador" y "por finalizar", que se calculan (reglas 1.2). */
export const agendaStatus = z.enum(["draft", "quoted", "held", "confirmed", "to_close", "completed", "cancelled"]);
export type AgendaStatus = z.infer<typeof agendaStatus>;

export function agendaStatusOf(event: Pick<EventSummary, "status" | "isDraft" | "endsAt">, now: Date): AgendaStatus {
  if (event.isDraft) return agendaStatus.enum.draft;
  return currentStatusOf(event, now);
}

/** El estado guardado o, si es un confirmado que ya terminó, "por finalizar" */
export function currentStatusOf(event: Pick<EventSummary, "status" | "endsAt">, now: Date): EventStatus | "to_close" {
  if (event.status === eventStatus.enum.confirmed && Date.parse(event.endsAt) <= now.getTime()) return agendaStatus.enum.to_close;
  return event.status;
}

/** Cuenta como próximo si no ha terminado y no está cancelado (reglas 2.4) */
export function isUpcomingEvent(event: Pick<EventSummary, "status" | "endsAt">, now: Date): boolean {
  return event.status !== eventStatus.enum.cancelled && Date.parse(event.endsAt) > now.getTime();
}

const monthKey = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const dayKey = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/);

/** Filtros de la Agenda. Un valor inválido en la URL se ignora y queda el predeterminado. */
export const agendaFilters = z.object({
  month: monthKey.optional().catch(undefined),
  status: agendaStatus.optional().catch(undefined),
  bandId: z.string().optional().catch(undefined),
});
export type AgendaFilters = z.infer<typeof agendaFilters>;

/** Vista de la Agenda */
export const agendaView = z.enum(["calendar", "list"]);
export type AgendaView = z.infer<typeof agendaView>;

/** Todo lo que lleva la URL de la Agenda */
export const agendaQuery = agendaFilters.extend({
  view: agendaView.optional().catch(undefined),
  day: dayKey.optional().catch(undefined),
});
export type AgendaQuery = z.infer<typeof agendaQuery>;

/** Respuesta de la Agenda (reglas 2.5). Los eventos son del mes y ya vienen filtrados y ordenados por inicio. */
export const agenda = z.object({
  /** Mes mostrado, AAAA-MM */
  month: z.string(),
  /** Hoy en la zona de la agrupación activa, AAAA-MM-DD */
  today: z.string(),
  bands: z.array(bandRef),
  activeBandId: z.string(),
  events: z.array(eventSummary),
});
export type Agenda = z.infer<typeof agenda>;
