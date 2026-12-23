"use client";

import { useState } from "react";
import { managementFeeSchema, pesosToCents } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { TextField } from "@/components/ui/forms/text-field";
import { useAutosave } from "@/hooks/use-autosave";
import { centsToText } from "@/lib/format";
import type { SaveSection } from "../save-section";

export function FeeSection({ initial, onSave }: { initial: number | null; onSave: SaveSection }) {
  const [fee, setFee] = useState(() => centsToText(initial));
  const { status, errors, change, retry } = useAutosave<number>(managementFeeSchema, (valid) => onSave("managementFeeCents", valid));

  return (
    <SettingsSection id="administracion" title="Administración" status={status} onRetry={retry}>
      <TextField
        id="management-fee"
        label="Tu cuota por administrar, por evento (pesos)"
        inputMode="numeric"
        value={fee}
        onChange={(event) => {
          setFee(event.target.value);
          change(pesosToCents(event.target.value) ?? Number.NaN);
        }}
        error={errors.root}
      />
    </SettingsSection>
  );
}
