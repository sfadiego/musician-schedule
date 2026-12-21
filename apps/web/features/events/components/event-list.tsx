import { Suspense } from "react";
import type { EventSummary } from "@ensamble/shared";
import { Skeleton } from "@/components/ui/display/skeleton";
import { EventCard } from "./event-card";

type Props = {
  events: EventSummary[];
  /** Texto cuando no hay eventos */
  empty: string;
  /** Ver `EventCard` */
  activeBandId?: string;
};

export function EventList({ events, empty, activeBandId }: Props) {
  if (events.length === 0) return <p className="text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul className="flex flex-col gap-2.5">
      {events.map((event) => (
        <li key={event.id}>
          {/* La tarjeta se calcula en cada visita (usa la fecha de hoy) */}
          <Suspense fallback={<Skeleton className="h-28 rounded-2xl" />}>
            <EventCard event={event} activeBandId={activeBandId} />
          </Suspense>
        </li>
      ))}
    </ul>
  );
}
