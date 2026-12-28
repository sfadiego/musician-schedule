import { useId, useRef } from "react";
import { Button } from "@/components/ui/actions/button";

type Props = { label: string; accept: string; onPick: (file: File) => void; error?: string; hint?: string; icon?: React.ReactNode; children?: React.ReactNode };

/** Enlace para elegir un archivo (área táctil de 44 px), con su ayuda y su error. Se puede volver a elegir el mismo. `children`: otras acciones en la misma fila. */
export function FileField({ label, accept, onPick, error, hint, icon, children }: Props) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex min-w-0 flex-col items-start">
      <input
        ref={input}
        type="file"
        accept={accept}
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) onPick(file);
        }}
      />
      <div className="flex flex-wrap items-center gap-x-4">
        <Button type="button" variant="link" className="px-0" aria-describedby={describedBy} onClick={() => input.current?.click()}>
          {icon}
          {label}
        </Button>
        {children}
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
