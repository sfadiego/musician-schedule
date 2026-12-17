const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

export const formatMoney = (cents: number) => money.format(cents / 100);

/** Partes de una fecha en la zona indicada, para dibujar el bloque de fecha. */
export function formatDateParts(iso: string, timeZone: string) {
  const parts = new Intl.DateTimeFormat("es-MX", { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone }).formatToParts(new Date(iso));
  const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value.replace(".", "") ?? "";
  return { weekday: get("weekday"), day: get("day"), month: get("month"), year: get("year") };
}

export const formatTime = (iso: string, timeZone: string) =>
  new Intl.DateTimeFormat("es-MX", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone }).format(new Date(iso));
