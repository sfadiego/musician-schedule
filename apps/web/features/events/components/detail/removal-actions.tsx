import { Trash2Icon } from "lucide-react";
import type { CancellationInput } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ConfirmDialog } from "@/components/ui/overlays/confirm-dialog";
import { CancelDialog } from "./cancel-dialog";

type Props = {
  eventName: string;
  paidCents: number;
  /** Sin él, el evento no se puede cancelar */
  onCancel?: (input: CancellationInput) => Promise<void>;
  /** Sin él, el evento no se puede borrar */
  onDelete?: () => Promise<void>;
};

/** Quitar un evento de los planes, al final del detalle (reglas 1.4). */
export function RemovalActions({ eventName, paidCents, onCancel, onDelete }: Props) {
  if (!onCancel && !onDelete) return null;
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-end">
      {onCancel && <CancelDialog eventName={eventName} paidCents={paidCents} onCancel={onCancel} />}
      {onDelete && (
        <ConfirmDialog
          trigger={
            <Button type="button" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2Icon />
              Borrar evento
            </Button>
          }
          title="¿Borrar el evento?"
          description={`${eventName}. No se puede recuperar.`}
          confirmLabel="Borrar"
          pendingLabel="Borrando…"
          destructive
          onConfirm={onDelete}
        />
      )}
    </div>
  );
}
