"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACTIVE_BAND_COOKIE, NEW_BAND_NAME_COOKIE, NEW_BAND_PREFIX, requiredText, switchBandTarget } from "@ensamble/shared";

/** Cambia la agrupación activa sin salir de la pantalla (Perfil, reglas 2.9). `newName`: solo para las creadas en la app. */
export async function switchBand(bandId: string, newName?: string) {
  const id = switchBandTarget.shape.bandId.parse(bandId);
  if (id.startsWith(NEW_BAND_PREFIX) && newName) {
    (await cookies()).set(NEW_BAND_NAME_COOKIE, requiredText("Falta el nombre").parse(newName), { path: "/", httpOnly: true, sameSite: "lax" });
  }
  await setActiveBand(id);
}

async function setActiveBand(bandId: string) {
  (await cookies()).set(ACTIVE_BAND_COOKIE, bandId, { path: "/", httpOnly: true, sameSite: "lax" });
}

/** Cambia la agrupación activa y abre un evento suyo (reglas 2.5). Simulado con una cookie hasta que exista la sesión real. */
export async function switchBandAndOpenEvent(bandId: string, eventId: string) {
  const ids = switchBandTarget.parse({ bandId, eventId });
  await setActiveBand(ids.bandId);
  redirect(`/events/${encodeURIComponent(ids.eventId)}`);
}
