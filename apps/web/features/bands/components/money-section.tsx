"use client";

import { useState } from "react";
import { bandPricingSchema, combineSaveStatus, managementFeeSchema, pesosToCents, pricingFromDraft, saveStatus, pricingMode, suggestedExtraHourCents, type BandPricing, type PricingDraft } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { FieldGroup, FieldSeparator } from "@/components/ui/forms/field";
import { SegmentedRadio } from "@/components/ui/forms/segmented-radio";
import { TextField } from "@/components/ui/forms/text-field";
import { useAutosave } from "@/hooks/use-autosave";
import { centsToText, formatMoney } from "@/lib/format";
import type { SaveSection } from "../save-section";

const modes = [
  { value: pricingMode.enum.hour, label: "Por hora" },
  { value: pricingMode.enum.event, label: "Por evento" },
];

const toDraft = (pricing: BandPricing): PricingDraft => ({
  mode: pricing.mode,
  hourPrice: centsToText(pricing.hourPriceCents),
  eventPrice: centsToText(pricing.eventPriceCents),
  eventHours: pricing.eventHours?.toString() ?? "",
  extraHour: centsToText(pricing.extraHourCents),
});

type Props = { initial: BandPricing; initialFee: number | null; onSave: SaveSection };

/** Lo que se cobra al cliente y la cuota por administrar; cada uno se guarda por su cuenta (reglas 2.9). */
export function MoneySection({ initial, initialFee, onSave }: Props) {
  const [draft, setDraft] = useState(() => toDraft(initial));
  const { status, errors, change, retry } = useAutosave<BandPricing>(bandPricingSchema, (valid) => onSave("pricing", valid));
  const [fee, setFee] = useState(() => centsToText(initialFee));
  const feeSave = useAutosave<number>(managementFeeSchema, (valid) => onSave("managementFeeCents", valid));
  const suggested = suggestedExtraHourCents(pricingFromDraft(draft));

  function update(patch: Partial<PricingDraft>, immediate = false) {
    const next = { ...draft, ...patch };
    setDraft(next);
    change(pricingFromDraft(next), immediate);
  }

  function retryFailed() {
    if (status === saveStatus.enum.failed) retry();
    if (feeSave.status === saveStatus.enum.failed) feeSave.retry();
  }

  return (
    <SettingsSection id="cobro" title="Cobro y cuota" status={combineSaveStatus(status, feeSave.status)} onRetry={retryFailed}>
      <SegmentedRadio label="Forma de cobro" options={modes} value={draft.mode} onChange={(mode) => update({ mode }, true)} />
      <FieldGroup>
        {draft.mode === pricingMode.enum.hour ? (
          <TextField id="hour-price" label="Precio por hora (pesos)" inputMode="numeric" value={draft.hourPrice} onChange={(e) => update({ hourPrice: e.target.value })} error={errors.hourPriceCents} />
        ) : (
          <>
            <TextField id="event-price" label="Precio por evento (pesos)" inputMode="numeric" value={draft.eventPrice} onChange={(e) => update({ eventPrice: e.target.value })} error={errors.eventPriceCents} />
            <TextField id="event-hours" label="Horas que incluye" inputMode="decimal" value={draft.eventHours} onChange={(e) => update({ eventHours: e.target.value })} error={errors.eventHours} />
          </>
        )}
        <div className="flex flex-col gap-1">
          <TextField
            id="extra-hour"
            label="Precio de la hora extra (opcional)"
            inputMode="numeric"
            placeholder={suggested ? centsToText(suggested) : undefined}
            value={draft.extraHour}
            onChange={(e) => update({ extraHour: e.target.value })}
            error={errors.extraHourCents}
          />
          {draft.extraHour === "" && !!suggested && <p className="text-sm text-muted-foreground">Si lo dejas vacío se cobra {formatMoney(suggested)}.</p>}
        </div>
        <FieldSeparator />
        <TextField
          id="management-fee"
          label="Tu cuota por administrar, por evento (pesos)"
          inputMode="numeric"
          value={fee}
          onChange={(event) => {
            setFee(event.target.value);
            feeSave.change(pesosToCents(event.target.value) ?? Number.NaN);
          }}
          error={feeSave.errors.root}
        />
      </FieldGroup>
    </SettingsSection>
  );
}
