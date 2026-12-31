import { z } from "zod";
import { eventAmounts, eventDraftSchema, missingToPublish, suggestedDepositCents, type EventDraft } from "./event-draft";
import { cancellationSchema } from "./event-removal";
import { agendaStatus, currentStatusOf, eventSummary, type EventSummary } from "./events";
import type { BandPricing, MessageVariable } from "./settings";
import { depositStatus, eventStatus, type DepositStatus } from "./statuses";

/** Otro evento que se encima y comparte músicos (reglas 1.5) */
export const eventClashSchema = z.object({
  id: z.string(),
  type: z.string(),
  bandName: z.string(),
  startsAt: z.string(),
  timeZone: z.string(),
  musicians: z.array(z.string()),
});
export type EventClash = z.infer<typeof eventClashSchema>;

/** Un evento guardado: lo que muestra su tarjeta y lo que se capturó */
export const eventRecordSchema = z.object({
  summary: eventSummary,
  data: eventDraftSchema,
  /** La cuota con la que se publicó */
  managementFeeCents: z.number().int().optional(),
  /** Solo en un cancelado */
  cancellation: cancellationSchema.optional(),
  /** Se calcula al consultar; no se guarda */
  clashes: z.array(eventClashSchema).optional(),
});
export type EventRecord = z.infer<typeof eventRecordSchema>;

/** Por finalizar, realizado y cancelado ya no se editan (reglas 1.2) */
export function canEditEvent(event: Pick<EventSummary, "status" | "endsAt">, now: Date): boolean {
  const locked: string[] = [agendaStatus.enum.to_close, eventStatus.enum.completed, eventStatus.enum.cancelled];
  return !locked.includes(currentStatusOf(event, now));
}

/** Lo que falta por cobrar: el anticipo solo se descuenta si ya se pagó (reglas 1.4) */
export function balanceCents(priceCents: number, depositCents: number, deposit: DepositStatus): number {
  return priceCents - (deposit === depositStatus.enum.paid ? depositCents : 0);
}

/** Cómo queda un borrador al publicarlo, con precio y anticipo fijos; `null` si todavía le falta algo */
export function publishEvent(data: EventDraft, pricing: BandPricing, today: string) {
  if (missingToPublish(data, pricing, today).length) return null;
  const { priceCents, depositCents = 0 } = eventAmounts(data, pricing);
  const paid = data.depositPaid && depositCents > 0;
  return {
    data: { ...data, priceCents, depositCents, depositPaid: paid },
    status: paid ? eventStatus.enum.confirmed : eventStatus.enum.held,
    depositStatus: paid ? depositStatus.enum.paid : depositCents ? depositStatus.enum.pending : depositStatus.enum.not_required,
  };
}

type Charge = { status: EventSummary["status"]; trusted: boolean; priceCents: number; depositCents: number };

/** Efectos de cambiar el anticipo de un evento publicado (reglas 1.4); `null` si no se permite */
export function applyDeposit({ status, trusted, priceCents, depositCents }: Charge, next: DepositStatus) {
  const { held, confirmed } = eventStatus.enum;
  if (next === depositStatus.enum.not_required) return trusted ? { status, depositStatus: next, depositCents: 0, depositPaid: false } : null;
  // Sin monto pactado se sugiere el 20 %
  const amount = depositCents || suggestedDepositCents(priceCents, false);
  const paid = next === depositStatus.enum.paid;
  return {
    status: paid && status === held ? confirmed : !paid && !trusted && status === confirmed ? held : status,
    depositStatus: next,
    depositCents: amount,
    depositPaid: paid,
  };
}

/** Un cliente de confianza puede apartar sin anticipo: ese evento se confirma a mano (reglas 1.2) */
export function canConfirm(event: Pick<EventSummary, "status" | "isDraft">, trusted: boolean): boolean {
  return !event.isDraft && trusted && event.status === eventStatus.enum.held;
}

/** Lo que llena las variables de un mensaje de WhatsApp: nunca precio ni pagos (reglas 1.6) */
export function eventMessageValues(data: EventDraft, date: string, recipient = ""): Record<MessageVariable, string> {
  return {
    tipo: data.type || "Evento",
    fecha: date,
    lugar: data.place,
    llegada: data.arrival,
    inicio: data.start,
    horas: String(data.hours ?? ""),
    ropa: data.clothes || "por definir",
    musicos: data.musicians.map((item) => item.name).join(", "),
    nombre: recipient,
  };
}

/** La fecha contra la que se valida una edición: la que ya tenía no da error aunque haya pasado */
export const editingToday = (original: string, next: string, today: string) => (next === original && original < today ? original : today);

/** Al editar el cobro: monto 0 pasa a "no necesario" y, desde ahí, un monto pasa a "pendiente" (reglas 1.4) */
export function depositStatusAfterEdit(current: DepositStatus, depositCents: number): DepositStatus {
  if (!depositCents) return depositStatus.enum.not_required;
  return current === depositStatus.enum.not_required ? depositStatus.enum.pending : current;
}

/** Cómo queda un evento publicado al guardar una sección; `null` si le faltaría algo (reglas 2.7) */
export function editPublished(event: EventRecord, data: EventDraft, pricing: BandPricing, today: string) {
  const reference = editingToday(event.data.date, data.date, today);
  if (missingToPublish(data, pricing, reference).length) return null;
  const { priceCents, depositCents = 0 } = eventAmounts(data, pricing);
  const { status, depositStatus: before } = event.summary;
  const deposit = depositStatusAfterEdit(before, depositCents);
  // Sin confianza y con el anticipo otra vez pendiente, deja de estar confirmado
  const reopened = deposit === depositStatus.enum.pending && before !== deposit && !data.trusted && status === eventStatus.enum.confirmed;
  return {
    data: { ...data, priceCents, depositCents, depositPaid: deposit === depositStatus.enum.paid },
    status: reopened ? eventStatus.enum.held : status,
    depositStatus: deposit,
  };
}

/** Lo que se edita de una vez desde el detalle */
export const eventSection = z.enum(["data", "charge", "musicians"]);
export type EventSection = z.infer<typeof eventSection>;
