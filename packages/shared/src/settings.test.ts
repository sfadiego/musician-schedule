import { describe, expect, it } from "vitest";
import {
  bandPricingSchema,
  fillMessageTemplate,
  insertText,
  isSameBandName,
  messageVariable,
  isSettingsComplete,
  managementFeeSchema,
  myDataSchemas,
  pesosToCents,
  pricingFromDraft,
  suggestedExtraHourCents,
  DEFAULT_MESSAGES,
  DEFAULT_QUOTE,
  type BandPricing,
  type BandSettings,
  appendLine,
} from "./settings";
import { combineSaveStatus } from "./ui";

const byHour: BandPricing = { mode: "hour", hourPriceCents: 700_000, extraHourCents: null };
const byEvent: BandPricing = { mode: "event", eventPriceCents: 1_000_000, eventHours: 4, extraHourCents: null };
const complete: BandSettings = {
  identity: { name: "Grupo de prueba" },
  formats: ["banda"],
  pricing: byHour,
  managementFeeCents: 60_000,
  messages: DEFAULT_MESSAGES,
  quote: DEFAULT_QUOTE,
  logo: null,
};

describe("pesosToCents", () => {
  it("convierte pesos enteros a centavos", () => {
    expect(pesosToCents(" 7000 ")).toBe(700_000);
    expect(pesosToCents("0")).toBe(0);
  });

  it("rechaza vacío, centavos, negativos y texto", () => {
    for (const text of ["", "10.5", "-1", "1e3", "mil"]) expect(pesosToCents(text)).toBeUndefined();
  });
});

describe("suggestedExtraHourCents", () => {
  it("por hora toma el precio de la hora", () => {
    expect(suggestedExtraHourCents(byHour)).toBe(700_000);
  });

  it("por evento divide el precio entre las horas", () => {
    expect(suggestedExtraHourCents(byEvent)).toBe(250_000);
  });

  it("redondea al peso", () => {
    expect(suggestedExtraHourCents({ ...byEvent, eventHours: 3 })).toBe(333_300);
  });

  it("admite medias horas", () => {
    expect(suggestedExtraHourCents({ ...byEvent, eventHours: 4.5 })).toBe(222_200);
  });

  it("sin precio o sin horas no sugiere nada", () => {
    expect(suggestedExtraHourCents({ ...byEvent, eventHours: undefined })).toBeUndefined();
    expect(suggestedExtraHourCents({ mode: "hour", extraHourCents: null })).toBeUndefined();
  });
});

describe("montos válidos", () => {
  it("la cuota admite 0, pero no negativos ni centavos", () => {
    expect(managementFeeSchema.safeParse(0).success).toBe(true);
    expect(managementFeeSchema.safeParse(-100).success).toBe(false);
    expect(managementFeeSchema.safeParse(150).success).toBe(false);
  });

  it("el precio debe ser mayor que 0", () => {
    expect(bandPricingSchema.safeParse({ ...byHour, hourPriceCents: 0 }).success).toBe(false);
  });

  it("solo exige los datos de la forma de cobro elegida", () => {
    expect(bandPricingSchema.safeParse(byEvent).success).toBe(true);
    expect(bandPricingSchema.safeParse({ ...byEvent, mode: "hour" }).success).toBe(false);
  });
});

describe("isSettingsComplete", () => {
  it("completa con formato, precio y cuota, también si la cuota es 0", () => {
    expect(isSettingsComplete(complete)).toBe(true);
    expect(isSettingsComplete({ ...complete, managementFeeCents: 0 })).toBe(true);
  });

  it("incompleta si falta alguno", () => {
    expect(isSettingsComplete({ ...complete, formats: [] })).toBe(false);
    expect(isSettingsComplete({ ...complete, managementFeeCents: null })).toBe(false);
    expect(isSettingsComplete({ ...complete, pricing: { ...byEvent, eventHours: undefined } })).toBe(false);
  });
});

describe("myDataSchemas", () => {
  const person = { name: "Persona de prueba", phone: "55 1234 5678", instruments: [] };

  it("el músico necesita un instrumento; el administrador no", () => {
    expect(myDataSchemas.musician.safeParse(person).success).toBe(false);
    expect(myDataSchemas.admin.safeParse(person).success).toBe(true);
  });

  it("el administrador no guarda estado y el teléfono queda sin espacios", () => {
    expect(myDataSchemas.admin.parse({ ...person, state: "Jalisco" })).toEqual({ ...person, phone: "5512345678" });
  });
});

describe("pricingFromDraft", () => {
  const draft = { mode: "hour" as const, hourPrice: "7000", eventPrice: "", eventHours: "", extraHour: "" };

  it("convierte a centavos y deja la hora extra automática", () => {
    expect(pricingFromDraft(draft)).toEqual({ mode: "hour", hourPriceCents: 700_000, extraHourCents: null });
  });

  it("conserva lo capturado en la otra forma de cobro", () => {
    expect(pricingFromDraft({ ...draft, eventPrice: "10000", eventHours: "4.5" })).toMatchObject({ eventPriceCents: 1_000_000, eventHours: 4.5 });
  });

  it("lo inválido de la forma elegida no pasa el esquema", () => {
    for (const hourPrice of ["0", "10.5", "mil", ""]) expect(bandPricingSchema.safeParse(pricingFromDraft({ ...draft, hourPrice })).success).toBe(false);
    expect(bandPricingSchema.safeParse(pricingFromDraft({ ...draft, extraHour: "-5" })).success).toBe(false);
    expect(bandPricingSchema.safeParse(pricingFromDraft({ ...draft, mode: "event", eventPrice: "10000", eventHours: "1.2" })).success).toBe(false);
  });

  it("lo inválido de la otra forma no impide guardar", () => {
    expect(bandPricingSchema.safeParse(pricingFromDraft({ ...draft, eventHours: "x" })).success).toBe(true);
  });
});

describe("mensajes de error", () => {
  it("un monto o unas horas inválidos se explican en español", () => {
    const draft = { mode: "event" as const, hourPrice: "", eventPrice: "mil", eventHours: "x", extraHour: "x" };
    const issues = bandPricingSchema.safeParse(pricingFromDraft(draft)).error?.issues ?? [];
    expect(Object.fromEntries(issues.map((issue) => [issue.path[0], issue.message]))).toEqual({
      eventPriceCents: "Escribe un precio en pesos, mayor que 0",
      eventHours: "Las horas deben ser mayores que 0",
      extraHourCents: "Escribe un precio en pesos, mayor que 0",
    });
    expect(managementFeeSchema.safeParse(Number.NaN).error?.issues[0].message).toBe("Escribe una cuota en pesos; puede ser 0");
  });
});

describe("mensajes de WhatsApp", () => {
  const values = Object.fromEntries(messageVariable.options.map((name) => [name, name.toUpperCase()])) as Record<(typeof messageVariable.options)[number], string>;

  it("cambia las variables conocidas y deja lo demás", () => {
    expect(fillMessageTemplate("{tipo} en {lugar}, {tipo} {precio} {}", values)).toBe("TIPO en LUGAR, TIPO {precio} {}");
  });

  it("los textos originales solo usan variables conocidas y no hablan de dinero", () => {
    for (const text of Object.values(DEFAULT_MESSAGES)) {
      expect(fillMessageTemplate(text, values)).not.toMatch(/[{}]/);
      expect(text).not.toMatch(/precio|pago|anticipo|\$/i);
    }
  });

  it("inserta en el cursor o reemplaza lo seleccionado", () => {
    expect(insertText("Hola mundo", 5, 5, "{nombre} ")).toEqual({ text: "Hola {nombre} mundo", cursor: 14 });
    expect(insertText("Hola mundo", 5, 10, "{tipo}")).toEqual({ text: "Hola {tipo}", cursor: 11 });
  });
});

describe("instrumentos", () => {
  it("admite 10 y rechaza 11, en ambos roles", () => {
    const person = { name: "Persona de prueba", phone: "5512345678" };
    const list = (length: number) => Array.from({ length }, (_, index) => `Instrumento ${index}`);
    for (const schema of Object.values(myDataSchemas)) {
      expect(schema.safeParse({ ...person, instruments: list(10) }).success).toBe(true);
      expect(schema.safeParse({ ...person, instruments: list(11) }).error?.issues[0].message).toBe("Máximo 10 instrumentos");
    }
  });
});

describe("nombre de agrupación", () => {
  it("no distingue mayúsculas, acentos ni espacios de más", () => {
    for (const other of ["grupo versatil", "  Grupo   Versátil ", "GRUPO VERSÁTIL"]) expect(isSameBandName("Grupo versátil", other)).toBe(true);
    expect(isSameBandName("Grupo versátil", "Grupo versátil 2")).toBe(false);
    expect(isSameBandName("Grupo versátil", "Grupoversátil")).toBe(false);
  });
});

describe("estado de guardado de una tarjeta", () => {
  it("muestra el que más pide atención", () => {
    expect(combineSaveStatus("saved", "invalid")).toBe("invalid");
    expect(combineSaveStatus("saving", "failed")).toBe("failed");
    expect(combineSaveStatus("idle", "saved")).toBe("saved");
    expect(combineSaveStatus("idle", "idle")).toBe("idle");
  });
});

describe("agregar al final de un mensaje", () => {
  it("usa un renglón nuevo solo si ya había texto", () => {
    expect(appendLine("Hola.", "{ropa}")).toEqual({ text: "Hola.\n{ropa}", cursor: 12 });
    expect(appendLine("Hola.\n", "{ropa}").text).toBe("Hola.\n{ropa}");
    expect(appendLine("", "{ropa}").text).toBe("{ropa}");
  });
});
