// Datos inventados. Hoy de referencia: 2026-12-17.
import { depositStatus, eventStatus, type BandRef, type DashboardSummary, type EventSummary } from "@ensamble/shared";

export const bandsMock: BandRef[] = [
  { id: "band-1", name: "Grupo versátil", timeZone: "America/Mexico_City" },
  // Otra zona, para comprobar que cada evento se muestra en la de su agrupación
  { id: "band-2", name: "Los Norteños del Valle", timeZone: "America/Tijuana" },
];

const [versatile, norteños] = bandsMock;
const status = eventStatus.enum;
const deposit = depositStatus.enum;

function event(
  id: string,
  type: string,
  band: BandRef,
  startsAt: string,
  endsAt: string,
  place: string,
  state: EventSummary["status"],
  depositState: EventSummary["depositStatus"],
  flags: Partial<Pick<EventSummary, "isDraft" | "hasClash">> = {},
): EventSummary {
  return { id, type, band, startsAt, endsAt, place, status: state, depositStatus: depositState, isDraft: false, hasClash: false, ...flags };
}

const wedding = event("1", "Boda", versatile, "2026-12-19T19:00:00-06:00", "2026-12-20T02:00:00-06:00", "Salón Los Arcos", status.confirmed, deposit.paid);
const posada = event("2", "Posada", versatile, "2026-12-21T20:00:00-06:00", "2026-12-21T23:30:00-06:00", "Jardín La Huerta", status.held, deposit.pending);
const quince = event("3", "XV años", versatile, "2026-12-26T18:00:00-06:00", "2026-12-26T23:00:00-06:00", "Terraza del Parque", status.quoted, deposit.not_required, { isDraft: true, hasClash: true });

const janWedding = event("14", "Boda", versatile, "2027-01-09T17:00:00-06:00", "2027-01-09T23:00:00-06:00", "Hacienda La Luz", status.quoted, deposit.not_required);
const eventDec27 = event("20", "Posada", versatile, "2026-12-27T20:00:00-06:00", "2026-12-27T23:30:00-06:00", "Jardín La Huerta", status.confirmed, deposit.paid);
const eventDec28 = event("21", "Cena de empresa", versatile, "2026-12-28T19:00:00-06:00", "2026-12-28T23:00:00-06:00", "Hotel Real", status.quoted, deposit.not_required);
const eventDec30 = event("22", "Boda", versatile, "2026-12-30T17:00:00-06:00", "2026-12-31T01:00:00-06:00", "Hacienda Los Sauces", status.confirmed, deposit.pending);

export const eventsMock: EventSummary[] = [
  wedding,
  posada,
  quince,
  // Pasados: realizado, cancelado y confirmado que ya debería finalizarse
  event("4", "Boda", versatile, "2026-11-14T18:00:00-06:00", "2026-11-15T01:00:00-06:00", "Hacienda San Miguel", status.completed, deposit.paid),
  event("5", "Graduación", versatile, "2026-11-28T14:00:00-06:00", "2026-11-28T18:00:00-06:00", "Salón Primavera", status.cancelled, deposit.not_required),
  event("6", "Cumpleaños", versatile, "2026-12-12T21:00:00-06:00", "2026-12-13T00:00:00-06:00", "Quinta Las Rosas", status.confirmed, deposit.paid),
  event("7", "Bautizo", norteños, "2026-12-05T13:00:00-08:00", "2026-12-05T17:00:00-08:00", "Salón Valle Verde", status.completed, deposit.paid),
  // Cuatro eventos el mismo día, para probar "+N más"
  event("8", "Cumpleaños", norteños, "2026-12-19T12:00:00-08:00", "2026-12-19T15:00:00-08:00", "Rancho El Sauz", status.confirmed, deposit.paid),
  event("9", "Aniversario", norteños, "2026-12-19T16:00:00-08:00", "2026-12-19T18:00:00-08:00", "Restaurante Mar y Sol", status.held, deposit.pending),
  event("10", "Serenata", norteños, "2026-12-19T20:00:00-08:00", "2026-12-19T21:00:00-08:00", "Calle Hidalgo 45", status.quoted, deposit.not_required),
  event("11", "Fiesta patronal", norteños, "2026-12-24T19:00:00-08:00", "2026-12-24T23:30:00-08:00", "Plaza Principal", status.confirmed, deposit.pending),
  // Choca con el XV años del otro grupo (misma persona en ambos)
  event("12", "Baile", norteños, "2026-12-26T19:00:00-08:00", "2026-12-26T23:00:00-08:00", "Salón Los Pinos", status.held, deposit.paid, { hasClash: true }),
  // 22:00 en Tijuana ya es 2027-01-01 en la Ciudad de México: cuenta como 31 de diciembre
  event("13", "Año nuevo", norteños, "2026-12-31T22:00:00-08:00", "2027-01-01T03:00:00-08:00", "Salón Los Pinos", status.confirmed, deposit.paid),
  janWedding,
  // Diciembre completo (23 eventos): para probar "Cargar más" con varias cargas seguidas y los filtros
  event("15", "Bautizo", norteños, "2026-12-02T12:00:00-08:00", "2026-12-02T16:00:00-08:00", "Parroquia San José", status.completed, deposit.paid),
  event("16", "Boda", versatile, "2026-12-03T18:00:00-06:00", "2026-12-04T00:30:00-06:00", "Jardín Las Palmas", status.completed, deposit.paid),
  event("17", "Cumpleaños", versatile, "2026-12-06T15:00:00-06:00", "2026-12-06T19:00:00-06:00", "Casa de Eventos Sol", status.confirmed, deposit.paid),
  event("18", "Graduación", norteños, "2026-12-08T13:00:00-08:00", "2026-12-08T17:00:00-08:00", "Salón Primavera", status.cancelled, deposit.not_required),
  event("19", "Concierto navideño", versatile, "2026-12-10T19:30:00-06:00", "2026-12-10T22:00:00-06:00", "Teatro Municipal", status.completed, deposit.paid),
  eventDec27,
  eventDec28,
  eventDec30,
  event("23", "Posada", norteños, "2026-12-22T20:00:00-08:00", "2026-12-23T00:00:00-08:00", "Salón Los Pinos", status.held, deposit.pending),
  event("24", "Cena navideña", norteños, "2026-12-23T19:00:00-08:00", "2026-12-23T23:00:00-08:00", "Restaurante Mar y Sol", status.confirmed, deposit.paid),
  event("25", "Evento corporativo", versatile, "2026-12-29T19:00:00-06:00", "2026-12-29T23:00:00-06:00", "Hotel Real", status.quoted, deposit.not_required, { isDraft: true }),
  event("26", "Boda", norteños, "2026-12-30T17:00:00-08:00", "2026-12-31T00:00:00-08:00", "Hacienda Los Sauces", status.confirmed, deposit.pending),
];

// Próximos de la agrupación activa, ya ordenados. Los tres primeros son los de siempre; el resto sirve para "Cargar más".
export const nextEventsMock: EventSummary[] = [wedding, posada, quince, eventDec27, eventDec28, eventDec30, janWedding];

export const dashboardTotalsMock: Pick<DashboardSummary, "receivableCents" | "cashCents" | "pendingDepositCount"> = {
  receivableCents: 1_850_000,
  cashCents: 420_000,
  pendingDepositCount: 1,
};

/** Quién toca en algunos eventos de prueba, para los choques. El 26 de diciembre "m-diego" está en dos agrupaciones. */
export const eventMusiciansMock: Record<string, string[]> = {
  [wedding.id]: ["m-ana", "m-diego", "m-luis", "m-marco", "m-pepe"],
  [posada.id]: ["m-ana", "m-luis"],
  [quince.id]: ["m-diego", "m-marco"],
  "12": ["m-diego", "m-toño"],
  // Fecha todavía próxima: el 30 de diciembre Marco ya está ocupado
  [eventDec30.id]: ["m-marco"],
  // Los demás próximos publicados también llevan músicos: sin ellos no se podrían guardar al editarlos
  "13": ["m-diego", "m-toño"],
  "26": ["m-diego", "m-toño"],
  [janWedding.id]: ["m-ana", "m-diego", "m-luis", "m-marco", "m-pepe"],
};
