import { z } from "zod";
import { personFields } from "./auth";
import { musicianPaySchema, payMode, type Musician, type MusicianPay } from "./musicians";
import { bandFormat, bandPricingSchema, pricingMode, type BandPricing, type BandSettings } from "./settings";
import { zonedInstant } from "./time-zone";

// Alta de evento (reglas 2.6). El dinero va en centavos.

const HOUR = 3_600_000;
const DEPOSIT_RATE = 0.2;

const amount = z.number().int().min(0).optional();
const time = z.union([z.iso.time({ precision: -1 }), z.literal("")]);

/** Un músico marcado, con su sueldo copiado al evento */
export const eventMusicianSchema = z.object({
  id: z.string(),
  name: z.string(),
  instrument: z.string(),
  pay: musicianPaySchema,
  /** El de planta al que cubre como suplente */
  covers: z.string().optional(),
});
export type EventMusician = z.infer<typeof eventMusicianSchema>;

/** Un borrador: solo la fecha es obligatoria. Precio y anticipo van solo si se escribieron a mano. */
export const eventDraftSchema = z.object({
  id: z.string().optional(),
  date: z.iso.date("Elige la fecha"),
  type: z.string().trim(),
  client: z.string().trim(),
  trusted: z.boolean(),
  needsInvoice: z.boolean(),
  arrival: time,
  start: time,
  place: z.string().trim(),
  format: bandFormat.optional(),
  clothes: z.string(),
  hours: z.number().positive().multipleOf(0.5).optional(),
  priceCents: amount,
  depositCents: amount,
  depositPaid: z.boolean(),
  logisticsCents: z.number().int().min(0),
  otherCents: z.number().int().min(0),
  /** Puestos por instrumento de este evento */
  positions: z.record(z.string(), z.number().int().min(0)),
  musicians: z.array(eventMusicianSchema),
});
export type EventDraft = z.infer<typeof eventDraftSchema>;

/** Un cliente de la agrupación. La confianza la marca el administrador. */
export const clientSchema = z.object({ id: z.string(), name: z.string(), phone: z.string(), trusted: z.boolean() });
export type Client = z.infer<typeof clientSchema>;

export const newClientSchema = z.object({ name: personFields.name, phone: personFields.phone });
export type NewClient = z.infer<typeof newClientSchema>;

/** Lo más que puede haber entre la llegada y el inicio */
export const MAX_ARRIVAL_HOURS = 6;

/** El inicio no puede quedar antes de la llegada ni más de 6 horas después; puede pasar de la medianoche */
export function isScheduleValid(arrival: string, start: string): boolean {
  const minutes = (value: string) => Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
  return (minutes(start) - minutes(arrival) + 24 * 60) % (24 * 60) <= MAX_ARRIVAL_HOURS * 60;
}

/** Con `today` (AAAA-MM-DD, en la zona de la agrupación): no se admiten fechas pasadas */
export const newEventDraftSchema = (today: string) =>
  eventDraftSchema
    .refine((draft) => draft.date >= today, { path: ["date"], message: "La fecha ya pasó" })
    .refine(({ arrival, start }) => !arrival || !start || isScheduleValid(arrival, start), {
      path: ["start"],
      message: `El inicio debe ser a lo más ${MAX_ARRIVAL_HOURS} horas después de la llegada`,
    });

const toPeso = (cents: number) => Math.round(cents / 100) * 100;

/** Por hora, horas por precio; por evento, el precio configurado */
export function contractedPriceCents({ mode, hourPriceCents, eventPriceCents }: BandPricing, hours: number | undefined): number | undefined {
  if (mode === pricingMode.enum.event) return eventPriceCents;
  return hourPriceCents !== undefined && hours ? toPeso(hourPriceCents * hours) : undefined;
}

export const suggestedDepositCents = (priceCents: number, trusted: boolean) => (trusted ? 0 : toPeso(priceCents * DEPOSIT_RATE));

/** Lo que vale el evento: lo escrito a mano o, si no, lo calculado */
export function eventAmounts(draft: Pick<EventDraft, "hours" | "priceCents" | "depositCents" | "trusted">, pricing: BandPricing) {
  const priceCents = draft.priceCents ?? contractedPriceCents(pricing, draft.hours);
  const depositCents = draft.depositCents ?? (priceCents === undefined ? undefined : suggestedDepositCents(priceCents, draft.trusted));
  return { priceCents, depositCents };
}

/** No mayor al precio, y mayor que 0 si el cliente no es de confianza */
export function isDepositValid(priceCents: number, depositCents: number, trusted: boolean): boolean {
  return priceCents > 0 && depositCents <= priceCents && (trusted || depositCents > 0);
}

export function salaryCents({ mode, rateCents }: MusicianPay, hours: number): number {
  return mode === payMode.enum.hour ? toPeso(rateCents * hours) : rateCents;
}

type Breakdown = { priceCents: number; hours: number; musicians: Pick<EventMusician, "pay">[]; managementFeeCents: number; logisticsCents: number; otherCents: number };

/** Desglose interno: lo que queda del precio va a la caja y puede ser negativo */
export function breakdown({ priceCents, hours, musicians, managementFeeCents, logisticsCents, otherCents }: Breakdown) {
  const salariesCents = musicians.reduce((total, { pay }) => total + salaryCents(pay, hours), 0);
  return { salariesCents, remainingCents: priceCents - salariesCents - managementFeeCents - logisticsCents - otherCents };
}

/** Un evento ocupa desde la llegada hasta el inicio más las horas contratadas (reglas 1.5) */
export type Span = { from: number; to: number };

/** Inicio y fin del evento. La fecha es la de llegada: un inicio con hora menor es del día siguiente. */
export function eventSpan({ date, arrival, start, hours }: { date: string; arrival: string; start: string; hours: number }, timeZone: string) {
  const arrives = zonedInstant(date, arrival, timeZone);
  const nextDay = start < arrival ? new Date(Date.parse(`${date}T00:00:00Z`) + 24 * HOUR).toISOString().slice(0, 10) : date;
  const starts = zonedInstant(nextDay, start, timeZone);
  return { from: arrives, startsAt: starts, to: starts + hours * HOUR };
}

export const spansOverlap = (a: Span, b: Span) => a.from < b.to && b.from < a.to;

export const publishField = z.enum(["client", "date", "place", "schedule", "hours", "price", "deposit", "musicians"]);
export type PublishField = z.infer<typeof publishField>;

/** Lo que falta para poder publicar; el borrador no lo exige */
export function missingToPublish(draft: EventDraft, pricing: BandPricing, today: string): PublishField[] {
  const { priceCents, depositCents } = eventAmounts(draft, pricing);
  const ready: Record<PublishField, boolean> = {
    client: draft.client.trim() !== "",
    date: draft.date >= today,
    place: draft.place.trim() !== "",
    schedule: draft.arrival !== "" && draft.start !== "" && isScheduleValid(draft.arrival, draft.start),
    hours: !!draft.hours,
    price: !!priceCents,
    deposit: priceCents !== undefined && depositCents !== undefined && isDepositValid(priceCents, depositCents, draft.trusted),
    musicians: draft.musicians.length > 0,
  };
  return publishField.options.filter((field) => !ready[field]);
}

const countOf = (taken: string[], instrument: string) => taken.filter((item) => item === instrument).length;

/** `taken`: el instrumento de cada puesto ocupado. Sin puestos definidos (formato "Otro") no hay límite. */
export function isPositionFull(positions: EventDraft["positions"], taken: string[], instrument: string): boolean {
  return Object.keys(positions).length > 0 && countOf(taken, instrument) >= (positions[instrument] ?? 0);
}

/** En cuál toca: el principal si cabe; si no, el primero suyo con lugar. `undefined`: no cabe en ninguno. */
export function freeInstrument(positions: EventDraft["positions"], taken: string[], instruments: string[]): string | undefined {
  return instruments.find((instrument) => !isPositionFull(positions, taken, instrument));
}

/** Si sirve para algún puesto de este evento. Sin puestos definidos, cualquiera sirve. */
export function playsInPositions(positions: EventDraft["positions"], instruments: string[]): boolean {
  return !Object.keys(positions).length || instruments.some((instrument) => (positions[instrument] ?? 0) > 0);
}

/**
 * Los puestos al desmarcar: se retira el que se agregó para alguien cuyo instrumento no está en el formato.
 * Sin alineación en el formato ("Otro") no se toca nada.
 */
export function releasePositions(positions: EventDraft["positions"], lineup: Record<string, number>, freed: string[]): EventDraft["positions"] {
  const next = { ...positions };
  if (!Object.keys(lineup).length) return next;
  for (const instrument of freed) {
    if (instrument in lineup || !(instrument in next)) continue;
    if (next[instrument] > 1) next[instrument] -= 1;
    else delete next[instrument];
  }
  return next;
}

/** Cuánto va de cada puesto. Incluye los instrumentos que ya no tienen puesto pero sí músicos marcados. */
export function lineupProgress(positions: EventDraft["positions"], taken: string[]) {
  // Sin puestos definidos no hay nada que contar
  const instruments = Object.keys(positions).length ? [...new Set([...Object.keys(positions), ...taken])] : [];
  const rows = instruments.map((instrument) => ({ instrument, taken: countOf(taken, instrument), total: positions[instrument] ?? 0 }));
  const sum = (count: (row: (typeof rows)[number]) => number) => rows.reduce((total, row) => total + count(row), 0);
  const total = sum((row) => row.total);
  const missing = sum((row) => Math.max(0, row.total - row.taken));
  return { rows, total, filled: total - missing, missing, extra: sum((row) => Math.max(0, row.taken - row.total)) };
}

/** Los puestos de su formato que se quitaron solo para este evento */
export function removedPositions(lineup: Record<string, number>, positions: EventDraft["positions"]) {
  return Object.entries(lineup)
    .map(([instrument, count]) => ({ instrument, count: count - (positions[instrument] ?? 0) }))
    .filter((position) => position.count > 0);
}

export const setupStep = z.enum(["format", "pricing", "rates", "regulars"]);
export type SetupStep = z.infer<typeof setupStep>;

/** Lo que hay que configurar antes de dar de alta un evento (reglas 2.6) */
export function missingSetup({ formats, pricing }: BandSettings, musicians: Musician[]): SetupStep[] {
  const ready: Record<SetupStep, boolean> = {
    format: formats.length > 0,
    pricing: bandPricingSchema.safeParse(pricing).success,
    rates: musicians.length > 0 && musicians.every((musician) => musician.pay.rateCents > 0),
    regulars: musicians.some((musician) => musician.isRegular),
  };
  return setupStep.options.filter((step) => !ready[step]);
}
