import { useState } from "react";
import type { Schema } from "@/hooks/use-autosave";

/** Formulario dentro de una ventana: empieza limpio cada vez que se abre y se cierra al enviarlo bien. */
export function useDialogForm<T>(initial: T, schema: Schema<T>, submit: (valid: T) => Promise<void>, failureMessage: string) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function onOpenChange(next: boolean) {
    setOpen(next);
    if (next) {
      setValue(initial);
      setErrors({});
      setFailure(null);
    }
  }

  function update(patch: Partial<T> & object) {
    setValue((current) => ({ ...current, ...patch }));
    // Lo que se corrige deja de mostrar el error del intento anterior
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([field]) => !Object.hasOwn(patch, field))));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const result = schema.safeParse(value);
    setFailure(null);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((issue) => [String(issue.path[0]), issue.message])));
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await submit(result.data);
      setOpen(false);
    } catch {
      setFailure(failureMessage);
    } finally {
      setPending(false);
    }
  }

  return { open, onOpenChange, value, update, errors, failure, pending, onSubmit };
}
