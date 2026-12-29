import { useCallback, useState } from "react";
import { isPositionFull, type EventDraft, type EventMusician, type Musician } from "@ensamble/shared";
import { useAsyncResult } from "@/hooks/use-async-result";
import { getBusyMusicians } from "../draft-api";

const snapshot = ({ id, name, instrument, pay }: Musician, covers?: string): EventMusician => ({ id, name, instrument, pay, covers });

type Params = { bandId: string; initial: Musician[]; draft: EventDraft; update: (patch: Partial<EventDraft>) => void };

/** Quién toca: planta, suplentes, músicos nuevos y quién está ocupado a esa hora. */
export function useEventMusicians({ bandId, initial, draft, update }: Params) {
  // Un borrador puede traer músicos dados de alta que ya no están en la lista (se pierden al recargar)
  const [musicians, setMusicians] = useState(() => [
    ...initial,
    ...draft.musicians
      .filter((item) => !initial.some((musician) => musician.id === item.id))
      .map(({ id, name, instrument, pay }) => ({ id, name, instrument, pay, phone: "", isRegular: false, isRegistered: true })),
  ]);
  const { id: draftId, date, arrival, start, hours } = draft;

  const loadBusy = useCallback(
    () => (date && arrival && start && hours ? getBusyMusicians(bandId, { date, arrival, start, hours }, draftId) : Promise.resolve([])),
    [bandId, draftId, date, arrival, start, hours],
  );
  const { data, failed: busyFailed } = useAsyncResult(loadBusy);
  const busy = data ?? [];

  const isAssigned = (id: string) => draft.musicians.some((musician) => musician.id === id);
  const substituteOf = (id: string) => draft.musicians.find((musician) => musician.covers === id);

  /** A quién cubre como suplente */
  const covering = (id: string) => draft.musicians.find((musician) => musician.id === id)?.covers;

  // Un suplente ocupa el puesto del músico a quien cubre, aunque toque otra cosa
  const instrumentsTaken = (list: EventMusician[]) => list.map((item) => musicians.find((musician) => musician.id === item.covers)?.instrument ?? item.instrument);
  const taken = instrumentsTaken(draft.musicians);

  /** Si ya no cabe otro en su instrumento. A quien está marcado o lo cubre un suplente no le estorba su propio lugar. */
  const isFull = ({ id, instrument }: Musician) => isPositionFull(draft.positions, instrumentsTaken(draft.musicians.filter((item) => item.id !== id && item.covers !== id)), instrument);

  /** Marca o desmarca. Al marcar a uno de planta, su suplente sale. */
  function toggle(musician: Musician, checked: boolean) {
    if (checked && isFull(musician)) return;
    const rest = draft.musicians.filter((item) => item.id !== musician.id && !(checked && item.covers === musician.id));
    update({ musicians: checked ? [...rest, snapshot(musician)] : rest });
  }

  /** Sin `substitute`, el puesto se queda sin cubrir */
  function setSubstitute(regularId: string, substitute?: Musician) {
    const rest = draft.musicians.filter((item) => item.covers !== regularId && item.id !== substitute?.id);
    update({ musicians: substitute ? [...rest, snapshot(substitute, regularId)] : rest });
  }

  const freeRegulars = musicians.filter((musician) => musician.isRegular && !busy.includes(musician.id));
  // Marcada cuando ya están todos los de planta que caben
  const regularsAssigned = freeRegulars.some((musician) => isAssigned(musician.id)) && freeRegulars.every((musician) => isAssigned(musician.id) || (!substituteOf(musician.id) && isFull(musician)));

  function assignRegulars(checked: boolean) {
    const regulars = new Set((checked ? freeRegulars : musicians.filter((musician) => musician.isRegular)).map((musician) => musician.id));
    const rest = draft.musicians.filter((item) => !regulars.has(item.id) && !(checked && item.covers && regulars.has(item.covers)));
    if (!checked) return update({ musicians: rest });
    // Solo hasta llenar los puestos, en el orden de la lista
    const next = [...rest];
    for (const musician of freeRegulars) {
      if (!isPositionFull(draft.positions, instrumentsTaken(next), musician.instrument)) next.push(snapshot(musician));
    }
    update({ musicians: next });
  }

  /** El músico recién creado queda marcado o, con `covers`, cubriendo ese puesto */
  function added(musician: Musician, covers?: string) {
    setMusicians((current) => [...current, musician]);
    if (covers) setSubstitute(covers, musician);
    else toggle(musician, true);
  }

  return { musicians, busy, busyFailed, taken, isFull, isAssigned, substituteOf, covering, toggle, setSubstitute, regularsAssigned, assignRegulars, added };
}
