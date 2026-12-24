"use client";

import { useState } from "react";
import { bandFormatsSchema, type BandFormat } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { useAutosave } from "@/hooks/use-autosave";
import type { SaveSection } from "../save-section";
import { FormatCheckboxes } from "./format-checkboxes";

export function FormatsSection({ initial, onSave }: { initial: BandFormat[]; onSave: SaveSection }) {
  const [formats, setFormats] = useState(initial);
  const { status, errors, change, retry } = useAutosave<BandFormat[]>(bandFormatsSchema, (valid) => onSave("formats", valid));

  function update(next: BandFormat[]) {
    setFormats(next);
    change(next, true);
  }

  return (
    <SettingsSection id="formatos" title="Formatos" status={status} onRetry={retry}>
      <FormatCheckboxes value={formats} onChange={update} error={errors.root} />
    </SettingsSection>
  );
}
