import type { EventSummary } from "@ensamble/shared";
import { EventItem } from "./event-item";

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
          <EventItem event={event} activeBandId={activeBandId} />
        </li>
      ))}
    </ul>
  );
}
