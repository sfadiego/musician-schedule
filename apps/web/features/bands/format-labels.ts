import { bandFormat, type BandFormat } from "@ensamble/shared";

export const formatLabels: Record<BandFormat, string> = {
  [bandFormat.enum.norteno]: "Norteño",
  [bandFormat.enum.banda]: "Banda",
  [bandFormat.enum.versatile]: "Versátil",
  [bandFormat.enum.salsa]: "Salsa",
  [bandFormat.enum.other]: "Otro",
};
