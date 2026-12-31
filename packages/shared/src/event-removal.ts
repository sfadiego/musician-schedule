import { z } from "zod";
import type { EventDraft } from "./event-draft";
import type { EventRecord } from "./event-detail";
import type { EventSummary } from "./events";
import { depositStatus, eventStatus } from "./statuses";

export const CANCEL_NOTE_MAX = 500;

/** Lo que queda registrado al cancelar (reglas 1.4) */
export const cancellationSchema = z.object({
  refundCents: z.number().int().min(0),
  note: z.string().max(CANCEL_NOTE_MAX, `Máximo ${CANCEL_NOTE_MAX} caracteres`),
});
export type Cancellation = z.infer<typeof cancellationSchema>;

/** Lo que se captura al cancelar. `paidCents` es el anticipo recibido: 0 si no lo hay, y entonces no se devuelve nada. */
export function cancellationInputSchema(paidCents: number) {
  return z
    .object({ refund: z.boolean(), refundCents: z.number().int().optional(), note: cancellationSchema.shape.note })
    .superRefine(({ refund, refundCents = 0 }, context) => {
      if (!paidCents || !refund) return;
      if (refundCents > 0 && refundCents <= paidCents) return;
      const message = refundCents > paidCents ? "No puede ser mayor al anticipo" : "Escribe cuánto se devuelve";
      context.addIssue({ code: "custom", path: ["refundCents"], message });
    });
}
export type CancellationInput = z.infer<ReturnType<typeof cancellationInputSchema>>;

/** El anticipo que sí se recibió */
export function paidDepositCents({ depositPaid, depositCents = 0 }: Pick<EventDraft, "depositPaid" | "depositCents">): number {
  return depositPaid ? depositCents : 0;
}

/** Lo que queda para la agrupación después de devolver */
export const keptCents = (data: Pick<EventDraft, "depositPaid" | "depositCents">, { refundCents }: Cancellation) => paidDepositCents(data) - refundCents;

/** Solo un publicado que no esté realizado ni ya cancelado; uno por finalizar sí (reglas 1.4) */
export function canCancel({ status, isDraft }: Pick<EventSummary, "status" | "isDraft">): boolean {
  return !isDraft && status !== eventStatus.enum.completed && status !== eventStatus.enum.cancelled;
}

/** Solo lo que no está realizado ni tiene dinero registrado; un borrador también cuenta (reglas 1.4) */
export function canDelete({ status, depositStatus: deposit }: Pick<EventSummary, "status" | "depositStatus">, { depositPaid }: Pick<EventDraft, "depositPaid">): boolean {
  return status !== eventStatus.enum.completed && deposit !== depositStatus.enum.paid && !depositPaid;
}

/** El evento ya cancelado; `null` si no se puede cancelar. El anticipo sigue como recibido. */
export function cancelEvent(event: EventRecord, input: CancellationInput): EventRecord | null {
  if (!canCancel(event.summary)) return null;
  const paid = paidDepositCents(event.data);
  const { refund, refundCents = 0, note } = cancellationInputSchema(paid).parse(input);
  return {
    ...event,
    summary: { ...event.summary, status: eventStatus.enum.cancelled, hasClash: false },
    cancellation: { refundCents: paid && refund ? refundCents : 0, note: note.trim() },
  };
}

/** Aviso al grupo: qué evento se canceló, sin cliente ni montos */
export function cancelMessage({ type, place }: Pick<EventDraft, "type" | "place">, date: string): string {
  return [`Se canceló: ${type || "Evento"}`, `Fecha: ${date}`, place && `Lugar: ${place}`].filter(Boolean).join("\n");
}
