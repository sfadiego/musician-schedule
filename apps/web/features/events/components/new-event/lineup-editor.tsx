"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/actions/button";
import { GroupHeading } from "@/components/ui/display/group-heading";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { useForm } from "./event-form-context";

/** Puestos de este evento. No cambian la configuración ni el precio (reglas 2.6). */
export function LineupEditor() {
  const { draft, update, instruments } = useForm();
  const set = (instrument: string, count: number) => update({ positions: { ...draft.positions, [instrument]: count } });
  const missing = instruments.filter((instrument) => !(instrument in draft.positions));

  return (
    <div>
      <GroupHeading>Puestos de este evento</GroupHeading>
      <ul className="grid grid-cols-12 gap-2">
        {Object.entries(draft.positions).map(([instrument, count]) => (
          <li key={instrument} className="col-span-12 flex items-center justify-between gap-2 rounded-lg bg-muted py-1 pr-1 pl-3 sm:col-span-6 lg:col-span-4 2xl:col-span-3">
            <span className="min-w-0 text-sm font-semibold wrap-anywhere">{instrument}</span>
            <span className="flex items-center">
              <Button type="button" variant="ghost" size="icon" aria-label={`Un puesto menos de ${instrument}`} disabled={count === 0} onClick={() => set(instrument, count - 1)}>
                <MinusIcon />
              </Button>
              <span className="w-6 text-center tabular-nums" aria-live="polite">
                {count}
              </span>
              <Button type="button" variant="ghost" size="icon" aria-label={`Un puesto más de ${instrument}`} onClick={() => set(instrument, count + 1)}>
                <PlusIcon />
              </Button>
            </span>
          </li>
        ))}
        <li className="col-span-12 sm:col-span-6 lg:col-span-4 2xl:col-span-3">
          <NativeSelect aria-label="Agregar puesto" className="w-full" value="" onChange={(event) => set(event.target.value, 1)}>
            <NativeSelectOption value="">+ Agregar puesto…</NativeSelectOption>
            {missing.map((instrument) => (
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
