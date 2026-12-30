import { breakdown, type EventDraft } from "@ensamble/shared";
import { DetailRows } from "@/components/ui/display/detail-rows";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { formatMoney } from "@/lib/format";
import { cn } from "@/lib/utils";

type Props = { data: EventDraft; priceCents: number; managementFeeCents: number };

/** A dónde va el dinero del evento. Solo lo ve el administrador (reglas 2.7). */
export function SplitSummary({ data, priceCents, managementFeeCents }: Props) {
  const { logisticsCents, otherCents, musicians, hours = 0 } = data;
  const { salariesCents, remainingCents } = breakdown({ priceCents, hours, musicians, managementFeeCents, logisticsCents, otherCents });
  const rows = [
    { label: "Total del evento", value: formatMoney(priceCents) },
    { label: "Sueldos de músicos", value: formatMoney(-salariesCents || 0) },
    { label: "Cuota por administrar", value: formatMoney(-managementFeeCents || 0) },
    { label: "Logística", value: formatMoney(-logisticsCents || 0) },
    { label: "Otros gastos", value: formatMoney(-otherCents || 0) },
  ];
  const negative = remainingCents < 0;

  return (
    <SettingsSection id="reparto" title="Desglose" note="Solo interno">
      <DetailRows rows={rows} />
      <p className={cn("mt-auto flex justify-between gap-3 border-t pt-3 font-bold", negative && "text-destructive")}>
        <span>{negative ? "Falta dinero: la caja queda en" : "Va a la caja"}</span>
        <span className="tabular-nums">{formatMoney(remainingCents)}</span>
      </p>
    </SettingsSection>
  );
}
