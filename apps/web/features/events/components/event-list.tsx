import { Suspense } from "react";
import type { EventSummary } from "@ensamble/shared";
import { Skeleton } from "@/components/ui/display/skeleton";
import { EventCard } from "./event-card";

export function EventList({ events, timeZone }: { events: EventSummary[]; timeZone: string }) {
  if (events.length === 0) return <p className="text-sm text-muted-foreground">No hay eventos próximos.</p>;
  return (
    <ul className="flex flex-col gap-2.5">
      {events.map((event) => (
        <li key={event.id}>
          {/* La tarjeta se calcula en cada visita (usa la fecha de hoy) */}
          <Suspense fallback={<Skeleton className="h-28 rounded-2xl" />}>
            <EventCard event={event} timeZone={timeZone} />
          </Suspense>
        </li>
      ))}
    </ul>
  );
}
