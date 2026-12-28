import { pesosToCents } from "@ensamble/shared";

const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

export const formatMoney = (cents: number) => money.format(cents / 100);

/** Lo escrito en un campo de dinero, aceptando "$" y comas. Con centavos o letras no vale: no se adivina. */
export const readPesos = (text: string) => pesosToCents(text.replace(/[$,\s]/g, ""));

/** Partes de una fecha en la zona indicada, para dibujar el bloque de fecha. */
export function formatDateParts(instant: string | Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone }).formatToParts(new Date(instant));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value.replace(".", "") ?? "";
  return { weekday: get("weekday"), day: get("day"), month: get("month"), year: get("year") };
}

export const formatTime = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(new Date(iso));

const weekday = new Intl.DateTimeFormat("es-MX", { weekday: "short", timeZone: "UTC" });
/** Nombres cortos de los días, de lunes a domingo */
export const weekdayNames = Array.from({ length: 7 }, (_, index) => weekday.format(new Date(Date.UTC(2026, 0, 5 + index))).replace(".", ""));

const longDay = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
/** "sábado 19 de diciembre", a partir de AAAA-MM-DD */
export const formatLongDay = (day: string) => longDay.format(new Date(`${day}T00:00:00Z`));

const shortDate = new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
/** "sáb, 12 de dic de 2026", a partir de AAAA-MM-DD */
export const formatShortDate = (day: string) => shortDate.format(new Date(`${day}T00:00:00Z`)).replaceAll(".", "");

const monthTitle = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric", timeZone: "UTC" });
/** "Diciembre 2026", a partir de AAAA-MM */
export function formatMonthTitle(month: string) {
  const text = monthTitle.format(new Date(`${month}-01T00:00:00Z`)).replace(" de ", " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Lo que muestra un campo de dinero: pesos sin símbolo, vacío si no hay monto. */
export const centsToText = (cents: number | null | undefined) => (cents === null || cents === undefined || Number.isNaN(cents) ? "" : String(cents / 100));
