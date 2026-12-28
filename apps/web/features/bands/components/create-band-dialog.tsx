"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { newBandSchema, OWN_BAND_NAME_ERROR, type NewBand } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { FieldError, FieldGroup } from "@/components/ui/forms/field";
import { DialogClose } from "@/components/ui/overlays/dialog";
import { Modal } from "@/components/ui/overlays/modal";
import { createBand, isOwnBandName, updateBand } from "../api";
import { useDialogForm } from "../hooks/use-dialog-form";
import { switchBand } from "../server/switch-band";
import { BandNameField } from "./band-name-field";
import { FormatPicker } from "./format-picker";
import { LogoField } from "./logo-field";
import { StateSelect } from "./state-select";

const empty: NewBand = { name: "", state: undefined, formats: [], logo: null };
/** Crea otra agrupación y la deja abierta (reglas 2.3 y 2.9). */
export function CreateBandDialog() {
  const formId = useId();
  // Si se creó pero no se pudo abrir, al reintentar se reutiliza en vez de crear otra
  const [createdId, setCreatedId] = useState<string>();
  // La regla va en el campo, para que se avise aunque falten otros datos
  const schema = newBandSchema.extend({ name: newBandSchema.shape.name.refine((name) => !isOwnBandName(name, createdId), OWN_BAND_NAME_ERROR) });
  const form = useDialogForm(
    empty,
    schema,
    async (band) => {
      let id = createdId;
      if (id) await updateBand(id, band);
      else {
        ({ id } = await createBand(band));
        setCreatedId(id);
      }
      await switchBand(id, band.name);
    },
    "No pudimos crear la agrupación. Inténtalo de nuevo.",
  );

  return (
    <Modal
      open={form.open}
      onOpenChange={form.onOpenChange}
      pending={form.pending}
      trigger={
        <Button type="button" variant="outline">
          <Plus />
          Crear otra agrupación
        </Button>
      }
      title="Crear otra agrupación"
      footer={
        <>
          <DialogClose render={<Button type="button" variant="outline" />} disabled={form.pending}>
            Cancelar
          </DialogClose>
          <Button type="submit" form={formId} disabled={form.pending}>
            {form.pending ? "Creando…" : "Crear"}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={(event) => void form.onSubmit(event)}>
        <FieldGroup>
          <LogoField bandName={form.value.name} value={form.value.logo} onChange={(logo) => form.update({ logo })} />
          <BandNameField value={form.value.name} onChange={(name) => form.update({ name })} state={form.value.state} error={isOwnBandName(form.value.name, createdId) ? OWN_BAND_NAME_ERROR : form.errors.name} />
          <StateSelect value={form.value.state} onChange={(state) => form.update({ state })} />
          <FormatPicker value={form.value.formats} onChange={(formats) => form.update({ formats })} error={form.errors.formats} />
          {form.failure && <FieldError>{form.failure}</FieldError>}
        </FieldGroup>
      </form>
    </Modal>
  );
}
