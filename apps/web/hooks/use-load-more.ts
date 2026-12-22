import { useState } from "react";
import { loadStatus, type LoadStatus } from "@ensamble/shared";

export type LoadMoreItem = { id: string; node: React.ReactNode };
/** Un bloque de elementos ya dibujados y cuántos quedan después de él. */
export type LoadMorePage = { items: LoadMoreItem[]; remaining: number };

type State = { pages: LoadMoreItem[][]; offset: number; remaining: number; status: LoadStatus };

/**
 * "Cargar más": guarda los bloques ya cargados y pide el siguiente con `loadMore(offset)`.
 * `first` es el primer bloque; para reiniciar la lista, quien la usa cambia su `key`.
 * No importa acciones ni red: `loadMore` llega por parámetro.
 */
export function useLoadMore(first: LoadMorePage, loadMore: (offset: number) => Promise<LoadMorePage>) {
  const [state, setState] = useState<State>({ pages: [first.items], offset: first.items.length, remaining: first.remaining, status: loadStatus.enum.idle });

  async function load() {
    if (state.status === loadStatus.enum.loading) return;
    setState({ ...state, status: loadStatus.enum.loading });
    try {
      const page = await loadMore(state.offset);
      setState((current) => {
        // Si los datos cambiaron entre dos cargas, no se repite ningún elemento
        const seen = new Set(current.pages.flat().map((item) => item.id));
        const fresh = page.items.filter((item) => !seen.has(item.id));
        return { pages: fresh.length > 0 ? [...current.pages, fresh] : current.pages, offset: current.offset + page.items.length, remaining: page.remaining, status: loadStatus.enum.idle };
      });
    } catch {
      setState((current) => ({ ...current, status: loadStatus.enum.failed }));
    }
  }

  const latest = state.pages.length > 1 ? state.pages[state.pages.length - 1] : undefined;
  return {
    items: state.pages.flat(),
    remaining: state.remaining,
    status: state.status,
    /** El primero de lo recién cargado: a él pasa el foco */
    focusId: latest?.[0]?.id,
    /** Cuántos se agregaron en la última carga */
    addedCount: latest?.length ?? 0,
    load,
  };
}
