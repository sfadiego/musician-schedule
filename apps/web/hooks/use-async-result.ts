import { useEffect, useState } from "react";

/**
 * Resultado de una consulta. `load` debe venir de `useCallback`: cada vez que cambia se consulta de nuevo.
 * Descarta las respuestas viejas; `data` conserva la anterior mientras llega la nueva.
 */
export function useAsyncResult<T>(load: () => Promise<T>) {
  const [result, setResult] = useState<{ load: () => Promise<T>; data?: T; failed: boolean }>();

  useEffect(() => {
    let current = true;
    load().then(
      (data) => current && setResult({ load, data, failed: false }),
      () => current && setResult({ load, failed: true }),
    );
    return () => {
      current = false;
    };
  }, [load]);

  /** `data` corresponde a la consulta actual */
  const isCurrent = result?.load === load;
  return { data: result?.data, isCurrent, failed: isCurrent && result.failed };
}
