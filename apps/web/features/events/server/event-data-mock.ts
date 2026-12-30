// Datos inventados de los eventos de ejemplo: completan lo que no dice su tarjeta.
import { bandFormat, depositStatus, suggestedDepositCents } from "@ensamble/shared";
import type { EventDraft, EventSummary } from "@ensamble/shared";
import { getLineup } from "@/features/bands/api";
import { getMusicians } from "@/features/musicians/api";
import { formatTime } from "@/lib/format";
import { eventDay } from "../event-day";
import { eventMusiciansMock } from "../mock";

const HOUR = 3_600_000;
const clients = ["Familia Ríos", "Laura Méndez", "Hotel Real", "Jorge Salas", "Comité de la colonia", "Paty Guerrero"];
const bandDefaults: Record<string, { format: EventDraft["format"]; hourPriceCents: number; past: string[] }> = {
  "band-1": { format: bandFormat.enum.versatile, hourPriceCents: 700_000, past: ["m-ana", "m-diego", "m-luis", "m-marco", "m-pepe"] },
  "band-2": { format: bandFormat.enum.norteno, hourPriceCents: 250_000, past: ["m-diego", "m-toño"] },
};

export async function mockEventData(event: EventSummary): Promise<EventDraft> {
  const { format, hourPriceCents, past } = bandDefaults[event.band.id] ?? bandDefaults["band-1"];
  const [musicians, positions] = await Promise.all([getMusicians(event.band.id), getLineup(format ?? bandFormat.enum.other)]);
  const hours = (Date.parse(event.endsAt) - Date.parse(event.startsAt)) / HOUR;
  const trusted = event.depositStatus === depositStatus.enum.not_required;
  const priceCents = Math.round(hours * hourPriceCents);
  // Los próximos están en `eventMusiciansMock`, que es lo que dice quién está ocupado
  const ids = eventMusiciansMock[event.id] ?? (Date.parse(event.endsAt) < Date.now() ? past : []);
  const taken: string[] = [];

  return {
    id: event.id,
    date: eventDay(event),
    type: event.type,
    client: clients[Number(event.id) % clients.length],
    trusted,
    needsInvoice: Number(event.id) % 4 === 0,
    arrival: formatTime(new Date(Date.parse(event.startsAt) - HOUR).toISOString(), event.band.timeZone),
    start: formatTime(event.startsAt, event.band.timeZone),
    place: event.place,
    format,
    clothes: "Pantalón negro y camisa blanca",
    hours,
    priceCents,
    depositCents: suggestedDepositCents(priceCents, trusted),
    depositPaid: event.depositStatus === depositStatus.enum.paid,
    logisticsCents: 80_000,
    otherCents: 0,
    positions,
    musicians: musicians
      .filter((musician) => ids.includes(musician.id))
      .map(({ id, name, instruments, pay }) => {
        const instrument = instruments.find((item) => (positions[item] ?? 0) > taken.filter((used) => used === item).length) ?? instruments[0];
        taken.push(instrument);
        return { id, name, instrument, pay };
      }),
  };
}
