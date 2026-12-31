import { useState } from "react";
import { BanIcon } from "lucide-react";
import { CANCEL_NOTE_MAX, type CancellationInput } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { FieldError } from "@/components/ui/forms/field";
import { SegmentedRadio } from "@/components/ui/forms/segmented-radio";
import { TextField } from "@/components/ui/forms/text-field";
import { TextareaField } from "@/components/ui/forms/textarea-field";
import { Modal } from "@/components/ui/overlays/modal";
import { formatMoney } from "@/lib/format";
import { useCancelForm } from "../../hooks/use-cancel-form";

const refundOptions: { value: "keep" | "refund"; label: string }[] = [
  { value: "keep", label: "No devolver" },
  { value: "refund", label: "Devolver" },
];

type Props = {
  /** Qué evento es */
  eventName: string;
  /** Anticipo recibido; 0 si no lo hay */
  paidCents: number;
  onCancel: (input: CancellationInput) => Promise<void>;
};

/** Confirma la cancelación y, con anticipo recibido, pregunta qué pasa con él (reglas 1.4). */
export function CancelDialog({ eventName, paidCents, onCancel }: Props) {
  const [open, setOpen] = useState(false);
  const { form, errors, pending, failure, update, reset, submit } = useCancelForm(paidCents, onCancel);
  const change = (next: boolean) => {
    setOpen(next);
    if (next) reset();
  };

  return (
    <Modal
      trigger={
        <Button type="button" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
          <BanIcon />
          Cancelar evento
        </Button>
      }
      title="¿Cancelar el evento?"
      description={`${eventName}. Queda en el historial como cancelado.`}
      open={open}
      onOpenChange={change}
      pending={pending}
      footer={
        <>
          <Button type="button" variant="outline" disabled={pending} onClick={() => change(false)}>
            Volver
          </Button>
          <Button type="button" variant="destructive" disabled={pending} onClick={() => void submit()}>
            {pending ? "Cancelando…" : "Cancelar evento"}
          </Button>
        </>
      }
    >
      {paidCents > 0 && (
        <>
          <p className="text-sm">
            Anticipo recibido: <span className="font-semibold tabular-nums">{formatMoney(paidCents)}</span>
          </p>
          <SegmentedRadio label="Qué hacer con el anticipo" options={refundOptions} value={form.refund ? "refund" : "keep"} onChange={(value) => update({ refund: value === "refund" })} />
          {form.refund && <TextField id="refund-amount" label="Monto a devolver (pesos)" inputMode="numeric" value={form.amount} onChange={(e) => update({ amount: e.target.value })} error={errors.refundCents} />}
        </>
      )}
      <TextareaField id="cancel-note" label="Observación (opcional)" maxLength={CANCEL_NOTE_MAX} value={form.note} onChange={(e) => update({ note: e.target.value })} error={errors.note} />
      {failure && <FieldError>{failure}</FieldError>}
    </Modal>
  );
}
