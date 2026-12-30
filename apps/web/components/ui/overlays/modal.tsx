"use client";

import { useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./dialog";

export type ModalProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  /** Botones de acción; el principal va al final. */
  footer?: React.ReactNode;
  /** Botón que la abre. */
  trigger?: React.ReactElement;
  /** Solo si quien la usa necesita saber o decidir cuándo está abierta. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Mientras se guarda o se elimina algo, no se puede cerrar. */
  pending?: boolean;
  /** Para formularios: más ancha en computadora. */
  wide?: boolean;
};

/** Ventana de la app: encabezado y botones fijos, y el contenido se desplaza si no cabe. */
export function Modal({ title, description, children, footer, trigger, open, onOpenChange, pending = false, wide = false }: ModalProps) {
  const [ownOpen, setOwnOpen] = useState(false);
  const isOpen = open ?? ownOpen;

  function change(next: boolean) {
    setOwnOpen(next);
    onOpenChange?.(next);
  }

  // Next.js oculta la pantalla sin desmontarla: sin esto, la ventana seguiría abierta al volver
  const closeOnHide = useEffectEvent(() => {
    if (isOpen) change(false);
  });
  const hidden = useRef(false);
  const popup = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    hidden.current = false;
    return () => {
      hidden.current = true;
      // En desarrollo, React repite el efecto al montar: solo se cierra si no volvió a ejecutarse
      queueMicrotask(() => {
        if (hidden.current) closeOnHide();
      });
    };
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={(next, details) => (pending ? details.cancel() : change(next))}>
      {trigger && <DialogTrigger render={trigger} />}
      {/* En un formulario el foco empieza en la ventana: en el primer control parecería ya elegido */}
      <DialogContent ref={popup} initialFocus={wide ? popup : undefined} closeDisabled={pending} className={wide ? "sm:max-w-2xl" : undefined}>
        <DialogHeader className="pr-10">
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        {/* El margen negativo deja sitio al anillo de foco dentro del área que se desplaza */}
        {children && <div className="-mx-4 -my-1 flex min-h-0 flex-col gap-4 overflow-y-auto overscroll-contain px-4 py-1">{children}</div>}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
