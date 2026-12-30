import { describe, expect, it } from "vitest";
import { breakdown, contractedPriceCents, eventAmounts, eventDraftSchema, eventSpan, isDepositValid, isScheduleValid, removedPositions, missingToPublish, newEventDraftSchema, salaryCents, spansOverlap, type EventDraft, isPositionFull, freeInstrument, playsInPositions, lineupProgress, releasePositions } from "./event-draft";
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
    const musician = { name: "Ana", phone: "312 123 4567", instruments: ["Voz"], hourRateCents: 50_000 };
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

});

describe("removedPositions", () => {
  const lineup = { Voz: 1, Bajo: 1, Trompeta: 2 };

  it("cuenta solo los puestos quitados, no los de más", () => {
    expect(removedPositions(lineup, { Voz: 0, Bajo: 3, Trompeta: 2 })).toEqual([{ instrument: "Voz", count: 1 }]);
    expect(removedPositions({}, {})).toEqual([]);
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
  });
});

describe("varios instrumentos", () => {
  const positions = { Voz: 1, Guitarra: 1, Tuba: 0 };
  it("toca el principal si cabe; si no, el siguiente con lugar", () => {
    expect(freeInstrument(positions, [], ["Voz", "Guitarra"])).toBe("Voz");
    expect(freeInstrument(positions, ["Voz"], ["Voz", "Guitarra"])).toBe("Guitarra");
    expect(freeInstrument(positions, ["Voz", "Guitarra"], ["Voz", "Guitarra"])).toBeUndefined();
    expect(freeInstrument(positions, [], ["Tuba"])).toBeUndefined();
    expect(freeInstrument({}, ["Voz"], ["Voz", "Guitarra"])).toBe("Voz");
  });
  it("se ve quien sirve para algún puesto", () => {
    expect(playsInPositions(positions, ["Bajo", "Guitarra"])).toBe(true);
    expect(playsInPositions(positions, ["Tuba", "Bajo"])).toBe(false);
    expect(playsInPositions({}, ["Bajo"])).toBe(true);
  });
});

describe("instrumentos del músico nuevo", () => {
  const base = { name: "Ana", phone: "312 123 4567", hourRateCents: 50_000 };
  it("pide al menos uno y a lo más diez", () => {
    expect(newMusicianSchema.safeParse({ ...base, instruments: [] }).error?.issues[0].message).toBe("Elige al menos un instrumento");
    expect(newMusicianSchema.safeParse({ ...base, instruments: ["Voz", "Bajo"] }).success).toBe(true);
    expect(newMusicianSchema.safeParse({ ...base, instruments: Array.from({ length: 11 }, (_, i) => `i${i}`) }).success).toBe(false);
  });
});


describe("avance por puesto", () => {
  it("cuenta lo que falta y lo que sobra", () => {
    const progress = lineupProgress({ Voz: 2, Tuba: 1 }, ["Voz", "Tuba", "Tuba", "Bajo"]);
    expect(progress.rows).toEqual([
      { instrument: "Voz", taken: 1, total: 2 },
      { instrument: "Tuba", taken: 2, total: 1 },
      { instrument: "Bajo", taken: 1, total: 0 },
    ]);
    expect(progress).toMatchObject({ total: 3, filled: 2, missing: 1, extra: 2 });
  });
  it("sin puestos definidos no cuenta nada", () => {
    expect(lineupProgress({}, ["Voz"])).toEqual({ rows: [], total: 0, filled: 0, missing: 0, extra: 0 });
  });
});

describe("releasePositions", () => {
  it("retira el puesto que no es del formato y conserva los del formato", () => {
    expect(releasePositions({ Voz: 1, Acordeón: 1 }, { Voz: 1 }, ["Acordeón", "Voz"])).toEqual({ Voz: 1 });
  });
  it("sin alineación en el formato no toca nada", () => {
    expect(releasePositions({ Voz: 1 }, {}, ["Voz"])).toEqual({ Voz: 1 });
  });
});
