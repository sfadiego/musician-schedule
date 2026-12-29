"use client";

import { TriangleAlertIcon } from "lucide-react";
import { extraPositions, uncoveredRegulars, vacantPositions } from "@ensamble/shared";
import { formatLabels } from "@/features/bands/format-labels";
import { useForm } from "./event-form-context";

const counted = (list: { instrument: string; count: number }[]) => list.map(({ instrument, count }) => `${instrument} (${count})`).join(", ");

/** Lo que le falta a la alineación del evento. Avisa sin impedir continuar (reglas 2.6). */
export function LineupWarnings() {
  const { draft, team, shortfall } = useForm();
  const uncovered = uncoveredRegulars(team.musicians, draft.musicians);
  const vacancies = vacantPositions(draft.positions, team.taken.map((instrument) => ({ instrument })), uncovered);
  const extras = extraPositions(draft.positions, team.taken);
  const { required, marked, missing, removed } = shortfall;
  if (!missing && !removed.length && !uncovered.length && !vacancies.length && !extras.length) return null;

  return (
    <div className="flex gap-2 rounded-lg bg-warning-muted p-3 text-sm text-warning">
      <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <div>
        {missing > 0 && draft.format && (
          <p className="font-semibold">
            El formato {formatLabels[draft.format]} lleva {required} músicos y hay {marked} {marked === 1 ? "marcado" : "marcados"}.
          </p>
        )}
        {removed.length > 0 && <p>Quitaste de la alineación: {counted(removed)}.</p>}
        {uncovered.length > 0 && <p>Sin marcar: {uncovered.map((musician) => `${musician.name} (${musician.instrument})`).join(", ")}.</p>}
        {vacancies.length > 0 && <p>Lugares vacantes: {counted(vacancies)}.</p>}
        {extras.length > 0 && <p>Sobran: {counted(extras)}.</p>}
      </div>
    </div>
  );
}
