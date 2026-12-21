import type { AgendaStatus } from "@ensamble/shared";

/** Nombre de cada estado en la interfaz. */
export const statusLabels: Record<AgendaStatus, string> = {
  draft: "Borrador",
  quoted: "Cotizado",
  held: "Apartado",
  confirmed: "Confirmado",
  to_close: "Por finalizar",
  completed: "Realizado",
  cancelled: "Cancelado",
};
