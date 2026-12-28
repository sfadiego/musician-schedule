"use client";

import { breakdown } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { EditableField } from "@/components/ui/forms/editable-field";
import { centsToText, formatMoney, readPesos } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useForm } from "./event-form-context";

/** A dónde va el precio. Solo lo ve el administrador (reglas 2.6). */
export function BreakdownSection() {
  const { draft, update, settings, priceCents } = useForm();
  const { managementFeeCents } = settings;
  const { salariesCents, remainingCents } = breakdown({
    priceCents: priceCents ?? 0,
    hours: draft.hours ?? 0,
    musicians: draft.musicians,
    managementFeeCents,
    logisticsCents: draft.logisticsCents,
    otherCents: draft.otherCents,
  });
  const rows = [
    { label: "Precio final", cents: priceCents ?? 0 },
    { label: `Sueldos (${draft.musicians.length})`, cents: -salariesCents || 0 },
    { label: "Cuota por administrar", cents: -managementFeeCents || 0 },
  ];
  const negative = remainingCents < 0;

  return (
    <SettingsSection id="desglose" title="Desglose" note="Solo interno">
      <dl className="flex flex-col gap-1 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="tabular-nums">{formatMoney(row.cents)}</dd>
          </div>
        ))}
      </dl>
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-6">
          <EditableField id="event-logistics" label="Logística" inputMode="numeric" value={centsToText(draft.logisticsCents)} onWrite={(text) => update({ logisticsCents: readPesos(text) ?? 0 })} />
        </div>
        <div className="col-span-6">
          <EditableField id="event-other" label="Otros gastos" inputMode="numeric" value={centsToText(draft.otherCents)} onWrite={(text) => update({ otherCents: readPesos(text) ?? 0 })} />
        </div>
      </div>
      <p role="status" className={cn("flex justify-between gap-3 border-t pt-3 font-bold", negative && "text-destructive")}>
        <span>{negative ? "Falta dinero: la caja queda en" : "Va a la caja"}</span>
        <span className="tabular-nums">{formatMoney(remainingCents)}</span>
      </p>
    </SettingsSection>
  );
}
