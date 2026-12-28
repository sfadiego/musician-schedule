// Cálculos de calendario sin negocio. Los días se llaman AAAA-MM-DD y los meses AAAA-MM.

export type CalendarDay = { date: string; inMonth: boolean };

const pad = (value: number) => String(value).padStart(2, "0");

/** Día de un instante en la zona dada. Un evento que cruza la medianoche cuenta en su día de inicio. */
export function dayKey(instant: string | Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone }).formatToParts(new Date(instant));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Si termina en un día distinto al que empieza */
export const crossesMidnight = (startsAt: string, endsAt: string, timeZone: string) => dayKey(startsAt, timeZone) !== dayKey(endsAt, timeZone);

export const monthOf = (day: string) => day.slice(0, 7);

function parseMonth(month: string) {
  const match = /^(\d{4})-(\d{2})$/.exec(month);
  const result = match ? { year: Number(match[1]), month: Number(match[2]) } : null;
  if (!result || result.month < 1 || result.month > 12) throw new Error(`Mes inválido: ${month}`);
  return result;
}

export function shiftMonth(month: string, delta: number) {
  const { year, month: number } = parseMonth(month);
  const date = new Date(Date.UTC(year, number - 1 + delta, 1));
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}`;
}

/** Semanas del mes, con lunes primero. Completa con días de los meses vecinos. */
export function monthWeeks(month: string): CalendarDay[][] {
  const { year, month: number } = parseMonth(month);
  const offset = (new Date(Date.UTC(year, number - 1, 1)).getUTCDay() + 6) % 7;
  const daysInMonth = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const weeks: CalendarDay[][] = [];
  for (let week = 0; week < Math.ceil((offset + daysInMonth) / 7); week++) {
    weeks.push(
      Array.from({ length: 7 }, (_, weekday) => {
        const date = new Date(Date.UTC(year, number - 1, 1 - offset + week * 7 + weekday));
        const day = `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())}`;
        return { date: day, inMonth: monthOf(day) === month };
      }),
    );
  }
  return weeks;
}
