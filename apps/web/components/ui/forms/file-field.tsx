import { useId, useRef } from "react";
import { Button } from "@/components/ui/actions/button";

type Props = { label: string; accept: string; onPick: (file: File) => void; error?: string; hint?: string; icon?: React.ReactNode };

/** Botón para elegir un archivo, con su ayuda y su error. Se puede volver a elegir el mismo. */
export function FileField({ label, accept, onPick, error, hint, icon }: Props) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col items-start gap-1">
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
      <Button type="button" variant="outline" aria-describedby={describedBy} onClick={() => input.current?.click()}>
        {icon}
        {label}
      </Button>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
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
