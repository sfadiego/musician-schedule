import { depositStatus, eventStatus, type DashboardSummary } from "@ensamble/shared";

export const dashboardMock: DashboardSummary = {
  timeZone: "America/Mexico_City",
  upcomingCount: 3,
  receivableCents: 1_850_000,
  cashCents: 420_000,
  pendingDepositCount: 1,
  nextEvents: [
    { id: "1", type: "Boda", startsAt: "2026-12-19T19:00:00-06:00", place: "Salón Los Arcos", status: eventStatus.enum.confirmed, depositStatus: depositStatus.enum.paid, isDraft: false, hasClash: false },
    { id: "2", type: "Posada", startsAt: "2026-12-21T20:00:00-06:00", place: "Jardín La Huerta", status: eventStatus.enum.held, depositStatus: depositStatus.enum.pending, isDraft: false, hasClash: false },
    { id: "3", type: "XV años", startsAt: "2026-12-26T18:00:00-06:00", place: "Terraza del Parque", status: eventStatus.enum.quoted, depositStatus: depositStatus.enum.not_required, isDraft: true, hasClash: true },
  ],
};
