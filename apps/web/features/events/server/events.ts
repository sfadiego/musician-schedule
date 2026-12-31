"use server";

import { revalidatePath } from "next/cache";
import { applyDeposit, bandPricingSchema, canConfirm, canDelete, cancelEvent, canEditEvent, depositStatus, editingToday, editPublished, eventDraftSchema, eventStatus, managementFeeSchema, newEventDraftSchema, publishEvent } from "@ensamble/shared";
import type { BandPricing, CancellationInput, DepositStatus, EventDraft, EventRecord } from "@ensamble/shared";
import { dayKey } from "@/lib/calendar";
import { adminBand } from "./admin-band";
import { findEvent, removeEvent, storeDraft, summaryOf, updateEvent } from "./event-store";

const idSchema = eventDraftSchema.shape.id.unwrap();

/** El evento, solo para quien administra su agrupación */
export async function getEvent(id: string): Promise<EventRecord | null> {
  const event = await findEvent(idSchema.parse(id));
  if (!event) return null;
  await adminBand(event.summary.band.id);
  return event;
}

async function requireEvent(id: string): Promise<EventRecord> {
  const event = await getEvent(id);
  if (!event) throw new Error("No encontramos el evento");
  return event;
}

async function store(event: EventRecord): Promise<EventRecord> {
  updateEvent(event);
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  // Se vuelve a leer: al cambiar músicos u horario cambian los choques
  return requireEvent(event.summary.id);
}

/** `pricing` y la cuota vienen del navegador mientras la configuración sea simulada */
export async function publish(id: string, pricing: BandPricing, managementFeeCents: number): Promise<EventRecord> {
  const { summary, data } = await requireEvent(id);
  if (!summary.isDraft) throw new Error("Ya está publicado");
  const published = publishEvent(data, bandPricingSchema.parse(pricing), dayKey(new Date(), summary.band.timeZone));
  if (!published) throw new Error("Faltan datos para publicar");
  return store({
    summary: { ...summary, isDraft: false, status: published.status, depositStatus: published.depositStatus },
    data: published.data,
    managementFeeCents: managementFeeSchema.parse(managementFeeCents),
  });
}

export async function setDeposit(id: string, next: DepositStatus): Promise<EventRecord> {
  const event = await requireEvent(id);
  const { summary, data } = event;
  if (summary.isDraft || !canEditEvent(summary, new Date())) throw new Error("El anticipo ya no se puede cambiar");
  const { priceCents = 0, depositCents = 0, trusted } = data;
  const change = applyDeposit({ status: summary.status, trusted, priceCents, depositCents }, depositStatus.parse(next));
  if (!change) throw new Error("Solo un cliente de confianza puede quedar sin anticipo");
  return store({
    ...event,
    summary: { ...summary, status: change.status, depositStatus: change.depositStatus },
    data: { ...data, depositCents: change.depositCents, depositPaid: change.depositPaid },
  });
}

export async function confirmEvent(id: string): Promise<EventRecord> {
  const event = await requireEvent(id);
  if (!canConfirm(event.summary, event.data.trusted) || !canEditEvent(event.summary, new Date())) throw new Error("No se puede confirmar");
  return store({ ...event, summary: { ...event.summary, status: eventStatus.enum.confirmed } });
}

/** Guarda lo editado en una sección, en un borrador o en un publicado */
export async function updateSection(id: string, input: EventDraft, pricing: BandPricing): Promise<EventRecord> {
  const event = await requireEvent(id);
  const { summary } = event;
  if (!canEditEvent(summary, new Date())) throw new Error("Este evento ya no se edita");
  const config = bandPricingSchema.parse(pricing);
  const today = dayKey(new Date(), summary.band.timeZone);
  const data = { ...eventDraftSchema.parse(input), id: summary.id };

  if (summary.isDraft) {
    storeDraft(newEventDraftSchema(editingToday(event.data.date, data.date, today)).parse(data), summary.band, config);
    revalidatePath("/calendar");
    revalidatePath("/dashboard");
    return requireEvent(id);
  }
  const edited = editPublished(event, data, config, today);
  if (!edited) throw new Error("Faltan datos de un evento publicado");
  const next = newEventDraftSchema(editingToday(event.data.date, data.date, today)).parse(edited.data);
  return store({ ...event, data: next, summary: { ...summaryOf(summary.id, next, summary.band, config), isDraft: false, status: edited.status, depositStatus: edited.depositStatus } });
}

export async function cancel(id: string, input: CancellationInput): Promise<EventRecord> {
  const cancelled = cancelEvent(await requireEvent(id), input);
  if (!cancelled) throw new Error("Este evento no se puede cancelar");
  return store(cancelled);
}

export async function remove(id: string): Promise<void> {
  const { summary, data } = await requireEvent(id);
  if (!canDelete(summary, data)) throw new Error("Este evento tiene dinero registrado o ya se realizó: no se borra");
  removeEvent(summary.id);
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
}
