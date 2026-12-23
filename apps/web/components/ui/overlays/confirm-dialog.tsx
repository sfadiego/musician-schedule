"use client";

import { useState } from "react";
import { Button } from "@/components/ui/actions/button";
import { FieldError } from "@/components/ui/forms/field";
import { Modal, type ModalProps } from "./modal";

type Props = Pick<ModalProps, "title" | "description" | "trigger"> & {
  confirmLabel: string;
  /** Texto del botón mientras se completa la acción. */
  pendingLabel?: string;
  /** La acción borra algo. */
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
};

/** Pregunta antes de hacer algo. Se cierra al completarlo; si falla, sigue abierta y lo dice. */
export function ConfirmDialog({ confirmLabel, pendingLabel = confirmLabel, destructive = false, onConfirm, ...modal }: Props) {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  function onOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setFailure(null);
  }

  async function confirm() {
    setPending(true);
    setFailure(null);
    try {
      await onConfirm();
      onOpenChange(false);
    } catch {
      setFailure("No pudimos completar la acción. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return (
    <Modal
      {...modal}
      open={open}
      onOpenChange={onOpenChange}
      pending={pending}
      footer={
        <>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)} disabled={pending}>
            Cancelar
          </Button>
          <Button type="button" variant={destructive ? "destructive" : "default"} onClick={() => void confirm()} disabled={pending}>
            {pending ? pendingLabel : confirmLabel}
          </Button>
        </>
      }
    >
      {failure && <FieldError>{failure}</FieldError>}
    </Modal>
  );
}
