"use client";

import { useId } from "react";
import { Pencil } from "lucide-react";
import { newBandSchema, OWN_BAND_NAME_ERROR, type BandFormat, type BandIdentity } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { FieldError, FieldGroup } from "@/components/ui/forms/field";
import { DialogClose } from "@/components/ui/overlays/dialog";
import { Modal } from "@/components/ui/overlays/modal";
import { isOwnBandName } from "../api";
import { useDialogForm } from "../hooks/use-dialog-form";
import type { SaveSection } from "../save-section";
import { BandNameField } from "./band-name-field";
import { FormatPicker } from "./format-picker";
import { LogoField } from "./logo-field";
import { StateSelect } from "./state-select";

type Props = { bandId: string; identity: BandIdentity; formats: BandFormat[]; logo: string | null; onSave: SaveSection };

/** Logotipo, nombre, estado y formatos de la agrupación abierta (reglas 2.9). */
export function EditBandDialog({ bandId, identity, formats, logo, onSave }: Props) {
  const formId = useId();
  const schema = newBandSchema.extend({ name: newBandSchema.shape.name.refine((name) => !isOwnBandName(name, bandId), OWN_BAND_NAME_ERROR) });
  const form = useDialogForm(
    { ...identity, formats, logo },
    schema,
    async ({ name, state, formats, logo }) => {
      await onSave("identity", { name, state });
      await onSave("formats", formats);
      await onSave("logo", logo);
    },
    "No pudimos guardar. Inténtalo de nuevo.",
  );

  return (
    <Modal
      open={form.open}
      onOpenChange={form.onOpenChange}
      pending={form.pending}
      trigger={
        <Button type="button" variant="outline">
          <Pencil />
          Editar
          <span className="sr-only"> {identity.name}</span>
        </Button>
      }
      title="Editar agrupación"
      footer={
        <>
          <DialogClose render={<Button type="button" variant="outline" />} disabled={form.pending}>
            Cancelar
          </DialogClose>
          <Button type="submit" form={formId} disabled={form.pending}>
            {form.pending ? "Guardando…" : "Guardar"}
          </Button>
        </>
      }
    >
      <form id={formId} noValidate onSubmit={(event) => void form.onSubmit(event)}>
        <FieldGroup>
          <LogoField bandName={form.value.name} value={form.value.logo} onChange={(logo) => form.update({ logo })} />
          <BandNameField value={form.value.name} onChange={(name) => form.update({ name })} state={form.value.state} ownBandId={bandId} error={isOwnBandName(form.value.name, bandId) ? OWN_BAND_NAME_ERROR : form.errors.name} />
          <StateSelect value={form.value.state} onChange={(state) => form.update({ state })} />
          <FormatPicker value={form.value.formats} onChange={(formats) => form.update({ formats })} error={form.errors.formats} />
          {form.failure && <FieldError>{form.failure}</FieldError>}
        </FieldGroup>
      </form>
    </Modal>
  );
}
