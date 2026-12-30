"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/actions/button";
import { Badge } from "@/components/ui/display/badge";
import { GroupHeading } from "@/components/ui/display/group-heading";
import { ProgressBar } from "@/components/ui/display/progress-bar";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { useForm } from "./event-form-context";
import { LineupSummary } from "./lineup-summary";

/** Puestos de este evento y cuánto va de cada uno. No cambian la configuración ni el precio (reglas 2.6). */
export function LineupEditor() {
  const { draft, update, instruments, team, progress, removed } = useForm();
  const set = (instrument: string, count: number) => update({ positions: { ...draft.positions, [instrument]: count } });
  // Incluye los que trae un músico recién agregado, que aún no están en el catálogo cargado
  const known = new Set([...instruments, ...team.musicians.flatMap((musician) => musician.instruments)]);
  const addable = [...known].filter((instrument) => !(instrument in draft.positions));

  return (
    <div className="flex flex-col gap-3">
      <GroupHeading>Puestos de este evento</GroupHeading>
      {progress.rows.length > 0 && (
        <>
          <LineupSummary progress={progress} removed={removed} />
          <ProgressBar label="Puestos cubiertos" value={progress.filled} max={progress.total || 1} />
        </>
      )}
      <ul className="grid grid-cols-12 gap-2">
        {progress.rows.map(({ instrument, taken, total }) => (
          <li key={instrument} className="col-span-12 flex items-center gap-2 rounded-xl border py-1 pr-1 pl-3 sm:col-span-6 xl:col-span-4">
            <span className="min-w-0 flex-1 text-sm font-semibold wrap-anywhere">{instrument}</span>
            <Badge variant={taken === total && total > 0 ? "success" : taken === total ? "neutral" : "warning"} aria-live="polite">
              {taken} de {total}
            </Badge>
            <span className="flex items-center">
              <Button type="button" variant="ghost" size="icon" aria-label={`Un puesto menos de ${instrument}`} disabled={total === 0} onClick={() => set(instrument, total - 1)}>
                <MinusIcon />
              </Button>
              <Button type="button" variant="ghost" size="icon" aria-label={`Un puesto más de ${instrument}`} onClick={() => set(instrument, total + 1)}>
                <PlusIcon />
              </Button>
            </span>
          </li>
        ))}
        <li className="col-span-12 sm:col-span-6 xl:col-span-4">
          <NativeSelect aria-label="Agregar puesto" className="w-full" value="" onChange={(event) => set(event.target.value, 1)}>
            <NativeSelectOption value="">+ Agregar puesto…</NativeSelectOption>
            {addable.map((instrument) => (
              <NativeSelectOption key={instrument} value={instrument}>
                {instrument}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </li>
      </ul>
    </div>
  );
}
