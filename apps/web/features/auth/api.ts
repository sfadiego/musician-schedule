// Simulado: no crea cuentas ni sesiones reales. Después llamará a /api y a Supabase.
import { NO_BAND_COOKIE, ROLE_COOKIE, role, type MyData, type Profile, type Role } from "@ensamble/shared";
import { simulatedDelay } from "@/lib/simulated-delay";
import { googleAccount, myData } from "./mock";

// Solo se llama desde el navegador. Las cookies sustituyen a la sesión hasta conectar Supabase.
function setSession(value: Role, hasBand: boolean) {
  document.cookie = `${ROLE_COOKIE}=${value}; path=/; SameSite=Lax`;
  document.cookie = `${NO_BAND_COOKIE}=${hasBand ? "" : "1"}; path=/; SameSite=Lax; max-age=${hasBand ? 0 : 31536000}`;
}

export async function getGoogleAccount() {
  return googleAccount;
}

/** Sin cuentas reales, el rol lo elige quien prueba (spec 001, CA-3). */
export async function signIn(chosen: Role): Promise<{ role: Role }> {
  await simulatedDelay();
  setSession(chosen, true);
  return { role: chosen };
}

/** El administrador crea su agrupación; el músico espera a que lo agreguen o apruebe su solicitud. */
export async function register(profile: Profile): Promise<{ role: Role }> {
  await simulatedDelay();
  setSession(profile.role, profile.role === role.enum.admin);
  return { role: profile.role };
}

export const roleLabels: Record<Role, string> = { [role.enum.admin]: "Administrador", [role.enum.musician]: "Músico" };

/** Mis datos de Perfil. Se conservan en el navegador hasta recargar. */
export async function getMyData(current: Role): Promise<MyData> {
  await simulatedDelay();
  return structuredClone(myData[current]);
}

// Se escribe antes de esperar: así dos guardados quedan en el orden en que se pidieron
export async function saveMyData(current: Role, data: MyData): Promise<void> {
  myData[current] = structuredClone(data);
  await simulatedDelay();
}
