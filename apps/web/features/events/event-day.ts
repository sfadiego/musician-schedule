import type { EventSummary } from "@ensamble/shared";
import { dayKey } from "@/lib/calendar";

/** El día al que pertenece un evento: el de llegada, en la zona de su agrupación. */
export const eventDay = ({ day, startsAt, band }: Pick<EventSummary, "day" | "startsAt" | "band">) => day ?? dayKey(startsAt, band.timeZone);
