import { describe, expect, it } from "vitest";
import type { EventDraft } from "./event-draft";
import { applyDeposit, balanceCents, canConfirm, canEditEvent, depositStatusAfterEdit, editingToday, editPublished, eventMessageValues, publishEvent } from "./event-detail";
import { DEFAULT_MESSAGES, fillMessageTemplate, type BandPricing } from "./settings";

const now = new Date("2026-12-30T12:00:00Z");

describe("canEditEvent", () => {
  it("no deja editar por finalizar, realizado ni cancelado", () => {
    const past = "2026-12-01T00:00:00Z";
    const future = "2027-01-10T00:00:00Z";
    expect(canEditEvent({ status: "confirmed", endsAt: past }, now)).toBe(false);
    expect(canEditEvent({ status: "completed", endsAt: past }, now)).toBe(false);
    expect(canEditEvent({ status: "cancelled", endsAt: future }, now)).toBe(false);
    expect(canEditEvent({ status: "confirmed", endsAt: future }, now)).toBe(true);
    // Un apartado cuya fecha pasó no cambia solo
    expect(canEditEvent({ status: "held", endsAt: past }, now)).toBe(true);
  });
});

describe("balanceCents", () => {
  it("descuenta solo el anticipo pagado", () => {
    expect(balanceCents(1000, 200, "paid")).toBe(800);
    expect(balanceCents(1000, 200, "pending")).toBe(1000);
  });
});

const pricing: BandPricing = { mode: "hour", hourPriceCents: 700_000, extraHourCents: null };
const draft: EventDraft = {
  date: "2027-01-15", type: "", client: "Ana", trusted: false, needsInvoice: false, arrival: "19:00", start: "20:00", place: "Patio",
  clothes: "", hours: 3, depositPaid: false, logisticsCents: 0, otherCents: 0, positions: {},
  musicians: [{ id: "a", name: "Luis", instrument: "Voz", pay: { mode: "hour", rateCents: 50_000 } }],
};

describe("publishEvent", () => {
  it("fija precio y anticipo, y queda apartado o confirmado", () => {
    expect(publishEvent(draft, pricing, "2026-12-30")).toMatchObject({ status: "held", depositStatus: "pending", data: { priceCents: 2_100_000, depositCents: 420_000 } });
    expect(publishEvent({ ...draft, depositPaid: true }, pricing, "2026-12-30")).toMatchObject({ status: "confirmed", depositStatus: "paid" });
    expect(publishEvent({ ...draft, trusted: true }, pricing, "2026-12-30")).toMatchObject({ status: "held", depositStatus: "not_required" });
  });
  it("no publica si falta algo", () => {
    expect(publishEvent({ ...draft, client: "" }, pricing, "2026-12-30")).toBeNull();
  });
});

describe("applyDeposit", () => {
  const charge = { status: "held" as const, trusted: false, priceCents: 1_000_000, depositCents: 0 };
  it("al pagar confirma y sugiere el 20 %", () => {
    expect(applyDeposit(charge, "paid")).toEqual({ status: "confirmed", depositStatus: "paid", depositCents: 200_000, depositPaid: true });
  });
  it("sin confianza, volver a pendiente regresa a apartado", () => {
    expect(applyDeposit({ ...charge, status: "confirmed" }, "pending")?.status).toBe("held");
    expect(applyDeposit({ ...charge, status: "confirmed", trusted: true }, "pending")?.status).toBe("confirmed");
  });
  it("\"no necesario\" solo con confianza y deja el anticipo en 0", () => {
    expect(applyDeposit(charge, "not_required")).toBeNull();
    expect(applyDeposit({ ...charge, trusted: true, depositCents: 100 }, "not_required")?.depositCents).toBe(0);
  });
});

describe("canConfirm", () => {
  it("solo un apartado publicado de cliente de confianza", () => {
    expect(canConfirm({ status: "held", isDraft: false }, true)).toBe(true);
    expect(canConfirm({ status: "held", isDraft: false }, false)).toBe(false);
    expect(canConfirm({ status: "held", isDraft: true }, true)).toBe(false);
  });
});

describe("eventMessageValues", () => {
  it("el mensaje al grupo no lleva precio ni pagos", () => {
    const message = fillMessageTemplate(DEFAULT_MESSAGES.group, eventMessageValues({ ...draft, priceCents: 2_100_000, depositCents: 420_000 }, "vie 15 de ene"));
    expect(message).toContain("Músicos: Luis");
    expect(message).not.toMatch(/\$|21000|2100000|420000|anticipo/i);
  });
});

describe("editar un publicado", () => {
  const event = {
    summary: { id: "1", type: "Evento", startsAt: "2027-01-15T20:00:00-06:00", endsAt: "2027-01-15T23:00:00-06:00", band: { id: "b", name: "B", timeZone: "America/Mexico_City" }, place: "Patio", status: "confirmed" as const, depositStatus: "paid" as const, isDraft: false, hasClash: false },
    data: draft,
  };
  it("no guarda si le falta algo para publicar", () => {
    expect(editPublished(event, { ...draft, musicians: [] }, pricing, "2026-12-30")).toBeNull();
    expect(editPublished(event, { ...draft, client: "" }, pricing, "2026-12-30")).toBeNull();
  });
  it("conserva el estado y el anticipo pagado", () => {
    expect(editPublished(event, { ...draft, place: "Salón" }, pricing, "2026-12-30")).toMatchObject({ status: "confirmed", depositStatus: "paid" });
  });
  it("la fecha pasada solo es error si se cambió", () => {
    expect(editingToday("2026-12-01", "2026-12-01", "2026-12-30")).toBe("2026-12-01");
    expect(editingToday("2026-12-01", "2026-12-02", "2026-12-30")).toBe("2026-12-30");
  });
  it("monto 0 es \"no necesario\" y volver a poner monto lo deja pendiente", () => {
    expect(depositStatusAfterEdit("pending", 0)).toBe("not_required");
    expect(depositStatusAfterEdit("not_required", 100)).toBe("pending");
    expect(depositStatusAfterEdit("paid", 100)).toBe("paid");
  });
});
