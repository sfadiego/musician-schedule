import type { EventDraft } from "@ensamble/shared";
import { getAdminBands, getBandSettings, getLineup } from "@/features/bands/api";
import { getMusicians, searchInstruments } from "@/features/musicians/api";
import { dayKey } from "@/lib/calendar";
import { getBands } from "./api";
import { getClients } from "./clients-api";
import { getEventTypes } from "./event-types-api";
import type { EventFormData } from "./hooks/use-event-form";

/** Todo lo que necesita el formulario de un evento de la agrupación abierta, en el alta o al editar. */
export async function loadEventFormData(bandId: string, draft?: EventDraft): Promise<EventFormData> {
  const [settings, musicians, clients, bands, instruments, eventTypes, adminBands] = await Promise.all([getBandSettings(bandId), getMusicians(bandId), getClients(bandId), getBands(), searchInstruments(""), getEventTypes(bandId), getAdminBands()]);
  const lineups = Object.fromEntries(await Promise.all(settings.formats.map(async (format) => [format, await getLineup(format)])));
  const today = dayKey(new Date(), bands.find((band) => band.id === bandId)?.timeZone ?? "America/Mexico_City");
  return { bandId, adminBands, today, settings, clients, eventTypes, musicians, instruments, lineups, draft };
}
