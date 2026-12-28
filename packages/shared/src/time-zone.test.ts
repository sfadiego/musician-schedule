import { describe, expect, it } from "vitest";
import { zonedInstant, zonedIso } from "./time-zone";

const iso = (date: string, time: string, zone: string) => zonedIso(zonedInstant(date, time, zone), zone);

describe("fecha y hora en la zona de la agrupación", () => {
  it("lleva el desfase de cada zona", () => {
    expect(iso("2026-12-19", "19:00", "America/Mexico_City")).toBe("2026-12-19T19:00:00-06:00");
    expect(iso("2026-12-19", "19:00", "America/Tijuana")).toBe("2026-12-19T19:00:00-08:00");
  });

  it("respeta el horario de verano de la frontera", () => {
    expect(iso("2026-07-10", "19:00", "America/Tijuana")).toBe("2026-07-10T19:00:00-07:00");
  });
});
