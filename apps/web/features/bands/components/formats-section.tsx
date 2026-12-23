"use client";

import { useId, useState } from "react";
import { bandFormat, bandFormatsSchema, type BandFormat } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { Checkbox } from "@/components/ui/forms/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";
import { useAutosave } from "@/hooks/use-autosave";
import { formatLabels } from "../format-labels";
import type { SaveSection } from "../save-section";

export function FormatsSection({ initial, onSave }: { initial: BandFormat[]; onSave: SaveSection }) {
  const id = useId();
  const [formats, setFormats] = useState(initial);
  const { status, errors, change, retry } = useAutosave<BandFormat[]>(bandFormatsSchema, (valid) => onSave("formats", valid));

  function toggle(format: BandFormat, checked: boolean) {
    // En el orden del catálogo, no en el que se marcan
    const next = bandFormat.options.filter((option) => (option === format ? checked : formats.includes(option)));
    setFormats(next);
    change(next, true);
  }

  return (
    <SettingsSection id="formatos" title="Formatos" status={status} onRetry={retry}>
      <div role="group" aria-label="Formatos" className="grid grid-cols-2 gap-x-4">
        {bandFormat.options.map((format) => (
          <Field key={format} orientation="horizontal">
            <Checkbox id={`${id}-${format}`} checked={formats.includes(format)} onCheckedChange={(checked) => toggle(format, checked)} aria-invalid={!!errors.root} />
            <FieldLabel htmlFor={`${id}-${format}`} className="min-h-11 flex-1 items-center">
              {formatLabels[format]}
            </FieldLabel>
          </Field>
        ))}
      </div>
      <FieldError>{errors.root}</FieldError>
    </SettingsSection>
  );
}
