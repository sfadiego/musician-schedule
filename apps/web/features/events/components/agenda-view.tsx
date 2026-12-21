import type { Agenda, AgendaQuery } from "@ensamble/shared";
import { Disclosure } from "@/components/ui/display/disclosure";
import { formatMonthTitle } from "@/lib/format";
import { agendaHref } from "../agenda-url";
import { eventsByDay } from "../events-by-day";
import { AgendaToolbar } from "./agenda-toolbar";
import { DayEvents } from "./day-events";
import { EventList } from "./event-list";
import { EventMonthCalendar } from "./event-month-calendar";
import { Section } from "./section";

type Props = { query: AgendaQuery; agenda: Agenda };

/** Agenda del administrador (reglas 2.5): calendario del mes, lista y eventos de un día. */
export function AgendaView({ query, agenda }: Props) {
  // Con una sola agrupación la tarjeta no dice de cuál es; con dos o más, sí (CA-9)
  const activeBandId = agenda.bands.length > 1 ? agenda.activeBandId : undefined;
  const filtered = query.status !== undefined || query.bandId !== undefined;
  const title = formatMonthTitle(agenda.month);

  const calendar = (
    <EventMonthCalendar month={agenda.month} today={agenda.today} label={title} events={agenda.events} activeBandId={activeBandId} dayHref={(day) => agendaHref(query, { day })} />
  );
  const list = (
    <Section title="Eventos del mes">
      <EventList events={agenda.events} empty={filtered ? "No hay eventos con estos filtros en este mes." : "No hay eventos en este mes."} activeBandId={activeBandId} />
    </Section>
  );
  const day = query.day;

  return (
    <div className="flex flex-col gap-4">
      <AgendaToolbar query={query} agenda={agenda} />
      {day && <DayEvents day={day} today={agenda.today} events={eventsByDay(agenda.events).get(day) ?? []} activeBandId={activeBandId} />}
      {query.view === "list" && list}
      {query.view === "calendar" && <CalendarLayout calendar={calendar} list={list} title={title} />}
      {query.view === undefined && (
        <>
          <div className="md:hidden">{list}</div>
          <div className="hidden md:block">
            <CalendarLayout calendar={calendar} list={list} title={title} />
          </div>
        </>
      )}
    </div>
  );
}

/** Computadora: calendario arriba y lista debajo. Celular: lista primero y calendario plegado. */
function CalendarLayout({ calendar, list, title }: { calendar: React.ReactNode; list: React.ReactNode; title: string }) {
  return (
    <>
      <div className="hidden md:block">{calendar}</div>
      {list}
      <div className="md:hidden">
        <Disclosure title={`Calendario · ${title}`}>{calendar}</Disclosure>
      </div>
    </>
  );
}
