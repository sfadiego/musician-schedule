"use client";

import { Button } from "@/components/ui/actions/button";
import { Modal } from "@/components/ui/overlays/modal";
import { useLeaveGuard } from "../../hooks/use-leave-guard";
import { useForm } from "./event-form-context";

export function LeaveDialog() {
  const { dirty } = useForm();
  const { pendingHref, stay, leave } = useLeaveGuard(dirty);

  return (
    <Modal
      open={!!pendingHref}
      onOpenChange={(open) => !open && stay()}
      title="¿Salir sin guardar?"
      description="Se pierde lo que capturaste desde la última vez que guardaste."
      footer={
        <>
          <Button type="button" variant="outline" onClick={stay}>
            Seguir aquí
          </Button>
          <Button type="button" variant="destructive" onClick={leave}>
            Salir sin guardar
          </Button>
        </>
      }
    />
  );
}
