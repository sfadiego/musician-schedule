"use client";

import { SettingsSection } from "@/components/ui/display/settings-section";
import { TextareaField } from "@/components/ui/forms/textarea-field";
import { useForm } from "./event-form-context";

export function ClothesSection() {
  const { draft, update } = useForm();
  return (
    <SettingsSection id="ropa" title="Ropa">
      <TextareaField id="event-clothes" label="Qué se ponen" rows={3} grow placeholder="Pantalón, camisa, zapatos, saco…" value={draft.clothes} onChange={(event) => update({ clothes: event.target.value })} />
    </SettingsSection>
  );
}
