"use client";

import { useState } from "react";
import { myDataSchemas, role, type MyData, type Role } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FieldGroup } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { StateSelect } from "@/features/bands/components/state-select";
import { InstrumentPicker } from "@/features/musicians/components/instrument-picker";
import { useAutosave } from "@/hooks/use-autosave";
import { saveMyData } from "../api";

export function MyDataForm({ current, initial }: { current: Role; initial: MyData }) {
  const [data, setData] = useState(initial);
  const { status, errors, change, retry } = useAutosave<MyData>(myDataSchemas[current], (valid) => saveMyData(current, valid));
  const isMusician = current === role.enum.musician;

  function update(patch: Partial<MyData>, immediate = false) {
    const next = { ...data, ...patch };
    setData(next);
    change(next, immediate);
  }

  return (
    <SettingsSection id="mis-datos" title="Mis datos" status={status} onRetry={retry}>
      <FieldGroup>
        <TextField id="name" name="name" label="Nombre" autoComplete="name" value={data.name} onChange={(e) => update({ name: e.target.value })} error={errors.name} />
        <TextField id="phone" name="phone" label="Teléfono (10 dígitos)" type="tel" inputMode="numeric" autoComplete="tel" value={data.phone} onChange={(e) => update({ phone: e.target.value })} error={errors.phone} />
        <InstrumentPicker
          label={isMusician ? "Instrumentos" : "Instrumentos que toco (opcional)"}
          value={data.instruments}
          onChange={(instruments) => update({ instruments }, true)}
          error={errors.instruments}
        />
        {isMusician && <StateSelect value={data.state} onChange={(state) => update({ state }, true)} />}
      </FieldGroup>
    </SettingsSection>
  );
}
