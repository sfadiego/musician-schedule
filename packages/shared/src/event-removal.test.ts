import { describe, expect, it } from "vitest";
import type { EventRecord } from "./event-detail";
import { canCancel, canDelete, cancelEvent, cancelMessage, cancellationInputSchema, keptCents } from "./event-removal";

const record: EventRecord = {
  summary: {
    id: "1", type: "Boda", startsAt: "2027-01-15T20:00:00-06:00", endsAt: "2027-01-15T23:00:00-06:00",
    band: { id: "b", name: "Grupo", timeZone: "America/Mexico_City" }, place: "Patio",
    status: "confirmed", depositStatus: "paid", isDraft: false, hasClash: true,
  },
  data: {
    date: "2027-01-15", type: "Boda", client: "Ana", trusted: false, needsInvoice: false, arrival: "19:00", start: "20:00", place: "Patio",
    clothes: "", hours: 3, depositPaid: true, depositCents: 400_000, logisticsCents: 0, otherCents: 0, positions: {}, musicians: [],
  },
};

describe("canCancel", () => {
  it("solo publicados que no estén realizados ni cancelados", () => {
    for (const status of ["quoted", "held", "confirmed"] as const) expect(canCancel({ status, isDraft: false })).toBe(true);
    expect(canCancel({ status: "completed", isDraft: false })).toBe(false);
    expect(canCancel({ status: "cancelled", isDraft: false })).toBe(false);
    expect(canCancel({ status: "quoted", isDraft: true })).toBe(false);
  });
});

describe("canDelete", () => {
  it("solo sin anticipo pagado y sin estar realizado", () => {
    const unpaid = { depositPaid: false };
    expect(canDelete({ status: "quoted", depositStatus: "pending" }, unpaid)).toBe(true);
    expect(canDelete({ status: "cancelled", depositStatus: "not_required" }, unpaid)).toBe(true);
    expect(canDelete({ status: "completed", depositStatus: "pending" }, unpaid)).toBe(false);
    expect(canDelete({ status: "confirmed", depositStatus: "paid" }, unpaid)).toBe(false);
    expect(canDelete({ status: "quoted", depositStatus: "pending" }, { depositPaid: true })).toBe(false);
  });
});

describe("cancellationInputSchema", () => {
  const valid = (paid: number, refund: boolean, refundCents?: number) => cancellationInputSchema(paid).safeParse({ refund, refundCents, note: "" }).success;

  it("pide devolver más de 0 y no más que el anticipo", () => {
    expect(valid(400_000, true, 0)).toBe(false);
    expect(valid(400_000, true)).toBe(false);
    expect(valid(400_000, true, 400_100)).toBe(false);
    expect(valid(400_000, true, 400_000)).toBe(true);
    expect(valid(400_000, false)).toBe(true);
    expect(valid(0, true)).toBe(true);
  });
});

describe("cancelEvent", () => {
  it("queda cancelado, sin choque, y guarda lo devuelto", () => {
    const cancelled = cancelEvent(record, { refund: true, refundCents: 150_000, note: " Avisó el cliente " });
    expect(cancelled?.summary).toMatchObject({ status: "cancelled", depositStatus: "paid", hasClash: false });
    expect(cancelled?.cancellation).toEqual({ refundCents: 150_000, note: "Avisó el cliente" });
    expect(keptCents(cancelled!.data, cancelled!.cancellation!)).toBe(250_000);
  });

  it("sin devolver, o sin anticipo recibido, no registra devolución", () => {
    expect(cancelEvent(record, { refund: false, refundCents: 150_000, note: "" })?.cancellation?.refundCents).toBe(0);
    const unpaid = { ...record, data: { ...record.data, depositPaid: false } };
    expect(cancelEvent(unpaid, { refund: true, refundCents: 150_000, note: "" })?.cancellation?.refundCents).toBe(0);
  });

  it("no cancela lo que no se puede", () => {
    const completed = { ...record, summary: { ...record.summary, status: "completed" as const } };
    expect(cancelEvent(completed, { refund: false, note: "" })).toBeNull();
  });
});

describe("cancelMessage", () => {
  it("dice qué evento se canceló, sin cliente ni montos", () => {
    expect(cancelMessage(record.data, "15 de enero")).toBe("Se canceló: Boda\nFecha: 15 de enero\nLugar: Patio");
  });
});
