"use client";

import type { Musician } from "@ensamble/shared";
import { ChipButton } from "@/components/ui/actions/chip-button";
import { Badge } from "@/components/ui/display/badge";
import { useForm } from "./event-form-context";

/** Un badge por instrumento. Resaltado, con el que toca en el evento; los que tienen lugar se tocan para cambiar. */
export function InstrumentBadges({ musician }: { musician: Musician }) {
  const { draft, team } = useForm();
  const entry = draft.musicians.find((item) => item.id === musician.id);
  // Un suplente puede ocupar un puesto que no es de sus instrumentos
  const shown = entry && !musician.instruments.includes(entry.instrument) ? [entry.instrument, ...musician.instruments] : musician.instruments;
  const options = entry && !entry.covers ? team.playingOptions(musician) : [];

  return shown.map((instrument) => {
    if (instrument === entry?.instrument)
      return (
        <Badge key={instrument} variant="secondary">
          <span className="sr-only">Toca </span>
          {instrument}
        </Badge>
      );
    if (options.includes(instrument))
      return (
        <ChipButton key={instrument} tone="neutral" className="-my-3" aria-label={`Cambiar a ${musician.name} a ${instrument}`} onClick={() => team.setInstrument(musician.id, instrument)}>
          {instrument}
        </ChipButton>
      );
    return (
      <Badge key={instrument} variant="neutral">
        {instrument}
      </Badge>
    );
  });
}
