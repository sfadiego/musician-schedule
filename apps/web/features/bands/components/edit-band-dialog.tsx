"use client";

import { useId } from "react";
import { Pencil } from "lucide-react";
import { bandIdentitySchema, OWN_BAND_NAME_ERROR, type BandIdentity } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { FieldError, FieldGroup } from "@/components/ui/forms/field";
import { DialogClose } from "@/components/ui/overlays/dialog";
import { Modal } from "@/components/ui/overlays/modal";
import { isOwnBandName } from "../api";
import { useDialogForm } from "../hooks/use-dialog-form";
import type { SaveSection } from "../save-section";
import { BandNameField } from "./band-name-field";
import { StateSelect } from "./state-select";

type Props = { bandId: string; identity: BandIdentity; onSave: SaveSection };

/** Nombre y estado de la agrupación abierta (reglas 2.9). */
export function EditBandDialog({ bandId, identity, onSave }: Props) {
  const formId = useId();
  const schema = bandIdentitySchema.extend({ name: bandIdentitySchema.shape.name.refine((name) => !isOwnBandName(name, bandId), OWN_BAND_NAME_ERROR) });
  const form = useDialogForm(identity, schema, (valid) => onSave("identity", valid), "No pudimos guardar. Inténtalo de nuevo.");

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
          <BandNameField value={form.value.name} onChange={(name) => form.update({ name })} state={form.value.state} ownBandId={bandId} error={isOwnBandName(form.value.name, bandId) ? OWN_BAND_NAME_ERROR : form.errors.name} />
          <StateSelect value={form.value.state} onChange={(state) => form.update({ state })} />
          {form.failure && <FieldError>{form.failure}</FieldError>}
        </FieldGroup>
      </form>
    </Modal>
  );
}
