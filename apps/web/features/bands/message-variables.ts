import { messageTemplatesSchema, messageVariable, type MessageTemplates, type MessageVariable } from "@ensamble/shared";

export const variableLabels: Record<MessageVariable, string> = {
  [messageVariable.enum.tipo]: "Tipo",
  [messageVariable.enum.fecha]: "Fecha",
  [messageVariable.enum.lugar]: "Lugar",
  [messageVariable.enum.llegada]: "Llegada",
  [messageVariable.enum.inicio]: "Inicio",
  [messageVariable.enum.horas]: "Horas",
  [messageVariable.enum.ropa]: "Ropa",
  [messageVariable.enum.musicos]: "Músicos",
  [messageVariable.enum.nombre]: "Nombre del músico",
};

/** Evento inventado para la vista previa */
export const exampleValues: Record<MessageVariable, string> = {
  [messageVariable.enum.tipo]: "Boda",
  [messageVariable.enum.fecha]: "sáb, 12 de dic de 2026",
  [messageVariable.enum.lugar]: "Jardín Los Olivos",
  [messageVariable.enum.llegada]: "20:00",
  [messageVariable.enum.inicio]: "21:00",
  [messageVariable.enum.horas]: "4",
  [messageVariable.enum.ropa]: "Formal",
  [messageVariable.enum.musicos]: "Ana, Luis, Marco",
  [messageVariable.enum.nombre]: "Luis",
};

/** A quién va cada plantilla */
export const audience = messageTemplatesSchema.keyof().enum;
export type Audience = keyof MessageTemplates;

export const audienceOptions: { value: Audience; label: string; fieldLabel: string }[] = [
  { value: audience.group, label: "Al grupo", fieldLabel: "Al grupo y detalle del evento" },
  { value: audience.musician, label: "A un músico", fieldLabel: "Invitación a un músico" },
];

/** El nombre solo tiene sentido al invitar a uno; la lista de músicos, al escribir al grupo */
export const variablesFor = (to: Audience) => messageVariable.options.filter((variable) => variable !== (to === audience.group ? messageVariable.enum.nombre : messageVariable.enum.musicos));
