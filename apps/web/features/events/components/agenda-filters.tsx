"use client";

import { agendaStatus, type AgendaQuery, type BandRef } from "@ensamble/shared";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { useAgendaFilters } from "../hooks/use-agenda-filters";
import { statusLabels } from "../status-labels";

type Props = { query: AgendaQuery; bands: BandRef[] };

/** Filtros por estado y, con dos agrupaciones o más, por agrupación. */
export function AgendaFilters({ query, bands }: Props) {
  const { setStatus, setBand } = useAgendaFilters(query);
  return (
    <div className="flex flex-wrap gap-2">
      <NativeSelect aria-label="Estado" value={query.status ?? ""} onChange={(event) => setStatus(agendaStatus.safeParse(event.target.value).data)}>
        <NativeSelectOption value="">Todos los estados</NativeSelectOption>
        {agendaStatus.options.map((status) => (
          <NativeSelectOption key={status} value={status}>
            {statusLabels[status]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {bands.length > 1 && (
        <NativeSelect aria-label="Agrupación" value={query.bandId ?? ""} onChange={(event) => setBand(event.target.value || undefined)}>
          <NativeSelectOption value="">Todas las agrupaciones</NativeSelectOption>
          {bands.map((band) => (
            <NativeSelectOption key={band.id} value={band.id}>
              {band.name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      )}
    </div>
  );
}
