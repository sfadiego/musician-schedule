"use client";

import { useState } from "react";
import { deleteDraftStep } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { WrapButton } from "@/components/ui/actions/wrap-button";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { FieldError } from "@/components/ui/forms/field";
import { Modal } from "@/components/ui/overlays/modal";
import { useDeleteDraft } from "../hooks/use-delete-draft";

type Props = { draft: { id: string; type: string }; className?: string; children: React.ReactNode };

/** Al tocar un borrador: continuar editándolo o eliminarlo (reglas 2.5). */
export function DraftDialog({ draft, className, children }: Props) {
  const [open, setOpen] = useState(false);
  const { step, failure, pending, ask, back, reset, confirm } = useDeleteDraft(draft.id, () => setOpen(false));
  return (
    <Modal
      trigger={<WrapButton className={className}>{children}</WrapButton>}
      title={step === deleteDraftStep.enum.confirm ? "¿Eliminar este borrador?" : `Borrador: ${draft.type}`}
      description={
        <>
          {step === deleteDraftStep.enum.choose && "Todavía no está publicado. Puedes seguir editándolo o eliminarlo."}
          {step === deleteDraftStep.enum.confirm && "El borrador desaparecerá de la agenda y no se puede recuperar."}
        </>
      }
      pending={pending}
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) reset();
      }}
      footer={
        <>
          {step === deleteDraftStep.enum.choose && (
            <>
              <Button type="button" variant="destructive" onClick={ask}>
                Eliminar
              </Button>
              <ButtonLink href={`/events/${encodeURIComponent(draft.id)}`} variant="outline">
                Ver detalle
              </ButtonLink>
              <ButtonLink href={`/events/new?draft=${encodeURIComponent(draft.id)}`}>Continuar</ButtonLink>
            </>
          )}
          {step === deleteDraftStep.enum.confirm && (
            <>
              <Button type="button" variant="outline" onClick={back} disabled={pending}>
                Cancelar
              </Button>
              <Button type="button" variant="destructive" onClick={() => void confirm()} disabled={pending}>
                {pending ? "Eliminando…" : "Sí, eliminar"}
              </Button>
            </>
          )}
        </>
      }
    >
      {failure && <FieldError>{failure}</FieldError>}
    </Modal>
  );
}
