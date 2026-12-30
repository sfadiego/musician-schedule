"use client";

import { contractedPriceCents, isDepositValid, pricingMode } from "@ensamble/shared";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { CheckboxField } from "@/components/ui/forms/checkbox-field";
import { EditableField } from "@/components/ui/forms/editable-field";
import { centsToText, formatMoney, readPesos } from "@/lib/format";
import { useForm } from "./event-form-context";

const toHours = (text: string) => (Number(text) > 0 && Number(text) % 0.5 === 0 ? Number(text) : undefined);

function depositProblem(priceCents: number | undefined, depositCents: number | undefined, trusted: boolean) {
  if (!priceCents || depositCents === undefined || isDepositValid(priceCents, depositCents, trusted)) return;
  if (depositCents > priceCents) return "El anticipo no puede ser mayor al precio";
  return "Sin cliente de confianza, el anticipo debe ser mayor a 0";
}

export function ChargeSection() {
  const { draft, update, settings, priceCents, depositCents, published } = useForm();
  const { pricing } = settings;
  const calculated = contractedPriceCents(pricing, draft.hours);
  const byHour = pricing.mode === pricingMode.enum.hour;
  const basis = byHour ? `${draft.hours ?? 0} h × ${formatMoney(pricing.hourPriceCents ?? 0)}` : `Paquete de ${pricing.eventHours} h`;
  // Un evento puede abrirse con la agrupación a medio configurar: no hay con qué calcular
  const configured = byHour ? pricing.hourPriceCents !== undefined : pricing.eventPriceCents !== undefined && pricing.eventHours !== undefined;
  const calculatedNote = draft.priceCents === undefined ? basis : `Calculado: ${calculated === undefined ? "—" : formatMoney(calculated)} (${basis})`;
  const priceNote = configured ? calculatedNote : "Sin precio configurado en Perfil";
  const depositError = depositProblem(priceCents, depositCents, draft.trusted);

  return (
    <SettingsSection id="cobro" title="Cobro">
      <div className="grid grid-cols-12 items-start gap-3">
        <div className="col-span-12">
          <EditableField id="event-hours" label="Horas contratadas" type="number" inputMode="decimal" min={0.5} step={0.5} value={String(draft.hours ?? "")} onWrite={(text) => update({ hours: toHours(text) })} error={draft.hours === undefined ? "Escribe las horas, enteras o medias" : undefined} />
        </div>
        <div className="col-span-6">
          <EditableField id="event-price" label="Precio final" inputMode="numeric" value={centsToText(priceCents)} onWrite={(text) => update({ priceCents: readPesos(text) })} />
        </div>
        <div className="col-span-6">
          <EditableField id="event-deposit" label="Anticipo" inputMode="numeric" value={centsToText(depositCents)} onWrite={(text) => update({ depositCents: readPesos(text) })} error={depositError} />
        </div>
        <p className="col-span-6 text-sm text-muted-foreground">{priceNote}</p>
        <p className="col-span-6 text-sm text-muted-foreground">{draft.depositCents === undefined ? (draft.trusted ? "Opcional con confianza" : "20 % del precio") : "Escrito a mano"}</p>
      </div>
      {/* En un publicado el anticipo se marca en el detalle */}
      {!published && <CheckboxField label="Ya pagó el anticipo" checked={draft.depositPaid && !!depositCents} disabled={!depositCents} onChange={(depositPaid) => update({ depositPaid })} />}
    </SettingsSection>
  );
}
