import type { AgendaQuery } from "@ensamble/shared";

/** Dirección de la Agenda con los cambios aplicados. Un cambio en `undefined` quita ese dato de la URL. */
export function agendaHref(query: AgendaQuery, changes: Partial<AgendaQuery> = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries({ ...query, ...changes })) {
    if (value) params.set(key, value);
  }
  return params.size > 0 ? `/calendar?${params}` : "/calendar";
}
