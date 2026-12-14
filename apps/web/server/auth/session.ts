import type { Role } from "@ensamble/shared";

export type Session = { role: Role; bandName: string };

// Provisional hasta conectar Supabase. Cambia `role` a "musician" para ver su menú.
export async function getSession(): Promise<Session> {
  return { role: "admin", bandName: "Grupo versátil" };
}
