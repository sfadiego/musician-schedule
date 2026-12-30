import { z } from "zod";
import { instrumentList, personFields } from "./auth";

/** Cómo cobra cada músico (reglas 1.3): por hora tocada o un monto por evento */
export const payMode = z.enum(["hour", "event"]);
export type PayMode = z.infer<typeof payMode>;

export const musicianPaySchema = z.object({ mode: payMode, rateCents: z.number().int().min(0) });
export type MusicianPay = z.infer<typeof musicianPaySchema>;

/** La ficha de un músico en una agrupación */
export const musicianSchema = z.object({
  id: z.string(),
  name: z.string(),
  phone: z.string(),
  /** El primero es el principal */
  instruments: instrumentList.min(1),
  pay: musicianPaySchema,
  isRegular: z.boolean(),
  isRegistered: z.boolean(),
});
export type Musician = z.infer<typeof musicianSchema>;

const invalidRate = "Escribe el sueldo en pesos, mayor que 0";

/** Alta rápida desde el evento: cobra por hora */
export const newMusicianSchema = z.object({
  name: personFields.name,
  phone: personFields.phone,
  instruments: instrumentList.min(1, "Elige al menos un instrumento"),
  hourRateCents: z.number(invalidRate).int(invalidRate).positive(invalidRate).multipleOf(100, invalidRate),
});
export type NewMusician = z.infer<typeof newMusicianSchema>;
