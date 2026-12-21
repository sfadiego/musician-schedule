import { monthWeeks, type CalendarDay } from "@/lib/calendar";
import { weekdayNames } from "@/lib/format";
import { cn } from "@/lib/utils";

export type MonthCalendarDay = CalendarDay & { isToday: boolean };

type Props = {
  /** AAAA-MM */
  month: string;
  /** AAAA-MM-DD; se marca en la cuadrícula */
  today: string;
  /** Texto para lectores de pantalla, p. ej. "Diciembre 2026" */
  label: string;
  /** Contenido de cada día del mes. Va bajo el número; un enlace `absolute inset-0` vuelve tocable toda la casilla */
  renderDay: (day: MonthCalendarDay) => React.ReactNode;
  className?: string;
};

/** Cuadrícula de un mes, de lunes a domingo. No conoce eventos: cada pantalla decide qué dibujar en el día. */
export function MonthCalendar({ month, today, label, renderDay, className }: Props) {
  return (
    <div className={cn("overflow-hidden rounded-xl border bg-card", className)}>
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr>
            {weekdayNames.map((name) => (
              <th key={name} scope="col" className="border-b py-2 text-xs font-bold text-muted-foreground uppercase">
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {monthWeeks(month).map((week) => (
            <tr key={week.map((day) => day.date).join()}>
              {week.map((day) => {
                const isToday = day.date === today;
                return (
                  <td key={day.date} className={cn("relative h-14 border-t border-l p-1 align-top first:border-l-0 md:h-28 md:p-1.5", !day.inMonth && "bg-muted/40 text-muted-foreground")}>
                    <time dateTime={day.date} className={cn("flex size-6 items-center justify-center rounded-full text-xs font-bold tabular-nums", isToday && "bg-primary text-primary-foreground")}>
                      {Number(day.date.slice(8))}
                    </time>
                    {day.inMonth && renderDay({ ...day, isToday })}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
