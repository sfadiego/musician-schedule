// Simulado. Después llamará a /api/bands.
import type { BandSummary, StateName } from "@ensamble/shared";
import { normalizeText } from "@/lib/text";
import { bands } from "./mock";


export async function searchBands(query: string, state?: StateName): Promise<BandSummary[]> {
  const text = normalizeText(query);
  if (!text) return [];
  return bands.filter((band) => (!state || band.state === state) && normalizeText(band.name).includes(text));
}

/** Solo avisa, nunca bloquea (regla 2.2). Sin estado no hay aviso. */
export async function isBandNameTaken(name: string, state?: StateName): Promise<boolean> {
  if (!state) return false;
  return bands.some((band) => band.state === state && normalizeText(band.name) === normalizeText(name));
}

/** Simulado: no guarda nada. El administrador la aprobará cuando exista el backend (regla 2.8). */
export async function requestToJoin(bandId: string): Promise<void> {
  void bandId;
}
