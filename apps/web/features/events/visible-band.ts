import type { BandRef } from "@ensamble/shared";

/** Con una sola agrupación las tarjetas no dicen de cuál es; con dos o más, sí. Devuelve la activa solo en ese caso. */
export function visibleBandId(bands: BandRef[], activeBandId: string): string | undefined {
  return bands.length > 1 ? activeBandId : undefined;
}
