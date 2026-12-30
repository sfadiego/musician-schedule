import { cn } from "@/lib/utils";

export type DetailRow = { label: string; value: React.ReactNode };

/** Renglones de dato y valor, con el valor alineado a la derecha. */
export function DetailRows({ rows, className }: { rows: DetailRow[]; className?: string }) {
  return (
    <dl className={cn("flex flex-col gap-1 text-sm", className)}>
      {rows.map(({ label, value }) => (
        <div key={label} className="flex justify-between gap-3">
          <dt className="shrink-0 font-semibold text-muted-foreground">{label}</dt>
          <dd className="min-w-0 text-right wrap-anywhere tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
