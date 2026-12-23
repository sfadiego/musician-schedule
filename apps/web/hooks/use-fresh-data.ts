import { useCallback, useLayoutEffect, useState } from "react";
import { useAsyncResult } from "./use-async-result";

/**
 * Datos que se vuelven a pedir en cada visita. Next oculta la página al salir en vez de desmontarla,
 * así que sin esto un formulario conservaría lo escrito y no lo guardado.
 * `load` debe venir de `useCallback`. `data` es `undefined` mientras carga.
 */
export function useFreshData<T>(load: () => Promise<T>) {
  const [visit, setVisit] = useState(0);
  const reload = useCallback(() => setVisit((current) => current + 1), []);
  useLayoutEffect(() => reload, [reload]);

  const request = useCallback(() => {
    void visit; // cada visita es una consulta nueva
    return load();
  }, [load, visit]);
  const { data, isCurrent, failed } = useAsyncResult(request);

  return { data: isCurrent ? data : undefined, failed, reload };
}
