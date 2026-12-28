import { normalizeText } from "./text";
import { z } from "zod";
import { instrumentList, personFields, requiredText } from "./auth";
import { role } from "./statuses";
import { stateName } from "./states";

// Perfil (reglas 2.9). El dinero va en centavos y se captura en pesos enteros.

/** Mis datos. El estado solo lo tiene el músico: el del administrador es el de su agrupación. */
export const myDataSchemas = {
  [role.enum.admin]: z.object({ ...personFields, instruments: instrumentList }).omit({ state: true }),
  [role.enum.musician]: z.object({ ...personFields, instruments: instrumentList.min(1, "Elige al menos un instrumento") }),
};
export type MyData = z.infer<(typeof myDataSchemas)["musician"]>;

export const bandIdentitySchema = z.object({
  name: requiredText("Escribe el nombre de tu agrupación"),
  state: stateName.optional(),
});
export type BandIdentity = z.infer<typeof bandIdentitySchema>;

export const bandFormat = z.enum(["norteno", "banda", "versatile", "salsa", "other"]);
export type BandFormat = z.infer<typeof bandFormat>;
export const bandFormatsSchema = z.array(bandFormat).min(1, "Elige al menos un formato");

/** Mismo nombre sin contar mayúsculas, acentos ni espacios de más (reglas 2.2) */
export function isSameBandName(a: string, b: string): boolean {
  return normalizeText(a) === normalizeText(b);
}

/** Nadie administra dos agrupaciones con el mismo nombre */
export const OWN_BAND_NAME_ERROR = "Ya administras una agrupación con ese nombre";

/** El logotipo guardado: la imagen como data URL, o `null` al quitarlo */
export const logoSchema = z.string().startsWith("data:image/", "No pudimos leer la imagen").nullable();

/** Al crear una agrupación se elige también el formato (reglas 2.3); el logotipo es opcional */
export const newBandSchema = bandIdentitySchema.extend({ formats: bandFormatsSchema, logo: logoSchema });
export type NewBand = z.infer<typeof newBandSchema>;

const invalidPrice = "Escribe un precio en pesos, mayor que 0";
const priceCents = z.number(invalidPrice).int(invalidPrice).positive(invalidPrice).multipleOf(100, invalidPrice);

const invalidHours = "Las horas deben ser mayores que 0";

export const pricingMode = z.enum(["hour", "event"]);
export type PricingMode = z.infer<typeof pricingMode>;

/** Se conservan los campos de las dos formas de cobro; solo se exigen los de la elegida. */
export const bandPricingSchema = z
  .object({
    mode: pricingMode,
    hourPriceCents: priceCents.optional(),
    eventPriceCents: priceCents.optional(),
    eventHours: z.number(invalidHours).positive(invalidHours).multipleOf(0.5, "Usa horas completas o medias").optional(),
    /** `null`: toma el precio de la hora normal */
    extraHourCents: priceCents.nullable(),
  })
  .superRefine((pricing, context) => {
    const required = pricing.mode === pricingMode.enum.hour ? (["hourPriceCents"] as const) : (["eventPriceCents", "eventHours"] as const);
    for (const field of required) {
      if (pricing[field] === undefined) context.addIssue({ code: "custom", path: [field], message: "Falta este dato" });
    }
  });
export type BandPricing = z.infer<typeof bandPricingSchema>;

const invalidFee = "Escribe una cuota en pesos; puede ser 0";
export const managementFeeSchema = z.number(invalidFee).int(invalidFee).min(0, invalidFee).multipleOf(100, invalidFee);

export const messageVariable = z.enum(["tipo", "fecha", "lugar", "llegada", "inicio", "horas", "ropa", "musicos", "nombre"]);
export type MessageVariable = z.infer<typeof messageVariable>;

const template = z.string().refine((value) => value.trim() !== "", "El mensaje no puede quedar vacío");
export const messageTemplatesSchema = z.object({ group: template, musician: template });
export type MessageTemplates = z.infer<typeof messageTemplatesSchema>;

/** Textos originales (regla 1.6): sin precios ni pagos */
export const DEFAULT_MESSAGES: MessageTemplates = {
  group: "{tipo}\nFecha: {fecha}\nLugar: {lugar}\nLlegada {llegada}, inicio {inicio} ({horas} h)\nRopa: {ropa}\nMúsicos: {musicos}\nConfirmen asistencia.",
  musician: "Hola {nombre}, te invito a este evento: {tipo}\nFecha: {fecha}\nLugar: {lugar}\nLlegada {llegada}, inicio {inicio} ({horas} h)\nRopa: {ropa}\n¿Confirmas tu asistencia?",
};

/** Cambia cada `{variable}` conocida por su valor; lo demás queda como está escrito. */
export function fillMessageTemplate(template: string, values: Record<MessageVariable, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const variable = messageVariable.safeParse(name);
    return variable.success ? values[variable.data] : match;
  });
}

/** Pone `inserted` en lugar de lo seleccionado entre `start` y `end`; `cursor` es dónde queda después. */
export function insertText(text: string, start: number, end: number, inserted: string): { text: string; cursor: number } {
  return { text: text.slice(0, start) + inserted + text.slice(end), cursor: start + inserted.length };
}

/** Agrega al final, en un renglón nuevo si ya había texto */
export function appendLine(text: string, inserted: string): { text: string; cursor: number } {
  const separator = text === "" || text.endsWith("\n") ? "" : "\n";
  return insertText(text, text.length, text.length, separator + inserted);
}

export const CONDITIONS_MAX = 600;
const invalidDays = "La vigencia es de 1 día o más";
export const quoteSettingsSchema = z.object({
  validityDays: z.number(invalidDays).int(invalidDays).min(1, invalidDays),
  conditions: z.string().max(CONDITIONS_MAX, `Máximo ${CONDITIONS_MAX} caracteres`),
});
export type QuoteSettings = z.infer<typeof quoteSettingsSchema>;

export const DEFAULT_QUOTE: QuoteSettings = {
  validityDays: 7,
  conditions:
    "En caso de cancelación, la devolución del anticipo se acuerda con el administrador.\nEl saldo se paga en una sola exhibición.\nLas horas extra se cobran al precio indicado.",
};

export const LOGO_MAX_BYTES = 2 * 1024 * 1024;
export const logoType = z.enum(["image/png", "image/jpeg"]);
/** Lo que se revisa del archivo antes de aceptarlo como logotipo */
export const logoFileSchema = z.object({
  type: z.enum(logoType.options, "El logotipo debe ser PNG o JPG"),
  size: z.number().max(LOGO_MAX_BYTES, "El logotipo no puede pesar más de 2 MB"),
});

/** Configuración guardada de una agrupación. Una nueva todavía puede no tener formatos, precio ni cuota. */
export type BandSettings = {
  identity: BandIdentity;
  formats: BandFormat[];
  pricing: BandPricing;
  managementFeeCents: number | null;
  messages: MessageTemplates;
  quote: QuoteSettings;
  /** Imagen como data URL; `null` sin logotipo */
  logo: string | null;
};

/** Pesos enteros escritos por la persona. `undefined` si no es un entero de 0 en adelante. */
export function pesosToCents(text: string): number | undefined {
  const digits = text.trim();
  return /^\d+$/.test(digits) ? Number(digits) * 100 : undefined;
}

/** Lo escrito en Cobro, tal como está en los campos */
export type PricingDraft = { mode: PricingMode; hourPrice: string; eventPrice: string; eventHours: string; extraHour: string };

/**
 * De los campos a lo que se guarda. Un texto inválido queda como `NaN` para que el esquema lo marque;
 * en la forma de cobro que no está elegida se descarta, porque su campo no se ve.
 */
export function pricingFromDraft(draft: PricingDraft): BandPricing {
  const byHour = draft.mode === pricingMode.enum.hour;
  const read = (text: string, active: boolean, parse: (value: string) => number | undefined) => {
    if (text.trim() === "") return undefined;
    const value = parse(text);
    if (value !== undefined && value > 0) return value;
    return active ? Number.NaN : undefined;
  };
  const hours = (text: string) => (Number.isFinite(Number(text)) && Number(text) % 0.5 === 0 ? Number(text) : undefined);
  const extra = draft.extraHour.trim() === "" ? null : (pesosToCents(draft.extraHour) ?? Number.NaN);
  return {
    mode: draft.mode,
    hourPriceCents: read(draft.hourPrice, byHour, pesosToCents),
    eventPriceCents: read(draft.eventPrice, !byHour, pesosToCents),
    eventHours: read(draft.eventHours, !byHour, hours),
    extraHourCents: extra,
  };
}

/** Hora extra cuando no se escribe otra: la hora normal; por evento, el precio entre sus horas, al peso. */
export function suggestedExtraHourCents({ mode, hourPriceCents, eventPriceCents, eventHours }: BandPricing): number | undefined {
  if (mode === pricingMode.enum.hour) return hourPriceCents;
  if (!eventPriceCents || !eventHours) return undefined;
  return Math.round(eventPriceCents / eventHours / 100) * 100;
}

/** Con formato, precio de cobro y cuota ya se pueden dar de alta eventos (reglas 2.9). */
export function isSettingsComplete({ formats, pricing, managementFeeCents }: BandSettings): boolean {
  return formats.length > 0 && managementFeeCents !== null && bandPricingSchema.safeParse(pricing).success;
}
