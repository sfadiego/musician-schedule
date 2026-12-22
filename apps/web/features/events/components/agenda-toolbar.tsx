import { CalendarDaysIcon, ListIcon } from "lucide-react";
import { agendaView, type Agenda, type AgendaQuery } from "@ensamble/shared";
import { LinkToggle } from "@/components/ui/navigation/link-toggle";
import { MonthNavigator } from "@/components/ui/navigation/month-navigator";
import { shiftMonth } from "@/lib/calendar";
import { formatMonthTitle } from "@/lib/format";
import { agendaHref } from "../agenda-url";
import { AgendaFilters } from "./agenda-filters";

type Props = { query: AgendaQuery; agenda: Agenda };

/** Mes, vista y filtros. Sin `view` en la URL, la vista inicial depende del tamaño: lista en celular, calendario en computadora. */
export function AgendaToolbar({ query, agenda }: Props) {
  const options = [
    { value: agendaView.enum.calendar, label: "Calendario", href: agendaHref(query, { view: agendaView.enum.calendar }), icon: CalendarDaysIcon },
    { value: agendaView.enum.list, label: "Lista", href: agendaHref(query, { view: agendaView.enum.list }), icon: ListIcon },
  ];
  return (
    <div className="flex flex-col gap-3">
      <MonthNavigator
        label={formatMonthTitle(agenda.month)}
        previousHref={agendaHref(query, { month: shiftMonth(agenda.month, -1), day: undefined })}
        nextHref={agendaHref(query, { month: shiftMonth(agenda.month, 1), day: undefined })}
        todayHref={agendaHref(query, { month: undefined, day: undefined })}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        {query.view ? (
          <LinkToggle label="Vista" options={options} value={query.view} />
        ) : (
          <>
            <div className="md:hidden">
              <LinkToggle label="Vista" options={options} value={agendaView.enum.list} />
            </div>
            <div className="hidden md:block">
              <LinkToggle label="Vista" options={options} value={agendaView.enum.calendar} />
            </div>
          </>
        )}
        <AgendaFilters query={query} bands={agenda.bands} />
      </div>
    </div>
  );
}
