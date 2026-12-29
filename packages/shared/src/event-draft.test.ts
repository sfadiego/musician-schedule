import { describe, expect, it } from "vitest";
import { breakdown, contractedPriceCents, eventAmounts, eventDraftSchema, eventSpan, isDepositValid, isScheduleValid, lineupShortfall, missingToPublish, newEventDraftSchema, salaryCents, spansOverlap, uncoveredRegulars, vacantPositions, type EventDraft, extraPositions, isPositionFull } from "./event-draft";
import { newMusicianSchema, type Musician } from "./musicians";
import type { BandPricing } from "./settings";
import { zonedIso } from "./time-zone";

const byHour: BandPricing = { mode: "hour", hourPriceCents: 700_000, extraHourCents: null };
const byEvent: BandPricing = { mode: "event", eventPriceCents: 1_000_000, eventHours: 4, extraHourCents: null };
const zone = "America/Mexico_City";

const empty: EventDraft = {
  date: "2026-12-19", type: "", client: "", trusted: false, needsInvoice: false, arrival: "", start: "", place: "", clothes: "",
  depositPaid: false, logisticsCents: 0, otherCents: 0, positions: {}, musicians: [],
};
const luis = { id: "m1", name: "Luis", instrument: "Trompeta", pay: { mode: "hour" as const, rateCents: 50_000 } };

describe("borrador", () => {
  it("solo exige la fecha, y no puede ser pasada", () => {
    expect(eventDraftSchema.safeParse(empty).success).toBe(true);
    expect(eventDraftSchema.safeParse({ ...empty, date: "" }).success).toBe(false);
    expect(newEventDraftSchema("2026-12-19").safeParse(empty).success).toBe(true);
    expect(newEventDraftSchema("2026-12-20").safeParse(empty).success).toBe(false);
  });

  it("valida al músico nuevo", () => {
    const musician = { name: "Ana", phone: "312 123 4567", instrument: "Voz", hourRateCents: 50_000 };
    expect(newMusicianSchema.parse(musician).phone).toBe("3121234567");
    expect(newMusicianSchema.safeParse({ ...musician, hourRateCents: 0 }).success).toBe(false);
  });
});

describe("dinero", () => {
  it("cobra por hora o por evento", () => {
    expect(contractedPriceCents(byHour, 2.5)).toBe(1_750_000);
    expect(contractedPriceCents(byHour, undefined)).toBeUndefined();
    expect(contractedPriceCents(byEvent, 6)).toBe(1_000_000);
  });

  it("sugiere 20 % de anticipo, o 0 con confianza, sin pisar lo escrito", () => {
    expect(eventAmounts({ hours: 3, trusted: false }, byHour)).toEqual({ priceCents: 2_100_000, depositCents: 420_000 });
    expect(eventAmounts({ hours: 3, trusted: true }, byHour).depositCents).toBe(0);
    expect(eventAmounts({ hours: 3, trusted: false, priceCents: 2_000_000, depositCents: 100_000 }, byHour)).toEqual({ priceCents: 2_000_000, depositCents: 100_000 });
  });

  it("valida el anticipo", () => {
    expect(isDepositValid(1000, 200, false)).toBe(true);
    expect(isDepositValid(1000, 0, false)).toBe(false);
    expect(isDepositValid(1000, 0, true)).toBe(true);
    expect(isDepositValid(1000, 1100, true)).toBe(false);
  });

  it("paga por hora o fijo y deja el resto a la caja, aunque sea negativo", () => {
    expect(salaryCents(luis.pay, 2.5)).toBe(125_000);
    expect(salaryCents({ mode: "event", rateCents: 90_000 }, 5)).toBe(90_000);
    const result = breakdown({ priceCents: 200_000, hours: 4, musicians: [luis], managementFeeCents: 60_000, logisticsCents: 30_000, otherCents: 0 });
    expect(result).toEqual({ salariesCents: 200_000, remainingCents: -90_000 });
  });
});

describe("horario", () => {
  const span = (date: string, arrival: string, start: string, hours = 3) => eventSpan({ date, arrival, start, hours }, zone);

  it("cruza la medianoche entre la llegada y el inicio", () => {
    const late = span("2026-12-31", "23:00", "00:00");
    expect(zonedIso(late.from, zone)).toBe("2026-12-31T23:00:00-06:00");
    expect(zonedIso(late.startsAt, zone)).toBe("2027-01-01T00:00:00-06:00");
    expect(zonedIso(late.to, zone)).toBe("2027-01-01T03:00:00-06:00");
  });

  it("admite hasta 6 horas entre llegada e inicio", () => {
    expect(isScheduleValid("23:00", "00:00")).toBe(true);
    expect(isScheduleValid("15:00", "21:00")).toBe(true);
    expect(isScheduleValid("15:00", "21:30")).toBe(false);
    expect(isScheduleValid("21:00", "20:00")).toBe(false);
    expect(newEventDraftSchema("2026-12-19").safeParse({ ...empty, arrival: "21:00", start: "20:00" }).success).toBe(false);
  });

  it("choca desde la llegada, y no si uno empieza cuando el otro termina", () => {
    const first = span("2026-12-19", "18:00", "19:00");
    expect(spansOverlap(first, span("2026-12-19", "21:30", "23:00"))).toBe(true);
    expect(spansOverlap(first, span("2026-12-19", "22:00", "23:00"))).toBe(false);
  });
});

describe("publicar y músicos", () => {
  it("dice todo lo que falta", () => {
    expect(missingToPublish(empty, byHour, "2026-12-19")).toEqual(["client", "place", "schedule", "hours", "price", "deposit", "musicians"]);
    const full: EventDraft = { ...empty, client: "Marta", place: "Salón", arrival: "20:00", start: "21:00", hours: 3, musicians: [luis] };
    expect(missingToPublish(full, byHour, "2026-12-19")).toEqual([]);
  });

  it("no cuenta dos veces al de planta que falta", () => {
    const regular = (id: string, instrument: string): Musician => ({ id, name: id, phone: "", instrument, pay: luis.pay, isRegular: true, isRegistered: true });
    const band = [regular("a", "Trompeta"), regular("b", "Trompeta"), regular("c", "Tuba")];
    const assigned = [{ ...luis, id: "s", covers: "c", instrument: "Tuba" }, { ...luis, id: "a" }];
    const uncovered = uncoveredRegulars(band, assigned);
    expect(uncovered.map(({ id }) => id)).toEqual(["b"]);
    expect(vacantPositions({ Trompeta: 3, Tuba: 1 }, assigned, uncovered)).toEqual([{ instrument: "Trompeta", count: 1 }]);
  });
});

describe("lineupShortfall", () => {
  const lineup = { Voz: 1, Bajo: 1, Trompeta: 2 };

  it("cuenta los músicos que faltan y los puestos quitados", () => {
    expect(lineupShortfall(lineup, { Voz: 0, Bajo: 1, Trompeta: 2 }, 1)).toEqual({ required: 4, marked: 1, missing: 3, removed: [{ instrument: "Voz", count: 1 }] });
  });

  it("no pide nada con la alineación cubierta, con puestos de más o sin alineación", () => {
    expect(lineupShortfall(lineup, { ...lineup, Voz: 2 }, 5)).toMatchObject({ missing: 0, removed: [] });
    expect(lineupShortfall({}, {}, 0)).toMatchObject({ required: 0, missing: 0 });
  });
});

describe("límite de puestos", () => {
  const positions = { Charcheta: 2, Tuba: 0 };
  it("se llena con los puestos del evento", () => {
    expect(isPositionFull(positions, ["Charcheta"], "Charcheta")).toBe(false);
    expect(isPositionFull(positions, ["Charcheta", "Charcheta"], "Charcheta")).toBe(true);
    expect(isPositionFull(positions, [], "Tuba")).toBe(true);
    expect(isPositionFull(positions, [], "Voz")).toBe(true);
  });
  it("sin puestos definidos no hay límite", () => {
    expect(isPositionFull({}, ["Voz"], "Voz")).toBe(false);
    expect(extraPositions({}, ["Voz"])).toEqual([]);
  });
  it("cuenta los que sobran", () => {
    expect(extraPositions(positions, ["Charcheta", "Charcheta", "Charcheta", "Voz"])).toEqual([
      { instrument: "Charcheta", count: 1 },
      { instrument: "Voz", count: 1 },
    ]);
  });
});
