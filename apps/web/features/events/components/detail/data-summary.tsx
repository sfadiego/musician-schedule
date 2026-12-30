import type { EventDraft } from "@ensamble/shared";
import { DetailRows } from "@/components/ui/display/detail-rows";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { formatLabels } from "@/features/bands/format-labels";
import { formatShortDate } from "@/lib/format";

const pending = "Sin definir";

export function DataSummary({ data, action }: { data: EventDraft; action?: React.ReactNode }) {
  const rows = [
    { label: "Cliente", value: data.client || pending },
    { label: "Tipo de evento", value: data.type || "Evento" },
    { label: "Fecha", value: formatShortDate(data.date) },
    { label: "Lugar", value: data.place || pending },
    { label: "Llegada / inicio", value: `${data.arrival || "—"} / ${data.start || "—"}` },
    ...(data.format ? [{ label: "Formato", value: formatLabels[data.format] }] : []),
    { label: "Ropa", value: <span className="whitespace-pre-line">{data.clothes || pending}</span> },
    ...(data.needsInvoice ? [{ label: "Factura", value: "Requiere" }] : []),
  ];
  return (
    <SettingsSection id="datos" title="Datos" action={action}>
      <DetailRows rows={rows} />
    </SettingsSection>
  );
}
