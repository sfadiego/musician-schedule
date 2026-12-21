import { cookies } from "next/headers";
import { ACTIVE_BAND_COOKIE, NO_BAND_COOKIE, ROLE_COOKIE, role, type Role } from "@ensamble/shared";

export type Session = { role: Role; bandName: string; hasBand: boolean; activeBandId: string };

const bandNames: Record<Role, string> = { admin: "Grupo versátil", musician: "Banda La Estrella" };
// Agrupaciones del administrador de prueba (mismos ids que los datos simulados de eventos)
const adminBands: Record<string, string> = { "band-1": "Grupo versátil", "band-2": "Los Norteños del Valle" };
const defaultBandId = "band-1";

// Provisional hasta conectar Supabase: el registro y el inicio de sesión simulados escriben estas cookies.
export async function getSession(): Promise<Session> {
  const store = await cookies();
  const current = role.safeParse(store.get(ROLE_COOKIE)?.value).data ?? role.enum.admin;
  const hasBand = store.get(NO_BAND_COOKIE)?.value !== "1";
  const stored = store.get(ACTIVE_BAND_COOKIE)?.value;
  const activeBandId = stored && Object.hasOwn(adminBands, stored) ? stored : defaultBandId;
  const name = current === role.enum.admin ? adminBands[activeBandId] : bandNames[current];
  return { role: current, hasBand, activeBandId, bandName: hasBand ? name : "Sin agrupación" };
}
