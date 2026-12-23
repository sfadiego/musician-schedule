"use client";

import { useState } from "react";
import { bandIdentitySchema, type BandIdentity } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FieldGroup } from "@/components/ui/forms/field";
import { useAutosave } from "@/hooks/use-autosave";
import type { SaveSection } from "../save-section";
import { BandNameField } from "./band-name-field";
import { StateSelect } from "./state-select";

export function IdentitySection({ bandId, initial, onSave }: { bandId: string; initial: BandIdentity; onSave: SaveSection }) {
  const [identity, setIdentity] = useState(initial);
  const { status, errors, change, retry } = useAutosave<BandIdentity>(bandIdentitySchema, (valid) => onSave("identity", valid));

  function update(patch: Partial<BandIdentity>, immediate = false) {
    const next = { ...identity, ...patch };
    setIdentity(next);
    change(next, immediate);
  }

  return (
    <SettingsSection id="agrupacion" title="Agrupación" status={status} onRetry={retry}>
      <FieldGroup>
        <BandNameField value={identity.name} onChange={(name) => update({ name })} state={identity.state} ownBandId={bandId} error={errors.name} />
        <StateSelect value={identity.state} onChange={(state) => update({ state }, true)} />
      </FieldGroup>
    </SettingsSection>
  );
}
