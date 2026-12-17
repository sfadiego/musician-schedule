import { cookies } from "next/headers";
import { NO_BAND_COOKIE, ROLE_COOKIE, role, type Role } from "@ensamble/shared";

export type Session = { role: Role; bandName: string; hasBand: boolean };

const bandNames: Record<Role, string> = { admin: "Grupo versátil", musician: "Banda La Estrella" };

// Provisional hasta conectar Supabase: el registro y el inicio de sesión simulados escriben estas cookies.
export async function getSession(): Promise<Session> {
  const store = await cookies();
  const current = role.safeParse(store.get(ROLE_COOKIE)?.value).data ?? role.enum.admin;
  const hasBand = store.get(NO_BAND_COOKIE)?.value !== "1";
  return { role: current, hasBand, bandName: hasBand ? bandNames[current] : "Sin agrupación" };
}
