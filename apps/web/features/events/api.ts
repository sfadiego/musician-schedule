// Llamadas a /api desde las pantallas. Hoy devuelven datos simulados.
import type { DashboardSummary } from "@ensamble/shared";
import { dashboardMock } from "./mock";

export async function getDashboard(): Promise<DashboardSummary> {
  return dashboardMock;
}
