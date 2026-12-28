// Simulado: los borradores viven en la memoria del servidor hasta reiniciarlo.
// Se agregan a las mismas listas de prueba que leen la Agenda e Inicio.
import { depositStatus, eventAmounts, eventSpan, eventStatus, spansOverlap, zonedInstant, zonedIso } from "@ensamble/shared";
import type { BandPricing, BandRef, EventDraft, EventSummary, Span } from "@ensamble/shared";
import { dayKey } from "@/lib/calendar";
import { formatTime } from "@/lib/format";
import { eventDay } from "../event-day";
import { eventMusiciansMock, eventsMock, nextEventsMock } from "../mock";

export type StoredDraft = { bandId: string; draft: EventDraft };

const HOUR = 3_600_000;
const drafts = new Map<string, StoredDraft>();

type Schedule = Pick<EventDraft, "date" | "arrival" | "start" | "hours">;

/** Cuándo ocupa un borrador a sus músicos; `undefined` si todavía no tiene el horario completo */
function draftSpan({ date, arrival, start, hours }: Schedule, timeZone: string): Span | undefined {
  return arrival && start && hours ? eventSpan({ date, arrival, start, hours }, timeZone) : undefined;
}

/** Músicos con otro evento, de cualquier agrupación, que se encima con ese horario (reglas 1.5) */
export function busyMusicians(schedule: Schedule, timeZone: string, excludeId?: string): string[] {
  const span = draftSpan(schedule, timeZone);
  if (!span) return [];
  const busy = eventsMock
    .filter((event) => event.id !== excludeId && event.status !== eventStatus.enum.cancelled)
    .filter((event) => {
      const stored = drafts.get(event.id);
      // Los de prueba no tienen hora de llegada: ocupan desde su inicio
      const other = stored ? draftSpan(stored.draft, event.band.timeZone) : { from: Date.parse(event.startsAt), to: Date.parse(event.endsAt) };
      return !!other && spansOverlap(span, other);
    })
    .flatMap((event) => eventMusiciansMock[event.id] ?? []);
  return [...new Set(busy)];
}

function summaryOf(id: string, draft: EventDraft, band: BandRef, pricing: BandPricing | undefined): EventSummary {
  const { date, arrival, start, hours } = draft;
  const timeZone = band.timeZone;
  const span = start ? eventSpan({ date, arrival: arrival || start, start, hours: hours ?? 0 }, timeZone) : undefined;
  // Sin hora de inicio o sin horas contratadas, cuenta hasta el final del día
  const startsAt = span?.startsAt ?? zonedInstant(date, "00:00", timeZone);
  const endsAt = span && hours ? span.to : Math.max(startsAt, zonedInstant(date, "23:59", timeZone));
  const depositCents = draft.depositCents ?? (pricing && eventAmounts(draft, pricing).depositCents);
  const busy = busyMusicians(draft, timeZone, id);
  return {
    id,
    band,
    type: draft.type || "Evento",
    place: draft.place,
    startsAt: zonedIso(startsAt, timeZone),
    endsAt: zonedIso(endsAt, timeZone),
    day: dayKey(new Date(startsAt), timeZone) === date ? undefined : date,
    untimed: !start,
    status: eventStatus.enum.quoted,
    depositStatus: draft.depositPaid ? depositStatus.enum.paid : depositCents ? depositStatus.enum.pending : depositStatus.enum.not_required,
    isDraft: true,
    hasClash: draft.musicians.some((musician) => busy.includes(musician.id)),
  };
}

function upsert(list: EventSummary[], summary: EventSummary) {
  const index = list.findIndex((event) => event.id === summary.id);
  if (index < 0) list.push(summary);
  else list[index] = summary;
  list.sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt));
}

/** Guarda o actualiza. Solo se puede cambiar un borrador de la misma agrupación. */
export function storeDraft(draft: EventDraft, band: BandRef, pricing: BandPricing | undefined): string {
  const id = draft.id ?? `draft-${crypto.randomUUID()}`;
  if (draft.id && !eventsMock.some((event) => event.id === id && event.isDraft && event.band.id === band.id)) {
    throw new Error("No encontramos el borrador");
  }
  const summary = summaryOf(id, draft, band, pricing);
  drafts.set(id, { bandId: band.id, draft: { ...draft, id } });
  eventMusiciansMock[id] = draft.musicians.map((musician) => musician.id);
  upsert(eventsMock, summary);
  upsert(nextEventsMock, summary);
  return id;
}

/** El borrador guardado. De los de prueba solo se sabe lo que dice su tarjeta. */
export function findDraft(id: string): StoredDraft | undefined {
  const stored = drafts.get(id);
  if (stored) return structuredClone(stored);
  const event = eventsMock.find((item) => item.id === id && item.isDraft);
  if (!event) return undefined;
  const hours = (Date.parse(event.endsAt) - Date.parse(event.startsAt)) / HOUR;
  const draft: EventDraft = {
    id,
    date: eventDay(event),
    type: event.type,
    client: "",
    trusted: false,
    needsInvoice: false,
    arrival: "",
    start: formatTime(event.startsAt, event.band.timeZone),
    place: event.place,
    clothes: "",
    hours,
    depositPaid: false,
    logisticsCents: 0,
    otherCents: 0,
    positions: {},
    musicians: [],
  };
  return { bandId: event.band.id, draft };
}
