"use server";

import { revalidatePath } from "next/cache";
import { bandPricingSchema, eventDraftSchema, newEventDraftSchema } from "@ensamble/shared";
import type { BandPricing, EventDraft } from "@ensamble/shared";
import { dayKey } from "@/lib/calendar";
import { adminBand } from "./admin-band";
import { busyMusicians, findEvent, storeDraft, type StoredDraft } from "./event-store";

/**
 * Crea o actualiza un borrador. `pricing` es la configuración de cobro, que mientras sea simulada
 * vive en el navegador; con el servidor real se leerá de la base.
 */
export async function saveDraft(bandId: string, input: EventDraft, pricing?: BandPricing): Promise<{ id: string }> {
  const band = await adminBand(bandId);
  const draft = newEventDraftSchema(dayKey(new Date(), band.timeZone)).parse(input);
  const id = storeDraft(draft, band, bandPricingSchema.safeParse(pricing).data);
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  return { id };
}

/** Solo los que siguen en borrador se continúan en el alta */
export async function getDraft(id: string): Promise<StoredDraft | null> {
  const stored = await findEvent(eventDraftSchema.shape.id.unwrap().parse(id));
  if (!stored?.summary.isDraft) return null;
  const bandId = stored.summary.band.id;
  await adminBand(bandId);
  return { bandId, draft: stored.data };
}

const scheduleSchema = eventDraftSchema.pick({ date: true, arrival: true, start: true, hours: true });

/** Quiénes ya están ocupados a esa hora. No dice en qué: de otra agrupación no se muestran detalles. */
export async function getBusyMusicians(bandId: string, schedule: Pick<EventDraft, "date" | "arrival" | "start" | "hours">, excludeId?: string): Promise<string[]> {
  const band = await adminBand(bandId);
  return busyMusicians(scheduleSchema.parse(schedule), band.timeZone, excludeId);
}
