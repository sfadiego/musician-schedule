// Datos inventados
import { bandFormat, DEFAULT_MESSAGES, DEFAULT_QUOTE, pricingMode, type BandSettings, type BandSummary } from "@ensamble/shared";

export const bands: BandSummary[] = [
  { id: "band-1", name: "Grupo versátil", state: "Colima" },
  { id: "band-2", name: "Los Norteños del Valle", state: "Jalisco" },
  { id: "band-3", name: "Banda La Estrella" },
];

// Configuración de las agrupaciones del administrador de prueba: una completa y otra a medias
export const bandSettings: Record<string, BandSettings> = {
  "band-1": {
    identity: { name: "Grupo versátil", state: "Colima" },
    formats: [bandFormat.enum.versatile],
    pricing: { mode: pricingMode.enum.hour, hourPriceCents: 700_000, extraHourCents: null },
    managementFeeCents: 60_000,
    messages: DEFAULT_MESSAGES,
    quote: DEFAULT_QUOTE,
    logo: null,
  },
  "band-2": {
    identity: { name: "Los Norteños del Valle" },
    formats: [],
    pricing: { mode: pricingMode.enum.event, extraHourCents: null },
    managementFeeCents: null,
    messages: DEFAULT_MESSAGES,
    quote: DEFAULT_QUOTE,
    logo: null,
  },
};
