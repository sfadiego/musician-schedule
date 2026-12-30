import type { EventClash } from "@ensamble/shared";
import { formatShortDate, formatTime } from "@/lib/format";

/** Con qué choca el evento. La app avisa y el administrador decide. */
export function ClashNotice({ clashes }: { clashes: EventClash[] }) {
  return (
    <section aria-label="Choque de horario" className="mb-4 rounded-2xl bg-destructive/10 p-3 text-sm font-semibold text-destructive">
      <ul className="flex flex-col gap-1">
        {clashes.map((clash) => (
          <li key={clash.id}>
            Choque: {clash.musicians.join(", ")} también {clash.musicians.length === 1 ? "está" : "están"} en {clash.type} de {clash.bandName}, {formatShortDate(clash.startsAt.slice(0, 10))}, {formatTime(clash.startsAt, clash.timeZone)}.
          </li>
        ))}
      </ul>
    </section>
  );
}
