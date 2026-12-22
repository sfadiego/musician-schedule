import { agendaView, type Agenda, type AgendaQuery } from "@ensamble/shared";
import { Disclosure } from "@/components/ui/display/disclosure";
import { formatMonthTitle } from "@/lib/format";
import { cn } from "@/lib/utils";
import { agendaHref } from "../agenda-url";
import { loadMoreAgendaEvents } from "../server/load-more-events";
import { eventsByDay } from "../events-by-day";
import { pageOf } from "../page-of";
import { pageSizes } from "../page-sizes";
import { visibleBandId } from "../visible-band";
import { AgendaToolbar } from "./agenda-toolbar";
import { DayEvents } from "./day-events";
import { EventMonthCalendar } from "./event-month-calendar";
import { PagedEventList } from "./paged-event-list";
import { Section } from "./section";

type Props = { query: AgendaQuery; agenda: Agenda };

/** Agenda del administrador (reglas 2.5): calendario del mes, lista y eventos de un día. */
export function AgendaView({ query, agenda }: Props) {
  // Con una sola agrupación la tarjeta no dice de cuál es; con dos o más, sí (CA-9)
  const activeBandId = visibleBandId(agenda.bands, agenda.activeBandId);
  const filtered = query.status !== undefined || query.bandId !== undefined;
  const title = formatMonthTitle(agenda.month);

  const calendar = (
    <EventMonthCalendar month={agenda.month} today={agenda.today} label={title} events={agenda.events} activeBandId={activeBandId} dayHref={(day) => agendaHref(query, { day })} />
  );
  const filters = { month: agenda.month, status: query.status, bandId: query.bandId };
  const { day, view } = query;

  // Una sola lista en pantalla (tiene estado); el orden cambia con CSS: en computadora el calendario va arriba y en celular la lista va primero y el calendario plegado debajo
  return (
    <div className="flex flex-col gap-4">
      <AgendaToolbar query={query} agenda={agenda} />
      {day && <DayEvents day={day} today={agenda.today} events={eventsByDay(agenda.events).get(day) ?? []} activeBandId={activeBandId} />}
      {view !== agendaView.enum.list && <div className="order-1 hidden md:block">{calendar}</div>}
      {/* Con el calendario arriba (computadora) la lista queda a 24 px de él, como antes; sola, a la distancia de siempre */}
      <div className={cn("order-2", view !== agendaView.enum.list && "md:-mt-4")}>
        <Section title="Eventos del mes">
          <PagedEventList
            first={pageOf(agenda.events, 0, pageSizes.agenda)}
            empty={filtered ? "No hay eventos con estos filtros en este mes." : "No hay eventos en este mes."}
            activeBandId={activeBandId}
            loadMore={loadMoreAgendaEvents.bind(null, filters)}
            // El día abierto no reinicia la lista (por eso no está en la clave)
            resetKey={[agenda.month, query.status, query.bandId, view].join("|")}
          />
        </Section>
      </div>
      {view === agendaView.enum.calendar && (
        <div className="order-3 md:hidden">
          <Disclosure title={`Calendario · ${title}`}>{calendar}</Disclosure>
        </div>
      )}
    </div>
  );
}
