import { useCallback, useState } from "react";
import { freeInstrument, isPositionFull, playsInPositions, releasePositions, type EventDraft, type EventMusician, type Musician } from "@ensamble/shared";
import { useAsyncResult } from "@/hooks/use-async-result";
import { getBusyMusicians } from "../draft-api";

/** `instrument` es el puesto que ocupa en el evento */
const snapshot = ({ id, name, pay }: Musician, instrument: string, covers?: string): EventMusician => ({ id, name, instrument, pay, covers });
const instrumentsOf = (list: EventMusician[]) => list.map((item) => item.instrument);

type Params = {
  bandId: string;
  initial: Musician[];
  draft: EventDraft;
  update: (patch: Partial<EventDraft>) => void;
  /** Puestos del formato elegido */
  lineup: Record<string, number>;
};

/** Quién toca: planta, suplentes, músicos nuevos y quién está ocupado a esa hora. */
export function useEventMusicians({ bandId, initial, draft, update, lineup }: Params) {
  // Un borrador puede traer músicos dados de alta que ya no están en la lista (se pierden al recargar)
  const [musicians, setMusicians] = useState(() => [
    ...initial,
    ...draft.musicians
      .filter((item) => !initial.some((musician) => musician.id === item.id))
      .map(({ id, name, instrument, pay }) => ({ id, name, instruments: [instrument], pay, phone: "", isRegular: false, isRegistered: true })),
  ]);
  const { id: draftId, date, arrival, start, hours } = draft;

  const loadBusy = useCallback(
    () => (date && arrival && start && hours ? getBusyMusicians(bandId, { date, arrival, start, hours }, draftId) : Promise.resolve([])),
    [bandId, draftId, date, arrival, start, hours],
  );
  const { data, failed: busyFailed } = useAsyncResult(loadBusy);
  const busy = data ?? [];
  // A quién se agregó al vuelo: si no queda a la vista, se avisa
  const [lastAddedId, setLastAddedId] = useState<string>();

  const isAssigned = (id: string) => draft.musicians.some((musician) => musician.id === id);
  const substituteOf = (id: string) => draft.musicians.find((musician) => musician.covers === id);

  /** A quién cubre como suplente */
  const covering = (id: string) => draft.musicians.find((musician) => musician.id === id)?.covers;

  /** Lo ocupado por los demás: a uno no le estorba su propio lugar ni el de quien lo cubre */
  const takenBesides = (id: string) => instrumentsOf(draft.musicians.filter((item) => item.id !== id && item.covers !== id));

  const hasPosition = ({ instruments }: Musician) => playsInPositions(draft.positions, instruments);
  /** Uno de planta sin puesto en el evento se puede marcar a mano: entonces se agrega su puesto */
  const opensPosition = (musician: Musician) => musician.isRegular && !hasPosition(musician);

  /** En cuál tocaría si se marca; sin valor, no cabe en ninguno */
  const freeFor = (musician: Musician) => (opensPosition(musician) ? musician.instruments[0] : freeInstrument(draft.positions, takenBesides(musician.id), musician.instruments));
  const isFull = (musician: Musician) => freeFor(musician) === undefined;

  /** El puesto de uno de planta: el que cubre su suplente o, si no, el que le tocaría */
  const slotOf = (regular: Musician) => substituteOf(regular.id)?.instrument ?? freeFor(regular) ?? regular.instruments[0];

  /** Marca o desmarca. Al marcar a uno de planta, su suplente sale. */
  function toggle(musician: Musician, checked: boolean) {
    const instrument = freeFor(musician);
    if (checked && !instrument) return;
    const rest = draft.musicians.filter((item) => item.id !== musician.id && !(checked && item.covers === musician.id));
    if (checked && instrument) {
      const positions = opensPosition(musician) ? { ...draft.positions, [instrument]: 1 } : draft.positions;
      return update({ positions, musicians: [...rest, snapshot(musician, instrument)] });
    }
    update({ positions: positionsWithout([musician.id]), musicians: rest });
  }

  /** Los puestos al desmarcar a alguno de planta */
  function positionsWithout(ids: string[]) {
    const regulars = musicians.filter((musician) => musician.isRegular && ids.includes(musician.id)).map((musician) => musician.id);
    return releasePositions(draft.positions, lineup, instrumentsOf(draft.musicians.filter((item) => regulars.includes(item.id))));
  }

  /** Cambia con cuál toca en este evento */
  function setInstrument(id: string, instrument: string) {
    update({ musicians: draft.musicians.map((item) => (item.id === id ? { ...item, instrument } : item)) });
  }

  /** Con cuáles podría tocar quien ya está marcado */
  function playingOptions({ id, instruments }: Musician) {
    const current = draft.musicians.find((item) => item.id === id)?.instrument;
    return instruments.filter((instrument) => instrument === current || !isPositionFull(draft.positions, takenBesides(id), instrument));
  }

  /** Sin `substitute`, el puesto se queda sin cubrir. El suplente ocupa el puesto de a quien cubre. */
  function setSubstitute(regularId: string, substitute?: Musician) {
    const regular = musicians.find((item) => item.id === regularId);
    const rest = draft.musicians.filter((item) => item.covers !== regularId && item.id !== substitute?.id);
    update({ musicians: substitute && regular ? [...rest, snapshot(substitute, slotOf(regular), regularId)] : rest });
  }

  const freeRegulars = musicians.filter((musician) => musician.isRegular && !busy.includes(musician.id));
  // Marcada cuando ya están todos los de planta que caben
  const regularsAssigned = freeRegulars.some((musician) => isAssigned(musician.id)) && freeRegulars.every((musician) => isAssigned(musician.id) || (!substituteOf(musician.id) && (!hasPosition(musician) || isFull(musician))));

  function assignRegulars(checked: boolean) {
    const regulars = new Set((checked ? freeRegulars : musicians.filter((musician) => musician.isRegular)).map((musician) => musician.id));
    const rest = draft.musicians.filter((item) => !regulars.has(item.id) && !(checked && item.covers && regulars.has(item.covers)));
    if (!checked) return update({ positions: positionsWithout([...regulars]), musicians: rest });
    // Solo hasta llenar los puestos, en el orden de la lista
    const next = [...rest];
    for (const musician of freeRegulars) {
      const instrument = freeInstrument(draft.positions, instrumentsOf(next), musician.instruments);
      // Quien ya estaba conserva el sueldo con el que se asignó
      const previous = draft.musicians.find((item) => item.id === musician.id && !item.covers);
      if (instrument) next.push(snapshot({ ...musician, pay: previous?.pay ?? musician.pay }, instrument));
    }
    update({ musicians: next });
  }

  /** El músico recién creado queda marcado o, con `covers`, cubriendo ese puesto */
  function added(musician: Musician, covers?: string) {
    setMusicians((current) => [...current, musician]);
    setLastAddedId(musician.id);
    if (covers) setSubstitute(covers, musician);
    else toggle(musician, true);
  }

  // Se ven los de planta, los marcados y quienes sirven para algún puesto
  const visible = musicians.filter((musician) => musician.isRegular || isAssigned(musician.id) || hasPosition(musician));
  const hidden = musicians.filter((musician) => !visible.includes(musician));
  const addedHidden = hidden.find((musician) => musician.id === lastAddedId);

  return { musicians, visible, hidden, addedHidden, busy, busyFailed, hasPosition, isFull, isAssigned, substituteOf, covering, slotOf, playingOptions, setInstrument, toggle, setSubstitute, regularsAssigned, assignRegulars, added };
}
