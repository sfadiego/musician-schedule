import { z } from "zod";
import { depositStatus, eventStatus } from "./statuses";

/** Un evento dentro de una lista. La fecha lleva zona; el choque lo marca el servidor. */
export const eventSummary = z.object({
  id: z.string(),
  type: z.string(),
  startsAt: z.iso.datetime({ offset: true }),
  place: z.string(),
  status: eventStatus,
  depositStatus,
  isDraft: z.boolean(),
  hasClash: z.boolean(),
});
export type EventSummary = z.infer<typeof eventSummary>;

/** Resumen de Inicio del administrador (reglas 2.4). El dinero va en centavos. */
export const dashboardSummary = z.object({
  /** Zona horaria de la agrupación */
  timeZone: z.string(),
  upcomingCount: z.number().int(),
  receivableCents: z.number().int(),
  cashCents: z.number().int(),
  pendingDepositCount: z.number().int(),
  /** Ya filtrados y ordenados por inicio; máximo tres */
  nextEvents: z.array(eventSummary).max(3),
});
export type DashboardSummary = z.infer<typeof dashboardSummary>;
