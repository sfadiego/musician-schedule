"use client";

import { deleteDraftStep } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { WrapButton } from "@/components/ui/actions/wrap-button";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { FieldError } from "@/components/ui/forms/field";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/overlays/dialog";
import { useDeleteDraft } from "../hooks/use-delete-draft";

type Props = { draft: { id: string; type: string }; className?: string; children: React.ReactNode };

/** Al tocar un borrador: continuar editándolo o eliminarlo (reglas 2.5). */
export function DraftDialog({ draft, className, children }: Props) {
  const { step, failure, pending, ask, back, reset, confirm } = useDeleteDraft(draft.id);
  return (
    <Dialog onOpenChange={(open) => !open && reset()}>
      <DialogTrigger render={<WrapButton className={className} />}>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{step === deleteDraftStep.enum.confirm ? "¿Eliminar este borrador?" : `Borrador: ${draft.type}`}</DialogTitle>
          <DialogDescription>
            {step === deleteDraftStep.enum.choose && "Todavía no está publicado. Puedes seguir editándolo o eliminarlo."}
            {step === deleteDraftStep.enum.confirm && "El borrador desaparecerá de la agenda."}
            {step === deleteDraftStep.enum.simulated && "Esto es una simulación: el borrador no se eliminó. Se podrá eliminar cuando exista el servidor."}
          </DialogDescription>
        </DialogHeader>
        <FieldError>{failure}</FieldError>
        <DialogFooter>
          {step === deleteDraftStep.enum.choose && (
            <>
              <Button type="button" variant="destructive" onClick={ask}>
                Eliminar
              </Button>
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
          {step === deleteDraftStep.enum.simulated && <DialogClose render={<Button type="button" />}>Entendido</DialogClose>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
