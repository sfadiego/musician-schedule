"use client";

import { useCallback, useId, useState } from "react";
import type { BandSummary, StateName } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ExternalButtonLink } from "@/components/ui/actions/button-link";
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/forms/combobox";
import { Field, FieldLabel } from "@/components/ui/forms/field";
import { useAsyncResult } from "@/hooks/use-async-result";
import { searchBands } from "../api";

// Invitación al administrador: sin número de teléfono (regla 2.2)
const inviteAdminUrl = `https://wa.me/?text=${encodeURIComponent(
  "Hola, uso la app Ensamble para ver mis eventos y pagos. ¿Puedes crear tu agrupación y agregarme?",
)}`;

type Props = { state?: StateName; value: BandSummary | null; onChange: (band: BandSummary | null) => void };

export function BandSearch({ state, value, onChange }: Props) {
  const id = useId();
  const [query, setQuery] = useState(value?.name ?? "");
  const [open, setOpen] = useState(false);

  const search = useCallback(() => searchBands(query, state), [query, state]);
  const { data, failed } = useAsyncResult(search);
  const results = (!failed && data) || [];

  const notFound = !failed && query.trim() !== "" && !value && results.length === 0;

  return (
    <div className="flex flex-col gap-2">
      <Field>
        <FieldLabel htmlFor={id}>Tu agrupación (opcional)</FieldLabel>
        <Combobox
          items={results}
          filter={null}
          value={value}
          inputValue={query}
          open={open && results.length > 0}
          onOpenChange={setOpen}
          itemToStringLabel={(band: BandSummary) => band.name}
          isItemEqualToValue={(a: BandSummary, b: BandSummary) => a.id === b.id}
          onInputValueChange={(text) => {
            setQuery(text);
            if (value && text !== value.name) onChange(null);
          }}
          onValueChange={(band) => onChange(band)}
        >
          <ComboboxInput id={id} name="band" placeholder="Escribe para buscar…" autoComplete="off" showTrigger={false} className="h-11 w-full" />
          <ComboboxContent className="min-w-(--anchor-width)">
            <ComboboxList>
              {(band: BandSummary) => (
                <ComboboxItem key={band.id} value={band}>
                  <span>{band.name}</span>
                  {band.state && <span className="text-muted-foreground">{band.state}</span>}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
      </Field>

      {failed && (
        <p role="status" className="text-sm text-muted-foreground">
          No pudimos buscar. Puedes continuar sin elegir agrupación.
        </p>
      )}

      {notFound && (
        <div role="status" className="flex flex-col gap-2 rounded-lg bg-warning-muted p-3 text-sm text-warning">
          <p>No la encontramos. Puedes seguir sin agrupación.</p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button type="button" variant="outline" onClick={() => setQuery("")}>
              Seguir sin agrupación
            </Button>
            <ExternalButtonLink href={inviteAdminUrl} variant="outline">
              Invitar a mi administrador
            </ExternalButtonLink>
          </div>
        </div>
      )}
    </div>
  );
}
