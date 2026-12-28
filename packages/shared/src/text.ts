/** Para comparar y buscar sin contar mayúsculas, acentos ni espacios de más. */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").replace(/\s+/g, " ").trim().toLowerCase();
}
