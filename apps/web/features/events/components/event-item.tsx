import { Suspense } from "react";
import type { EventSummary } from "@ensamble/shared";
import { Skeleton } from "@/components/ui/display/skeleton";
import { EventCard } from "./event-card";

type Props = { event: EventSummary; /** Ver `EventCard` */ activeBandId?: string };

/** La tarjeta de un evento. Se calcula en cada visita (usa la fecha de hoy), por eso va en su propio `Suspense`. */
export function EventItem({ event, activeBandId }: Props) {
  return (
    <Suspense fallback={<Skeleton className="h-28 rounded-2xl" />}>
      <EventCard event={event} activeBandId={activeBandId} />
    </Suspense>
  );
}
