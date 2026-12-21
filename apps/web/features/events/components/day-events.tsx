import type { EventSummary } from "@ensamble/shared";
import { formatLongDay } from "@/lib/format";
import { EventList } from "./event-list";
import { NewEventButton } from "./new-event-button";
import { Section } from "./section";

type Props = { day: string; today: string; events: EventSummary[]; activeBandId?: string };

/** Eventos de un día, con "Nuevo evento" en esa fecha si es de hoy o posterior. */
export function DayEvents({ day, today, events, activeBandId }: Props) {
  return (
    <Section title={formatLongDay(day)} action={day >= today ? <NewEventButton date={day} /> : undefined}>
      <EventList events={events} empty="No hay eventos este día." activeBandId={activeBandId} />
    </Section>
  );
}
