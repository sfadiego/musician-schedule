import { useState } from "react";
import type { EventRecord } from "@ensamble/shared";

/** Ejecuta una acción sobre el evento: mientras corre no se puede repetir y, si falla, se dice. */
export function useEventActions(onChange: (event: EventRecord) => void) {
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function run(action: () => Promise<EventRecord>) {
    setPending(true);
    setFailure(null);
    try {
      onChange(await action());
    } catch {
      setFailure("No pudimos guardar el cambio. Inténtalo de nuevo.");
    } finally {
      setPending(false);
    }
  }

  return { pending, failure, run };
}
