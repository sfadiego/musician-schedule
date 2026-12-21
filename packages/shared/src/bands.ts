import { z } from "zod";
import { stateName } from "./states";

/** Lo único que se puede saber de una agrupación ajena al buscarla */
export const bandSummary = z.object({
  id: z.string(),
  name: z.string(),
  state: stateName.optional(),
});
export type BandSummary = z.infer<typeof bandSummary>;

/** Evento que se abre al cambiar de agrupación activa (reglas 2.5) */
export const switchBandTarget = z.object({ bandId: z.string().min(1), eventId: z.string().min(1) });
