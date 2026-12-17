import { z } from "zod";
import { stateName } from "./states";

/** Lo único que se puede saber de una agrupación ajena al buscarla */
export const bandSummary = z.object({
  id: z.string(),
  name: z.string(),
  state: stateName.optional(),
});
export type BandSummary = z.infer<typeof bandSummary>;
