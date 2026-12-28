"use client";

import { MessageCircleIcon } from "lucide-react";
import { fillMessageTemplate, type Musician } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { ExternalButtonLink } from "@/components/ui/actions/button-link";
import { formatShortDate } from "@/lib/format";
import { useForm } from "./event-form-context";

/** Invitación por WhatsApp a quien no está registrado, sin precios ni pagos (reglas 1.6). */
export function InviteButton({ musician }: { musician: Musician }) {
  const { draft, settings } = useForm();
  const { date, place, arrival, start, hours } = draft;
  const label = `Invitar a ${musician.name} por WhatsApp`;

  // Sin estos datos el mensaje saldría con huecos
  if (!date || !place || !arrival || !start || !hours) {
    return (
      <Button type="button" variant="outline" size="icon" disabled aria-label={label} title="Completa fecha, lugar, horario y horas">
        <MessageCircleIcon />
      </Button>
    );
  }
  const message = fillMessageTemplate(settings.messages.musician, {
    tipo: draft.type || "Evento",
    fecha: formatShortDate(date),
    lugar: place,
    llegada: arrival,
    inicio: start,
    horas: String(hours),
    ropa: draft.clothes || "por definir",
    musicos: draft.musicians.map((item) => item.name).join(", "),
    nombre: musician.name,
  });
  return (
    <ExternalButtonLink href={`https://wa.me/?text=${encodeURIComponent(message)}`} variant="outline" size="icon" aria-label={label} title={label}>
      <MessageCircleIcon />
    </ExternalButtonLink>
  );
}
