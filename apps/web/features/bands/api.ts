// Simulado. Después llamará a /api/bands.
import type { BandFormat, BandSettings, BandSummary, StateName } from "@ensamble/shared";
import { simulatedDelay } from "@/lib/simulated-delay";
import { normalizeText } from "@/lib/text";
import { bandSettings, bands } from "./mock";

export async function searchBands(query: string, state?: StateName): Promise<BandSummary[]> {
  const text = normalizeText(query);
  if (!text) return [];
  return bands.filter((band) => (!state || band.state === state) && normalizeText(band.name).includes(text));
}

/** Solo avisa, nunca bloquea (regla 2.2). Sin estado no hay aviso. `ownBandId` evita que una agrupación se avise a sí misma. */
export async function isBandNameTaken(name: string, state?: StateName, ownBandId?: string): Promise<boolean> {
  if (!state) return false;
  return bands.some((band) => band.id !== ownBandId && band.state === state && normalizeText(band.name) === normalizeText(name));
}

/** Simulado: no guarda nada. El administrador la aprobará cuando exista el backend (regla 2.8). */
export async function requestToJoin(bandId: string): Promise<void> {
  void bandId;
}

/** Configuración de una agrupación. Se conserva en el navegador hasta recargar. */
export async function getBandSettings(bandId: string): Promise<BandSettings> {
  await simulatedDelay();
  return structuredClone(findSettings(bandId));
}

/** Guarda una sola sección, para que guardar una no pise las demás. */
export async function saveBandSection<K extends keyof BandSettings>(bandId: string, section: K, value: BandSettings[K]): Promise<void> {
  // Se escribe antes de esperar: así dos guardados quedan en el orden en que se pidieron
  findSettings(bandId)[section] = structuredClone(value);
  await simulatedDelay();
}

function findSettings(bandId: string): BandSettings {
  const settings = bandSettings[bandId];
  if (!settings) throw new Error("No encontramos la agrupación");
  return settings;
}

export type AdminBand = { id: string; name: string; formats: BandFormat[] };

/** Agrupaciones que administra la persona, con su nombre y formatos guardados. */
export async function getAdminBands(): Promise<AdminBand[]> {
  await simulatedDelay();
  return Object.entries(bandSettings).map(([id, { identity, formats }]) => ({ id, name: identity.name, formats: [...formats] }));
}
