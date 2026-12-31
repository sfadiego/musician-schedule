import { balanceCents, depositStatus, type Cancellation, type DepositStatus } from "@ensamble/shared";
import { DetailRows } from "@/components/ui/display/detail-rows";
import { BadgeMenu } from "@/components/ui/overlays/badge-menu";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { formatMoney } from "@/lib/format";

const depositLabels: Record<DepositStatus, string> = {
  [depositStatus.enum.pending]: "Anticipo pendiente",
  [depositStatus.enum.paid]: "Anticipo pagado",
  [depositStatus.enum.not_required]: "Anticipo no necesario",
};

const depositVariants = {
  [depositStatus.enum.pending]: "warning",
  [depositStatus.enum.paid]: "success",
  [depositStatus.enum.not_required]: "neutral",
} as const satisfies Record<DepositStatus, string>;

const shortLabels: Record<DepositStatus, string> = {
  [depositStatus.enum.pending]: "Pendiente",
  [depositStatus.enum.paid]: "Pagado",
  [depositStatus.enum.not_required]: "No necesario",
};

type Props = {
  hours?: number;
  priceCents?: number;
  depositCents?: number;
  deposit: DepositStatus;
  trusted: boolean;
  /** Sin saldo: ya no se le va a cobrar */
  cancelled: boolean;
  /** Qué pasó al cancelarlo; `keptCents` es lo que quedó del anticipo recibido */
  cancellation?: Cancellation & { keptCents: number };
  pending: boolean;
  /** Sin él, el estado del anticipo no se cambia (borrador o evento cerrado) */
  onDeposit?: (next: DepositStatus) => void;
  action?: React.ReactNode;
};

export function ChargeSummary({ hours, priceCents, depositCents = 0, deposit, trusted, cancelled, cancellation, pending, onDeposit, action }: Props) {
  const price = priceCents ?? 0;
  const contracted = { label: hours ? `Contratado (${hours} h)` : "Contratado", value: priceCents === undefined ? "Sin definir" : formatMoney(price) };
  // Si se puede cambiar, el estado va en su etiqueta y no en el nombre del renglón
  const rows = onDeposit ? [contracted] : [contracted, { label: depositLabels[deposit], value: formatMoney(depositCents) }];
  return (
    <SettingsSection id="cobro" title="Cobro al cliente" action={action}>
      <DetailRows rows={rows} />
      {onDeposit && (
        <div className="flex items-center justify-between gap-3 text-sm">
          <p className="text-muted-foreground">
            <span className="font-semibold">Anticipo</span> · <span className="text-foreground tabular-nums">{formatMoney(depositCents)}</span>
          </p>
          <BadgeMenu
            label="Estado del anticipo"
            disabled={pending}
            value={deposit}
            onChange={onDeposit}
            options={depositStatus.options.map((value) => ({ value, label: shortLabels[value], variant: depositVariants[value], disabled: value === depositStatus.enum.not_required && !trusted }))}
          />
        </div>
      )}
      {cancellation && cancellation.refundCents + cancellation.keptCents > 0 && (
        <DetailRows
          rows={[
            { label: "Devuelto", value: formatMoney(cancellation.refundCents) },
            { label: "Queda para la agrupación", value: formatMoney(cancellation.keptCents) },
          ]}
          className="border-t pt-3"
        />
      )}
      {cancellation?.note && (
        <p className="text-sm wrap-anywhere whitespace-pre-line">
          <span className="font-semibold text-muted-foreground">Observación:</span> {cancellation.note}
        </p>
      )}
      {/* El total va al fondo, a la par del de "Reparto" */}
      {!cancelled && <DetailRows rows={[{ label: "Saldo por cobrar", value: formatMoney(balanceCents(price, depositCents, deposit)) }]} className="mt-auto border-t pt-3 text-base font-bold [&_dt]:font-bold" />}
    </SettingsSection>
  );
}
