"use client";

import { useId } from "react";
import { newMusicianSchema, type Musician } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/forms/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { TextField } from "@/components/ui/forms/text-field";
import { DialogClose } from "@/components/ui/overlays/dialog";
import { Modal } from "@/components/ui/overlays/modal";
import { addMusician } from "@/features/musicians/api";
import { useDialogForm } from "@/hooks/use-dialog-form";
import { centsToText, readPesos } from "@/lib/format";
import { useForm } from "./event-form-context";

type Props = { trigger: React.ReactElement; instrument?: string; onAdded: (musician: Musician) => void };

/** Alta rápida de un músico desde el evento (reglas 2.11). */
export function NewMusicianDialog({ trigger, instrument = "", onAdded }: Props) {
  const formId = useId();
  const { bandId, instruments } = useForm();
  const form = useDialogForm(
    { name: "", phone: "", instrument, hourRateCents: Number.NaN },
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
          <Field data-invalid={!!form.errors.instrument}>
            <FieldLabel htmlFor={`${formId}-instrument`}>Instrumento</FieldLabel>
            <NativeSelect id={`${formId}-instrument`} className="w-full" aria-invalid={!!form.errors.instrument} value={form.value.instrument} onChange={(event) => form.update({ instrument: event.target.value })}>
              <NativeSelectOption value="">Elige…</NativeSelectOption>
              {instruments.map((name) => (
                <NativeSelectOption key={name} value={name}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
            <FieldError>{form.errors.instrument}</FieldError>
          </Field>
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
