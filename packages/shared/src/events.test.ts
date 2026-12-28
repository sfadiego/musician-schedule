import { describe, expect, it } from "vitest";
import { agendaStatusOf, currentStatusOf, isUpcomingEvent } from "./events";

const now = new Date("2026-12-27T12:00:00-06:00");
const past = "2026-12-26T23:00:00-06:00";
const future = "2026-12-27T23:00:00-06:00";

describe("estado de un evento hoy", () => {
  it("un confirmado que ya terminó está por finalizar", () => {
    expect(currentStatusOf({ status: "confirmed", endsAt: past }, now)).toBe("to_close");
    expect(currentStatusOf({ status: "confirmed", endsAt: future }, now)).toBe("confirmed");
  });

  it("los demás no cambian solos", () => {
    expect(currentStatusOf({ status: "held", endsAt: past }, now)).toBe("held");
    expect(agendaStatusOf({ status: "confirmed", endsAt: past, isDraft: true }, now)).toBe("draft");
  });
});

describe("próximos eventos", () => {
  it("son los que no han terminado ni están cancelados", () => {
    expect(isUpcomingEvent({ status: "quoted", endsAt: future }, now)).toBe(true);
    expect(isUpcomingEvent({ status: "confirmed", endsAt: past }, now)).toBe(false);
    expect(isUpcomingEvent({ status: "cancelled", endsAt: future }, now)).toBe(false);
  });
});
