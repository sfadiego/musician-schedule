"use client";

import { useId } from "react";
import { newClientSchema } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ChipButton } from "@/components/ui/actions/chip-button";
import { FieldError, FieldGroup } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { DialogClose } from "@/components/ui/overlays/dialog";
import { Modal } from "@/components/ui/overlays/modal";
import { useDialogForm } from "@/hooks/use-dialog-form";
import { addClient } from "../../clients-api";
import { useForm } from "./event-form-context";

/** Alta de un cliente que no está en la lista (reglas 2.11). */
export function NewClientDialog() {
  const formId = useId();
  const { bandId, draft, addedClient } = useForm();
  const name = draft.client.trim();
  const form = useDialogForm({ name, phone: "" }, newClientSchema, async (client) => addedClient(await addClient(bandId, client)), "No pudimos agregar al cliente. Inténtalo de nuevo.");

  return (
    <Modal
      open={form.open}
      onOpenChange={form.onOpenChange}
      pending={form.pending}
      trigger={<ChipButton>+ Agregar «{name}»</ChipButton>}
      title="Cliente nuevo"
      footer={
        <>
          <DialogClose render={<Button type="button" variant="outline" />} disabled={form.pending}>
            Cancelar
          </DialogClose>
          <Button type="submit" form={formId} disabled={form.pending}>
            {form.pending ? "Agregando…" : "Agregar"}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={(event) => void form.onSubmit(event)}>
        <FieldGroup>
          <TextField id={`${formId}-name`} label="Nombre" value={form.value.name} onChange={(event) => form.update({ name: event.target.value })} error={form.errors.name} />
          <TextField id={`${formId}-phone`} label="Teléfono" type="tel" inputMode="numeric" value={form.value.phone} onChange={(event) => form.update({ phone: event.target.value })} error={form.errors.phone} />
          {form.failure && <FieldError>{form.failure}</FieldError>}
        </FieldGroup>
      </form>
    </Modal>
  );
}
