import type { PublishField } from "@ensamble/shared";

/** Lo que se pide para publicar, como se le dice a la persona */
export const publishLabels: Record<PublishField, string> = {
  client: "Cliente",
  date: "Fecha",
  place: "Lugar",
  schedule: "Horario",
  hours: "Horas contratadas",
  price: "Precio final",
  deposit: "Anticipo válido",
  musicians: "Al menos un músico",
};
