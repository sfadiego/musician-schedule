"use client";

import { useCallback, useId } from "react";
import type { StateName } from "@ensamble/shared";
import { TextField } from "@/components/ui/forms/text-field";
import { useAsyncResult } from "@/hooks/use-async-result";
import { isBandNameTaken } from "../api";

type Props = { value: string; onChange: (value: string) => void; state?: StateName; error?: string; ownBandId?: string };

/** Si el nombre ya existe en el mismo estado solo se avisa; bloquear lo decide quien pasa `error` (regla 2.2). */
export function BandNameField({ value, onChange, state, error, ownBandId }: Props) {
  const id = useId();
  const check = useCallback(() => isBandNameTaken(value, state, ownBandId), [value, state, ownBandId]);
  // Si la consulta falla no se avisa: el nombre nunca bloquea
  const { data, isCurrent } = useAsyncResult(check);
  // Con un error a la vista, el aviso de "puedes continuar" sobra
  const taken = !error && isCurrent && data === true;

  return (
    <div className="flex flex-col gap-2">
      <TextField id={id} name="bandName" label="Nombre de tu agrupación" value={value} onChange={(event) => onChange(event.target.value)} autoComplete="off" error={error} />
      {taken && (
        <p role="status" className="rounded-lg bg-warning-muted p-3 text-sm text-warning">
          Ya existe una agrupación con ese nombre en {state}. Puedes continuar.
        </p>
      )}
    </div>
  );
}
