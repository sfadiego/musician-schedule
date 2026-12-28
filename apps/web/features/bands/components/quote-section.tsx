"use client";

import { useState } from "react";
import { CONDITIONS_MAX, quoteSettingsSchema, type QuoteSettings } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FieldGroup } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { TextareaField } from "@/components/ui/forms/textarea-field";
import { useAutosave } from "@/hooks/use-autosave";
import type { SaveSection } from "../save-section";

export function QuoteSection({ initial, onSave }: { initial: QuoteSettings; onSave: SaveSection }) {
  const [draft, setDraft] = useState({ days: String(initial.validityDays), conditions: initial.conditions });
  const { status, errors, change, retry } = useAutosave<QuoteSettings>(quoteSettingsSchema, (valid) => onSave("quote", valid));

  function update(patch: Partial<typeof draft>) {
    const next = { ...draft, ...patch };
    setDraft(next);
    change({ validityDays: /^\d+$/.test(next.days.trim()) ? Number(next.days) : Number.NaN, conditions: next.conditions });
  }

  return (
    <SettingsSection id="cotizacion" title="Cotización" status={status} onRetry={retry}>
      <FieldGroup className="grow">
        <TextField id="validity-days" label="Vigencia (días)" inputMode="numeric" value={draft.days} onChange={(e) => update({ days: e.target.value })} error={errors.validityDays} />
        <TextareaField
          id="conditions"
          label="Condiciones"
          rows={4}
          grow
          value={draft.conditions}
          onChange={(e) => update({ conditions: e.target.value })}
          error={errors.conditions}
          hint={`${draft.conditions.length} de ${CONDITIONS_MAX} caracteres`}
        />
      </FieldGroup>
    </SettingsSection>
  );
}
