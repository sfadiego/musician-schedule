import type { BandSettings } from "@ensamble/shared";

/** Guarda una sección de la agrupación que se está editando. */
export type SaveSection = <K extends keyof BandSettings>(section: K, value: BandSettings[K]) => Promise<void>;
