import { useEffect, useRef, useState } from "react";
import { errorsByField, saveStatus, type SaveStatus, type Schema } from "@ensamble/shared";

type Errors = ReturnType<typeof errorsByField>;

const DELAY = 600;

/**
 * Guardado sin botón: `change(valor)` espera a que la persona deje de escribir, valida y guarda.
 * Con datos inválidos no guarda y deja los mensajes en `errors`. Lo pendiente se guarda al salir.
 */
export function useAutosave<T>(schema: Schema<T>, save: (data: T) => Promise<void>) {
  const [state, setState] = useState<{ status: SaveStatus; errors: Errors }>({ status: saveStatus.enum.idle, errors: {} });
  const pending = useRef<{ timer: ReturnType<typeof setTimeout>; run: () => void } | null>(null);
  // Solo el último guardado cambia el estado: una respuesta vieja no pisa a una nueva
  const version = useRef(0);
  const lastData = useRef<{ data: T } | null>(null);

  function show(status: SaveStatus, errors: Errors = {}) {
    setState({ status, errors });
  }

  async function commit(data: T) {
    const current = ++version.current;
    lastData.current = { data };
    show(saveStatus.enum.saving);
    try {
      await save(data);
      if (current === version.current) show(saveStatus.enum.saved);
    } catch {
      if (current === version.current) show(saveStatus.enum.failed);
    }
  }

  function cancel() {
    if (pending.current) clearTimeout(pending.current.timer);
    pending.current = null;
  }

  /** `immediate` para lo que se elige (casillas, listas), no se escribe */
  function change(value: unknown, immediate = false) {
    cancel();
    version.current++;
    setState((previous) => ({ status: saveStatus.enum.idle, errors: previous.errors }));
    const run = () => {
      pending.current = null;
      const result = schema.safeParse(value);
      if (result.success) return void commit(result.data);
      show(saveStatus.enum.invalid, errorsByField(result.error.issues));
    };
    if (immediate) run();
    else pending.current = { timer: setTimeout(run, DELAY), run };
  }

  function retry() {
    if (lastData.current) void commit(lastData.current.data);
  }

  useEffect(
    () => () => {
      const waiting = pending.current;
      if (!waiting) return;
      clearTimeout(waiting.timer);
      waiting.run();
    },
    [],
  );

  return { ...state, change, retry };
}
