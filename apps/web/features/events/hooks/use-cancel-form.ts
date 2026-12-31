import { useState } from "react";
import { cancellationInputSchema, errorsByField, pesosToCents, type CancellationInput } from "@ensamble/shared";

/** Lo que se captura al cancelar un evento. `paidCents` es el anticipo recibido. */
export function useCancelForm(paidCents: number, onCancel: (input: CancellationInput) => Promise<void>) {
  const initial = { refund: false, amount: String(paidCents / 100), note: "" };
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  function update(patch: Partial<typeof initial>) {
    setForm((current) => ({ ...current, ...patch }));
    setErrors({});
  }

  function reset() {
    setForm(initial);
    setErrors({});
    setFailure(null);
  }

  async function submit() {
    const input = { refund: form.refund, refundCents: pesosToCents(form.amount), note: form.note };
    const checked = cancellationInputSchema(paidCents).safeParse(input);
    if (!checked.success) return setErrors(errorsByField(checked.error.issues));
    setPending(true);
    setFailure(null);
    try {
      await onCancel(checked.data);
    } catch {
      setFailure("No pudimos cancelar el evento. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return { form, errors, pending, failure, update, reset, submit };
}
