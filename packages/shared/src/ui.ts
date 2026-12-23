import { z } from "zod";

/** Estado de una carga que se pide con un botón ("Cargar más") */
export const loadStatus = z.enum(["idle", "loading", "failed"]);
export type LoadStatus = z.infer<typeof loadStatus>;

/** Pasos de la ventana para eliminar un borrador: elegir, confirmar y avisar el resultado */
export const deleteDraftStep = z.enum(["choose", "confirm", "simulated"]);
export type DeleteDraftStep = z.infer<typeof deleteDraftStep>;

/** Estado de una sección que se guarda sola (Perfil) */
export const saveStatus = z.enum(["idle", "saving", "saved", "invalid", "failed"]);
export type SaveStatus = z.infer<typeof saveStatus>;
