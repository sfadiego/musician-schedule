import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/actions/button";
import { ConfirmDialog } from "@/components/ui/overlays/confirm-dialog";

/** Volver a los textos originales se confirma: se pierde lo que se había escrito. */
export function RestoreMessagesDialog({ onRestore }: { onRestore: () => void }) {
  return (
    <ConfirmDialog
      trigger={
        <Button type="button" variant="outline" className="self-start">
          <RotateCcw />
          Restablecer mensajes
        </Button>
      }
      title="¿Restablecer los mensajes?"
      description="Los dos mensajes vuelven a su texto original y se pierden tus cambios."
      confirmLabel="Restablecer"
      onConfirm={onRestore}
    />
  );
}
