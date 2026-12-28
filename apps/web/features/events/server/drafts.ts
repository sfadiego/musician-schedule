"use server";

import { revalidatePath } from "next/cache";
import { bandPricingSchema, eventDraftSchema, newEventDraftSchema, role } from "@ensamble/shared";
import type { BandPricing, BandRef, EventDraft } from "@ensamble/shared";
import { dayKey, monthOf } from "@/lib/calendar";
import { getSession } from "@/server/auth/session";
import { getBands } from "../api";
import { busyMusicians, findDraft, storeDraft, type StoredDraft } from "./draft-store";

/** La agrupación, solo si quien pide la administra */
async function adminBand(bandId: string): Promise<BandRef> {
  const session = await getSession();
  if (session.role !== role.enum.admin) throw new Error("No autorizado");
  const known = (await getBands()).find((band) => band.id === bandId);
  if (known) return known;
  // Las creadas en la app simulada solo se conocen mientras están abiertas
  if (bandId === session.activeBandId) return { id: bandId, name: session.bandName, timeZone: "America/Mexico_City" };
  throw new Error("No autorizado");
}

/**
 * Crea o actualiza un borrador. `pricing` es la configuración de cobro, que mientras sea simulada
 * vive en el navegador; con el servidor real se leerá de la base.
 */
export async function saveDraft(bandId: string, input: EventDraft, pricing?: BandPricing): Promise<{ id: string; month: string }> {
  const band = await adminBand(bandId);
  const draft = newEventDraftSchema(dayKey(new Date(), band.timeZone)).parse(input);
  const id = storeDraft(draft, band, bandPricingSchema.safeParse(pricing).data);
  revalidatePath("/calendar");
  revalidatePath("/dashboard");
  return { id, month: monthOf(draft.date) };
}

export async function getDraft(id: string): Promise<StoredDraft | null> {
  const stored = findDraft(eventDraftSchema.shape.id.unwrap().parse(id));
  if (!stored) return null;
  await adminBand(stored.bandId);
  return stored;
}

const scheduleSchema = eventDraftSchema.pick({ date: true, arrival: true, start: true, hours: true });

/** Quiénes ya están ocupados a esa hora. No dice en qué: de otra agrupación no se muestran detalles. */
export async function getBusyMusicians(bandId: string, schedule: Pick<EventDraft, "date" | "arrival" | "start" | "hours">, excludeId?: string): Promise<string[]> {
  const band = await adminBand(bandId);
  return busyMusicians(scheduleSchema.parse(schedule), band.timeZone, excludeId);
}
