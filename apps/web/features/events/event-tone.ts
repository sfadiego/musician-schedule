import { currentStatusOf, depositStatus, eventStatus, type BandRef, type EventSummary } from "@ensamble/shared";

/** Un significado por color (reglas, sección 4): rojo choque, ámbar falta algo, verde confirmado, gris el resto. */
export type EventTone = "clash" | "pending" | "confirmed" | "neutral";

/**
 * Prioridad: choque, anticipo pendiente, confirmado y, por último, neutro. Un evento cancelado siempre es neutro
 * (ya no cuenta en choques ni avisos). Con `activeBandId`, los de otra agrupación se atenúan, salvo si chocan.
 */
export function eventTone(event: Pick<EventSummary, "status" | "depositStatus" | "hasClash" | "band" | "endsAt" | "isDraft">, activeBandId?: string, now = new Date()): EventTone {
  if (event.status === eventStatus.enum.cancelled) return "neutral";
  if (event.hasClash) return "clash";
  // Un borrador es gris aunque tenga anticipo pendiente
  if (event.isDraft || (activeBandId && event.band.id !== activeBandId)) return "neutral";
  if (event.depositStatus === depositStatus.enum.pending) return "pending";
  if (currentStatusOf(event, now) === eventStatus.enum.confirmed) return "confirmed";
  return "neutral";
}

/** Clases de cada tono, para la tarjeta, el chip del calendario y el punto del celular. */
export const toneClasses: Record<EventTone, { card: string; date: string; chip: string; dot: string }> = {
  clash: { card: "border-destructive/40", date: "bg-destructive/10 text-destructive", chip: "bg-destructive/10 text-destructive", dot: "bg-destructive" },
  pending: { card: "border-warning/40", date: "bg-warning-muted text-warning", chip: "bg-warning-muted text-warning", dot: "bg-warning" },
  confirmed: { card: "border-success/40", date: "bg-success-muted text-success", chip: "bg-success-muted text-success", dot: "bg-success" },
  neutral: { card: "border-border", date: "bg-muted text-muted-foreground", chip: "bg-muted text-muted-foreground", dot: "bg-muted-foreground" },
};

/** Con una sola agrupación las tarjetas no dicen de cuál es; con dos o más, sí. Devuelve la activa solo en ese caso. */
export function visibleBandId(bands: BandRef[], activeBandId: string): string | undefined {
  return bands.length > 1 ? activeBandId : undefined;
}
