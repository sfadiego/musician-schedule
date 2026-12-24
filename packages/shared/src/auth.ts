import { z } from "zod";
import { role } from "./statuses";
import { stateName } from "./states";

/** Provisional: guarda el rol simulado hasta conectar las cuentas reales. */
export const ROLE_COOKIE = "ensamble-role";
/** Provisional: marca al músico que todavía no pertenece a ninguna agrupación. */
export const NO_BAND_COOKIE = "ensamble-no-band";
/** Provisional: agrupación activa del administrador (id de prueba) hasta que exista la sesión real. */
export const ACTIVE_BAND_COOKIE = "ensamble-band";
/** Provisional: las agrupaciones creadas en la app simulada llevan este prefijo y su nombre viaja en una cookie. */
export const NEW_BAND_PREFIX = "band-new-";
export const NEW_BAND_NAME_COOKIE = "ensamble-new-band";

const email = z.email("Escribe un correo válido");
/** Texto obligatorio, sin espacios a los lados */
export const requiredText = (message: string) => z.string().trim().min(1, message);

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Escribe tu contraseña"),
});
export type Login = z.infer<typeof loginSchema>;

/** Solo para cuentas sin Google */
export const credentialsSchema = z.object({
  email,
  password: z.string().min(8, "La contraseña necesita al menos 8 caracteres"),
});
export type Credentials = z.infer<typeof credentialsSchema>;

// El primero es el principal
export const instrumentList = z.array(requiredText("Escribe un instrumento")).max(10, "Máximo 10 instrumentos");

/** Datos de una persona, comunes al registro y a Perfil */
export const personFields = {
  name: requiredText("Escribe tu nombre"),
  // contacto, no sirve para entrar
  phone: z
    .string()
    .transform((value) => value.replace(/[\s-]/g, ""))
    .pipe(z.string().regex(/^\d{10}$/, "Escribe un teléfono de 10 dígitos")),
  state: stateName.optional(),
};

export const profileSchema = z.discriminatedUnion("role", [
  z.object({
    ...personFields,
    role: z.literal(role.enum.musician),
    instruments: instrumentList.min(1, "Elige al menos un instrumento"),
    bandId: z.string().optional(),
  }),
  z.object({
    ...personFields,
    role: z.literal(role.enum.admin),
    bandName: requiredText("Escribe el nombre de tu agrupación"),
    instruments: instrumentList.optional(),
  }),
]);
export type Profile = z.infer<typeof profileSchema>;

/** Campos del registro que pueden mostrar un error */
export const registerField = z.enum(["email", "password", "name", "phone", "instruments", "bandName"]);
export type RegisterErrors = Partial<Record<z.infer<typeof registerField>, string>>;
