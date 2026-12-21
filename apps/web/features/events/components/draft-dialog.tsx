"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/actions/button";
import { FieldError } from "@/components/ui/forms/field";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/overlays/dialog";
import { cn } from "@/lib/utils";
import { useDeleteDraft } from "../hooks/use-delete-draft";

type Props = { draft: { id: string; type: string }; className?: string; children: React.ReactNode };

/** Al tocar un borrador: continuar editándolo o eliminarlo (reglas 2.5). */
export function DraftDialog({ draft, className, children }: Props) {
  const { step, failure, pending, ask, back, reset, confirm } = useDeleteDraft(draft.id);
  return (
    <Dialog onOpenChange={(open) => !open && reset()}>
      <DialogTrigger render={<button type="button" className={cn("w-full text-left", className)} />}>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{step === "confirm" ? "¿Eliminar este borrador?" : `Borrador: ${draft.type}`}</DialogTitle>
          <DialogDescription>
            {step === "choose" && "Todavía no está publicado. Puedes seguir editándolo o eliminarlo."}
            {step === "confirm" && "El borrador desaparecerá de la agenda."}
            {step === "simulated" && "Esto es una simulación: el borrador no se eliminó. Se podrá eliminar cuando exista el servidor."}
          </DialogDescription>
        </DialogHeader>
        <FieldError>{failure}</FieldError>
        <DialogFooter>
          {step === "choose" && (
            <>
              <Button type="button" variant="destructive" onClick={ask}>
                Eliminar
              </Button>
              <Link href={`/events/new?draft=${encodeURIComponent(draft.id)}`} className={buttonVariants()}>
                Continuar
              </Link>
            </>
          )}
          {step === "confirm" && (
            <>
              <Button type="button" variant="outline" onClick={back} disabled={pending}>
                Cancelar
              </Button>
              <Button type="button" variant="destructive" onClick={() => void confirm()} disabled={pending}>
                {pending ? "Eliminando…" : "Sí, eliminar"}
              </Button>
            </>
          )}
          {step === "simulated" && <DialogClose render={<Button type="button" />}>Entendido</DialogClose>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
