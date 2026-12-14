import { connection } from "next/server";

/** Respuesta de los endpoints que todavía no existen. */
export async function notImplemented() {
  await connection();
  return Response.json({ error: "Pendiente" }, { status: 501 });
}
