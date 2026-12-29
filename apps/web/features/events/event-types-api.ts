// Simulado. Lo agregado vive en el navegador hasta recargar.
import { isSameName } from "@ensamble/shared";

const commonTypes = ["Boda", "XV años", "Evento de empresa", "Fiesta"];
const added: Record<string, string[]> = {};

/** Los comunes y los que esta agrupación ha agregado. */
export async function getEventTypes(bandId: string): Promise<string[]> {
  return [...commonTypes, ...(added[bandId] ?? [])];
}

export async function addEventType(bandId: string, name: string): Promise<void> {
  const list = (added[bandId] ??= []);
  if (![...commonTypes, ...list].some((type) => isSameName(type, name))) list.push(name);
}
