// Simulado. Después llamará a /api/bands.
import { DEFAULT_MESSAGES, DEFAULT_QUOTE, isSameName, NEW_BAND_PREFIX, pricingMode, normalizeText } from "@ensamble/shared";
import type { BandFormat, BandSettings, BandSummary, NewBand, StateName } from "@ensamble/shared";
import { simulatedDelay } from "@/lib/simulated-delay";
import { bandSettings, bands, lineups } from "./mock";

export async function searchBands(query: string, state?: StateName): Promise<BandSummary[]> {
  const text = normalizeText(query);
  if (!text) return [];
  return bands.filter((band) => (!state || band.state === state) && normalizeText(band.name).includes(text));
}

/** Solo avisa, nunca bloquea (regla 2.2). Sin estado no hay aviso. `ownBandId` evita que una agrupación se avise a sí misma. */
export async function isBandNameTaken(name: string, state?: StateName, ownBandId?: string): Promise<boolean> {
  if (!state) return false;
  return bands.some((band) => band.id !== ownBandId && band.state === state && isSameName(band.name, name));
}

/** Si la persona ya administra otra agrupación con ese nombre: ahí sí se bloquea (regla 2.2). */
export function isOwnBandName(name: string, ownBandId?: string): boolean {
  return Object.entries(bandSettings).some(([id, { identity }]) => id !== ownBandId && isSameName(identity.name, name));
}

/** Simulado: no guarda nada. El administrador la aprobará cuando exista el backend (regla 2.8). */
export async function requestToJoin(bandId: string): Promise<void> {
  void bandId;
}

/** Simulado: la agrupación nueva vive en el navegador hasta recargar. */
export async function createBand(band: NewBand): Promise<{ id: string }> {
  await simulatedDelay();
  const id = `${NEW_BAND_PREFIX}${Date.now()}`;
  addBand(id, band);
  return { id };
}

/** Cambia los datos con los que se creó una agrupación. */
export async function updateBand(id: string, { name, state, formats, logo }: NewBand): Promise<void> {
  await saveBandSection(id, "identity", { name, state });
  await saveBandSection(id, "formats", formats);
  await saveBandSection(id, "logo", logo);
}

/** Tras recargar, la agrupación creada que está abierta vuelve vacía. */
export function restoreBand(id: string, name: string) {
  if (id.startsWith(NEW_BAND_PREFIX) && !bandSettings[id]) addBand(id, { name, formats: [], logo: null });
}

function addBand(id: string, { name, state, formats, logo }: NewBand) {
  bands.push({ id, name, state });
  bandSettings[id] = {
    identity: { name, state },
    formats: [...formats],
    pricing: { mode: pricingMode.enum.hour, extraHourCents: null },
    managementFeeCents: 0,
    messages: DEFAULT_MESSAGES,
    quote: DEFAULT_QUOTE,
    logo,
  };
}

/** Configuración de una agrupación. Se conserva en el navegador hasta recargar. */
export async function getBandSettings(bandId: string): Promise<BandSettings> {
  await simulatedDelay();
  return structuredClone(findSettings(bandId));
}

/** Guarda una sola sección, para que guardar una no pise las demás. */
export async function saveBandSection<K extends keyof BandSettings>(bandId: string, section: K, value: BandSettings[K]): Promise<void> {
  // Se escribe antes de esperar: así dos guardados quedan en el orden en que se pidieron
  const settings = findSettings(bandId);
  settings[section] = structuredClone(value);
  // La búsqueda y el aviso de nombre repetido deben ver el nombre nuevo
  if (section === "identity") Object.assign(bands.find((band) => band.id === bandId) ?? {}, { state: undefined }, settings.identity);
  await simulatedDelay();
}

function findSettings(bandId: string): BandSettings {
  const settings = bandSettings[bandId];
  if (!settings) throw new Error("No encontramos la agrupación");
  return settings;
}

export type AdminBand = { id: string; name: string; formats: BandFormat[]; logo: string | null };

/** Agrupaciones que administra la persona, con su nombre, formatos y logotipo guardados. */
export async function getAdminBands(): Promise<AdminBand[]> {
  await simulatedDelay();
  return Object.entries(bandSettings).map(([id, { identity, formats, logo }]) => ({ id, name: identity.name, formats: [...formats], logo }));
}

/** La alineación base de un formato: cuántos puestos hay por instrumento. */
export async function getLineup(format: BandFormat): Promise<Record<string, number>> {
  return { ...lineups[format] };
}
