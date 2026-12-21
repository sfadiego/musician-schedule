import type { DashboardSummary } from "@ensamble/shared";
import { DashboardStats } from "./dashboard-stats";
import { EventList } from "./event-list";
import { NewEventButton } from "./new-event-button";
import { Section } from "./section";

/** Indicadores y próximos eventos de Inicio (reglas 2.4). */
export function DashboardOverview({ summary }: { summary: DashboardSummary }) {
  return (
    <>
      <DashboardStats {...summary} />
      <Section title="Próximos eventos" action={<NewEventButton />}>
        <EventList events={summary.nextEvents} empty="No hay eventos próximos." />
      </Section>
    </>
  );
}
