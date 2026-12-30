// Simulado. El catálogo se compartirá con el alta de músicos.
import { normalizeText, payMode, type Musician, type NewMusician } from "@ensamble/shared";
import { simulatedDelay } from "@/lib/simulated-delay";
import { bandMusicians, instruments } from "./mock";

export async function searchInstruments(query: string): Promise<string[]> {
  const text = normalizeText(query);
  return instruments.filter((name) => normalizeText(name).includes(text));
}

/** Sin revisión por ahora: cualquiera puede agregar al catálogo (spec 001, CA-10). */
export async function addInstrument(name: string): Promise<void> {
  if (!instruments.some((item) => normalizeText(item) === normalizeText(name))) instruments.push(name.trim());
}

export async function getMusicians(bandId: string): Promise<Musician[]> {
  await simulatedDelay();
  return structuredClone(bandMusicians[bandId] ?? []);
}

/** Alta rápida desde un evento: cobra por hora, sin ser de planta ni estar registrado. Vive en el navegador hasta recargar. */
export async function addMusician(bandId: string, { name, phone, instruments, hourRateCents }: NewMusician): Promise<Musician> {
  await simulatedDelay();
  const added = { id: `m-new-${Date.now()}`, name, phone, instruments, pay: { mode: payMode.enum.hour, rateCents: hourRateCents }, isRegular: false, isRegistered: false };
  (bandMusicians[bandId] ??= []).push(added);
  return { ...added };
}
