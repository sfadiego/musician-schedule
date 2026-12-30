"use client";

import { useId } from "react";
import { newMusicianSchema, type Musician } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { FieldError, FieldGroup } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { DialogClose } from "@/components/ui/overlays/dialog";
import { Modal } from "@/components/ui/overlays/modal";
import { addMusician } from "@/features/musicians/api";
import { InstrumentPicker } from "@/features/musicians/components/instrument-picker";
import { useDialogForm } from "@/hooks/use-dialog-form";
import { centsToText, readPesos } from "@/lib/format";
import { useForm } from "./event-form-context";

type Props = { trigger: React.ReactElement; instrument?: string; onAdded: (musician: Musician) => void };

/** Alta rápida de un músico desde el evento (reglas 2.11). */
export function NewMusicianDialog({ trigger, instrument = "", onAdded }: Props) {
  const formId = useId();
  const { bandId } = useForm();
  const form = useDialogForm(
    { name: "", phone: "", instruments: instrument ? [instrument] : [], hourRateCents: Number.NaN },
    newMusicianSchema,
    async (musician) => onAdded(await addMusician(bandId, musician)),
    "No pudimos agregar al músico. Inténtalo de nuevo.",
  );

  return (
    <Modal
      open={form.open}
      onOpenChange={form.onOpenChange}
      pending={form.pending}
      trigger={trigger}
      title="Músico nuevo"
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
          <InstrumentPicker value={form.value.instruments} onChange={(instruments) => form.update({ instruments })} error={form.errors.instruments} />
          <TextField
            id={`${formId}-rate`}
            label="Sueldo por hora"
            inputMode="numeric"
            value={centsToText(form.value.hourRateCents)}
            onChange={(event) => form.update({ hourRateCents: readPesos(event.target.value) ?? Number.NaN })}
            error={form.errors.hourRateCents}
          />
          {form.failure && <FieldError>{form.failure}</FieldError>}
        </FieldGroup>
      </form>
    </Modal>
  );
}
