"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACTIVE_BAND_COOKIE, switchBandTarget } from "@ensamble/shared";

/** Cambia la agrupación activa y abre un evento suyo (reglas 2.5). Simulado con una cookie hasta que exista la sesión real. */
/** Cambia la agrupación activa sin salir de la pantalla (Perfil, reglas 2.9). */
export async function switchBand(bandId: string) {
  const id = switchBandTarget.shape.bandId.parse(bandId);
  await setActiveBand(id);
}

async function setActiveBand(bandId: string) {
  (await cookies()).set(ACTIVE_BAND_COOKIE, bandId, { path: "/", httpOnly: true, sameSite: "lax" });
}

export async function switchBandAndOpenEvent(bandId: string, eventId: string) {
  const ids = switchBandTarget.parse({ bandId, eventId });
  await setActiveBand(ids.bandId);
  redirect(`/events/${encodeURIComponent(ids.eventId)}`);
}
