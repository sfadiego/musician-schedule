/** Para comparar y buscar sin importar acentos ni mayúsculas. */
export function normalizeText(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").trim().toLowerCase();
}
