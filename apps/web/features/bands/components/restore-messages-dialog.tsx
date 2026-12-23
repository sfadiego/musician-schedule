import { Button } from "@/components/ui/actions/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/overlays/dialog";

/** Volver a los textos originales se confirma: se pierde lo que se había escrito. */
export function RestoreMessagesDialog({ onRestore }: { onRestore: () => void }) {
  return (
    <Dialog>
      <DialogTrigger render={<Button type="button" variant="outline" className="self-start" />}>Restablecer mensajes</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>¿Restablecer los mensajes?</DialogTitle>
          <DialogDescription>Los dos mensajes vuelven a su texto original y se pierden tus cambios.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button type="button" variant="outline" />}>Cancelar</DialogClose>
          <DialogClose render={<Button type="button" />} onClick={onRestore}>
            Restablecer
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
