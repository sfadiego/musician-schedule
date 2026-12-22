"use client";

import { agendaStatus, type AgendaQuery, type BandRef } from "@ensamble/shared";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { useAgendaFilters } from "../hooks/use-agenda-filters";
import { statusLabels } from "../status-labels";

/** Selectores discretos: sin borde marcado y con fondo tenue al pasar el cursor (44 px en celular, 36 px en computadora). */
const quiet = "[&_select]:border-transparent [&_select]:hover:bg-muted md:[&_select]:h-9";

type Props = { query: AgendaQuery; bands: BandRef[] };

/** Filtros por estado y, con dos agrupaciones o más, por agrupación. */
export function AgendaFilters({ query, bands }: Props) {
  const { setStatus, setBand } = useAgendaFilters(query);
  return (
    <div className="flex flex-wrap gap-1">
      <NativeSelect className={quiet} aria-label="Estado" value={query.status ?? ""} onChange={(event) => setStatus(agendaStatus.safeParse(event.target.value).data)}>
        <NativeSelectOption value="">Todos los eventos</NativeSelectOption>
        {agendaStatus.options.map((status) => (
          <NativeSelectOption key={status} value={status}>
            {statusLabels[status]}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      {bands.length > 1 && (
        <NativeSelect className={quiet} aria-label="Agrupación" value={query.bandId ?? ""} onChange={(event) => setBand(event.target.value || undefined)}>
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
