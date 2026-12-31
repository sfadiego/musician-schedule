// Simulado: los eventos capturados viven en la memoria del servidor hasta reiniciarlo.
// Sus tarjetas se agregan a las mismas listas de prueba que leen la Agenda e Inicio.
import { depositStatus, eventAmounts, eventSpan, eventStatus, spansOverlap, zonedInstant, zonedIso } from "@ensamble/shared";
import type { BandPricing, BandRef, Cancellation, EventClash, EventDraft, EventRecord, EventSummary, Span } from "@ensamble/shared";
import { dayKey } from "@/lib/calendar";
import { eventMusiciansMock, eventsMock, nextEventsMock } from "../mock";
import { mockEventData } from "./event-data-mock";

export type StoredDraft = { bandId: string; draft: EventDraft };

const saved = new Map<string, EventDraft>();
/** La cuota con la que se publicó cada evento */
const fees = new Map<string, number>();
const cancellations = new Map<string, Cancellation>();

type Schedule = Pick<EventDraft, "date" | "arrival" | "start" | "hours">;

/** Cuándo ocupa un borrador a sus músicos; `undefined` si todavía no tiene el horario completo */
function draftSpan({ date, arrival, start, hours }: Schedule, timeZone: string): Span | undefined {
  return arrival && start && hours ? eventSpan({ date, arrival, start, hours }, timeZone) : undefined;
}

function spanOf(event: EventSummary): Span | undefined {
  const stored = saved.get(event.id);
  // Los de prueba no tienen hora de llegada: ocupan desde su inicio
  return stored ? draftSpan(stored, event.band.timeZone) : { from: Date.parse(event.startsAt), to: Date.parse(event.endsAt) };
}

/** Los demás eventos, de cualquier agrupación, que se enciman con ese horario (reglas 1.5) */
function overlapping(span: Span, excludeId?: string): EventSummary[] {
  return eventsMock.filter((event) => {
    if (event.id === excludeId || event.status === eventStatus.enum.cancelled) return false;
    const other = spanOf(event);
    return !!other && spansOverlap(span, other);
  });
}

/** Músicos que ya tienen otro evento en ese horario */
export function busyMusicians(schedule: Schedule, timeZone: string, excludeId?: string): string[] {
  const span = draftSpan(schedule, timeZone);
  if (!span) return [];
  return [...new Set(overlapping(span, excludeId).flatMap((event) => eventMusiciansMock[event.id] ?? []))];
}

/** Con qué eventos choca este, y por cuáles músicos */
function clashesOf(summary: EventSummary, data: EventDraft): EventClash[] {
  const span = spanOf(summary);
  if (!span || summary.status === eventStatus.enum.cancelled) return [];
  return overlapping(span, summary.id).flatMap((other) => {
    const theirs = eventMusiciansMock[other.id] ?? [];
    const musicians = data.musicians.filter((musician) => theirs.includes(musician.id)).map((musician) => musician.name);
    return musicians.length ? [{ id: other.id, type: other.type, bandName: other.band.name, startsAt: other.startsAt, timeZone: other.band.timeZone, musicians }] : [];
  });
}

export function summaryOf(id: string, draft: EventDraft, band: BandRef, pricing: BandPricing | undefined): EventSummary {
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
  saved.set(id, { ...draft, id });
  eventMusiciansMock[id] = draft.musicians.map((musician) => musician.id);
  upsert(eventsMock, summary);
  upsert(nextEventsMock, summary);
  return id;
}

/** Un evento con todo lo capturado; los de prueba lo completan con datos inventados */
export async function findEvent(id: string): Promise<EventRecord | undefined> {
  const summary = eventsMock.find((item) => item.id === id);
  if (!summary) return undefined;
  const data = saved.get(id) ?? (await mockEventData(summary));
  return structuredClone({ summary, data, managementFeeCents: fees.get(id), cancellation: cancellations.get(id), clashes: clashesOf(summary, data) });
}

/** Guarda los cambios de un evento que ya está en las listas */
export function updateEvent({ summary, data, managementFeeCents, cancellation }: EventRecord) {
  // Al cancelarlo deja de ocupar a sus músicos: los que chocaban con él se revisan después
  const freed = cancellation ? overlappingWith(summary.id) : [];
  if (cancellation) cancellations.set(summary.id, cancellation);
  saved.set(summary.id, data);
  if (managementFeeCents !== undefined) fees.set(summary.id, managementFeeCents);
  eventMusiciansMock[summary.id] = data.musicians.map((musician) => musician.id);
  replace(summary);
  freed.forEach(refreshClash);
}

function replace(summary: EventSummary) {
  for (const list of [eventsMock, nextEventsMock]) {
    const index = list.findIndex((event) => event.id === summary.id);
    if (index >= 0) list[index] = summary;
  }
}

/** Los que hoy se enciman con ese evento */
function overlappingWith(id: string): string[] {
  const event = eventsMock.find((item) => item.id === id);
  const span = event && spanOf(event);
  return span ? overlapping(span, id).map((other) => other.id) : [];
}

/** Vuelve a marcar si un evento choca: comparte músicos con otro a la misma hora */
function refreshClash(id: string) {
  const event = eventsMock.find((item) => item.id === id);
  const span = event && spanOf(event);
  if (!event || !span) return;
  const mine = eventMusiciansMock[id] ?? [];
  const hasClash = overlapping(span, id).some((other) => (eventMusiciansMock[other.id] ?? []).some((musician) => mine.includes(musician)));
  replace({ ...event, hasClash });
}

/** Lo quita de todas las listas. Con el servidor será un borrado lógico: no se eliminan registros. */
export function removeEvent(id: string) {
  const freed = overlappingWith(id);
  for (const list of [eventsMock, nextEventsMock]) {
    const index = list.findIndex((event) => event.id === id);
    if (index >= 0) list.splice(index, 1);
  }
  saved.delete(id);
  fees.delete(id);
  cancellations.delete(id);
  delete eventMusiciansMock[id];
  freed.forEach(refreshClash);
}
