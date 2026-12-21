"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ACTIVE_BAND_COOKIE, switchBandTarget } from "@ensamble/shared";

/** Cambia la agrupación activa y abre un evento suyo (reglas 2.5). Simulado con una cookie hasta que exista la sesión real. */
export async function switchBandAndOpenEvent(bandId: string, eventId: string) {
  const ids = switchBandTarget.parse({ bandId, eventId });
  (await cookies()).set(ACTIVE_BAND_COOKIE, ids.bandId, { path: "/", httpOnly: true, sameSite: "lax" });
  redirect(`/events/${encodeURIComponent(ids.eventId)}`);
}
