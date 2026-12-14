import { connection } from "next/server";

export async function GET() {
  await connection(); // se responde en cada petición, no se genera al compilar
  return Response.json({ ok: true });
}
