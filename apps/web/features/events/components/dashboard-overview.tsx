import type { DashboardSummary } from "@ensamble/shared";
import { loadMoreNextEvents } from "../server/load-more-events";
import { DashboardStats } from "./dashboard-stats";
import { NewEventButton } from "./new-event-button";
import { PagedEventList } from "./paged-event-list";
import { Section } from "./section";

/** Indicadores y próximos eventos de Inicio (reglas 2.4). */
export function DashboardOverview({ summary }: { summary: DashboardSummary }) {
  return (
    <>
      <DashboardStats {...summary} />
      <Section title="Próximos eventos" action={<NewEventButton />}>
        <PagedEventList
          first={{ events: summary.nextEvents, remaining: summary.moreNext }}
          empty="No hay eventos próximos."
          loadMore={loadMoreNextEvents}
          resetKey="next-events"
        />
      </Section>
    </>
  );
}
