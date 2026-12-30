import type { AdminBand } from "@/features/bands/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { errorsByField, eventAmounts, isSameName, isScheduleValid, lineupProgress, MAX_ARRIVAL_HOURS, editingToday, missingToPublish, newEventDraftSchema, pricingMode, removedPositions, saveStatus } from "@ensamble/shared";
import type { BandFormat, BandSettings, Client, EventDraft, Musician, SaveStatus } from "@ensamble/shared";
import { setClientTrust } from "../clients-api";
import { saveDraft } from "../draft-api";
import { addEventType } from "../event-types-api";
import { useEventMusicians } from "./use-event-musicians";

export type EventFormData = {
  adminBands: AdminBand[];
  bandId: string;
  today: string;
  settings: BandSettings;
  clients: Client[];
  eventTypes: string[];
  musicians: Musician[];
  /** Puestos por instrumento de cada formato de la agrupación */
  lineups: Partial<Record<BandFormat, Record<string, number>>>;
  instruments: string[];
  /** El borrador que se continúa */
  draft?: EventDraft;
};

/** Horas con las que empieza un evento cobrado por hora (prototipo) */
const DEFAULT_HOURS = 3;

/** El borrador guardado, completando lo que no tenga con los valores de la agrupación */
function initialDraft(date: string, data: EventFormData): EventDraft {
  const empty = emptyDraft(date, data);
  const stored = data.draft;
  if (!stored) return empty;
  const format = stored.format ?? empty.format;
  const positions = Object.keys(stored.positions).length ? stored.positions : { ...(format && data.lineups[format]) };
  return { ...stored, format, positions, hours: stored.hours ?? empty.hours };
}

/** Para saber si algo cambió desde que se guardó; el id no cuenta */
const snapshot = (draft: EventDraft) => JSON.stringify({ ...draft, id: undefined });

function emptyDraft(date: string, { settings, lineups }: EventFormData): EventDraft {
  return {
    date,
    type: "",
    client: "",
    trusted: false,
    needsInvoice: false,
    arrival: "",
    start: "",
    place: "",
    format: settings.formats[0],
    hours: settings.pricing.mode === pricingMode.enum.event ? settings.pricing.eventHours : DEFAULT_HOURS,
    clothes: "",
    depositPaid: false,
    logisticsCents: 0,
    otherCents: 0,
    positions: { ...lineups[settings.formats[0]] },
    musicians: [],
  };
}

/** Al editar un evento guardado: cómo se guarda y si ya está publicado */
export type EventEditing = { published: boolean; persist: (draft: EventDraft) => Promise<void> };

/** Lo que se captura, lo que falta para publicar y el guardado. */
export function useEventForm(data: EventFormData, date: string, editing?: EventEditing) {
  const { bandId, today, settings, clients: initialClients } = data;
  const router = useRouter();
  const [draft, setDraft] = useState(() => initialDraft(date, data));
  const [savedDraft, setSavedDraft] = useState(() => snapshot(draft));
  const [clients, setClients] = useState(initialClients);
  const [eventTypes, setEventTypes] = useState(data.eventTypes);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [status, setStatus] = useState<SaveStatus>(saveStatus.enum.idle);

  function update(patch: Partial<EventDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setStatus(saveStatus.enum.idle);
    // Lo que se corrige deja de mostrar el error del intento anterior
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([field]) => !Object.hasOwn(patch, field))));
  }

  /** Escribir el nombre de un cliente conocido trae su confianza */
  function writeClient(name: string) {
    update({ client: name, trusted: clients.find((client) => isSameName(client.name, name))?.trusted ?? false });
  }

  function addedClient(client: Client) {
    setClients((current) => [...current, client]);
    update({ client: client.name, trusted: client.trusted });
  }

  function addedType(name: string) {
    setEventTypes((current) => [...current, name]);
    // Si no se pudiera recordar, el evento igual lleva el tipo escrito
    addEventType(bandId, name).catch(() => {});
  }

  const lineup = (draft.format && data.lineups[draft.format]) || {};
  const team = useEventMusicians({ bandId, initial: data.musicians, draft, update, lineup });
  const amounts = eventAmounts(draft, settings.pricing);
  // La fecha que ya tenía un evento guardado no es error aunque haya pasado
  const reference = editing ? editingToday(data.draft?.date ?? "", draft.date, today) : today;

  /** `leave`: después de guardar se abre el detalle del evento */
  async function save(leave: boolean) {
    // Sin anticipo que cobrar no puede quedar como pagado
    const result = newEventDraftSchema(reference).safeParse({ ...draft, depositPaid: draft.depositPaid && !!amounts.depositCents });
    if (!result.success) {
      setErrors(errorsByField(result.error.issues));
      setStatus(saveStatus.enum.invalid);
      // Lleva al primer campo con error, cuando ya esté marcado
      requestAnimationFrame(() => {
        const fields = [...document.querySelectorAll<HTMLElement>('[aria-invalid="true"]')];
        // El campo puede estar en una sección plegada: primero se despliega
        const section = (item: HTMLElement) => item.closest<HTMLElement>('[data-slot="accordion-item"]');
        const field = fields.find((item) => (section(item) ?? item).offsetParent);
        if (!field) return;
        section(field)?.querySelector<HTMLElement>('[data-slot="accordion-trigger"][aria-expanded="false"]')?.click();
        requestAnimationFrame(() => field.focus());
      });
      return;
    }
    setStatus(saveStatus.enum.saving);
    try {
      if (editing) {
        await setClientTrust(bandId, result.data.client, result.data.trusted);
        return await editing.persist(result.data);
      }
      const { id } = await saveDraft(bandId, result.data, settings.pricing);
      // El id primero: si lo de abajo falla, reintentar no crea otro borrador
      setDraft((current) => ({ ...current, id }));
      setSavedDraft(snapshot(draft));
      await setClientTrust(bandId, result.data.client, result.data.trusted);
      setStatus(saveStatus.enum.saved);
      if (leave) router.push(`/events/${encodeURIComponent(id)}`);
    } catch {
      setStatus(saveStatus.enum.failed);
    }
  }

  // Se avisa en cuanto las dos horas están escritas, sin esperar a guardar
  const scheduleError =
    draft.arrival && draft.start && !isScheduleValid(draft.arrival, draft.start) ? `El inicio debe ser a lo más ${MAX_ARRIVAL_HOURS} horas después de la llegada` : undefined;
  const shownErrors: typeof errors = { ...errors, start: scheduleError ?? errors.start };

  return {
    draft,
    update,
    clients,
    writeClient,
    addedClient,
    eventTypes,
    addedType,
    bandId,
    today,
    settings,
    lineups: data.lineups,
    instruments: data.instruments,
    team,
    ...amounts,
    // El mismo avance para el encabezado y los puestos
    progress: lineupProgress(
      draft.positions,
      draft.musicians.map((musician) => musician.instrument),
    ),
    removed: removedPositions(lineup, draft.positions),
    errors: shownErrors,
    status,
    dirty: snapshot(draft) !== savedDraft,
    missing: missingToPublish(draft, settings.pricing, reference),
    published: !!editing?.published,
    save,
  };
}
