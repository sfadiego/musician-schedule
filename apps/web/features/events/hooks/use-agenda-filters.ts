"use client";

import { useRouter } from "next/navigation";
import type { AgendaQuery, AgendaStatus } from "@ensamble/shared";
import { agendaHref } from "../agenda-url";

/** Cambia un filtro reescribiendo la URL. Conserva mes y vista, y cierra el día abierto. */
export function useAgendaFilters(query: AgendaQuery) {
  const router = useRouter();
  const change = (changes: Partial<AgendaQuery>) => router.replace(agendaHref(query, { ...changes, day: undefined }));
  return {
    setStatus: (status?: AgendaStatus) => change({ status }),
    setBand: (bandId?: string) => change({ bandId }),
  };
}
