/** Para comparar y buscar sin contar mayúsculas, acentos ni espacios de más. */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/\s+/g, " ").trim().toLowerCase();
}

/** Mismo nombre sin contar mayúsculas, acentos ni espacios de más (reglas 2.2) */
export const isSameName = (a: string, b: string) => normalizeText(a) === normalizeText(b);
