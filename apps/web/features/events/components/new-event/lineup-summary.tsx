import { CheckIcon } from "lucide-react";
import type { lineupProgress, removedPositions } from "@ensamble/shared";

type Props = { progress: ReturnType<typeof lineupProgress>; removed: ReturnType<typeof removedPositions> };

/** En una línea, si la alineación está completa, cuánto falta o cuánto sobra. Avisa sin impedir continuar. */
export function LineupSummary({ progress: { filled, total, missing, extra }, removed }: Props) {
  return (
    <div role="status" className="flex flex-col gap-1 text-sm">
      <p className="flex flex-wrap items-center justify-between gap-x-3">
        {missing || extra ? (
          <span className="font-semibold text-warning">{[missing && `Faltan ${missing}`, extra && `Sobran ${extra}`].filter(Boolean).join(" · ")}</span>
        ) : (
          <span className="flex items-center gap-1.5 font-semibold text-success">
            <CheckIcon className="size-4" aria-hidden="true" />
            Alineación completa
          </span>
        )}
        <span className="text-muted-foreground">
          {filled} de {total}
        </span>
      </p>
      {removed.length > 0 && <p className="text-warning">Quitaste del formato: {removed.map(({ instrument, count }) => `${instrument} (${count})`).join(", ")}.</p>}
    </div>
  );
}
