// Simulado. El catálogo se compartirá con el alta de músicos.
import { normalizeText } from "@ensamble/shared";
import { instruments } from "./mock";

export async function searchInstruments(query: string): Promise<string[]> {
  const text = normalizeText(query);
  return instruments.filter((name) => normalizeText(name).includes(text));
}

/** Sin revisión por ahora: cualquiera puede agregar al catálogo (spec 001, CA-10). */
export async function addInstrument(name: string): Promise<void> {
  if (!instruments.some((item) => normalizeText(item) === normalizeText(name))) instruments.push(name.trim());
}
