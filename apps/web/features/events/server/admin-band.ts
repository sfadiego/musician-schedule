import { role, type BandRef } from "@ensamble/shared";
import { getSession } from "@/server/auth/session";
import { getBands } from "../api";

/** La agrupación, solo si quien pide la administra */
export async function adminBand(bandId: string): Promise<BandRef> {
  const session = await getSession();
  if (session.role !== role.enum.admin) throw new Error("No autorizado");
  const known = (await getBands()).find((band) => band.id === bandId);
  if (known) return known;
  // Las creadas en la app simulada solo se conocen mientras están abiertas
  if (bandId === session.activeBandId) return { id: bandId, name: session.bandName, timeZone: "America/Mexico_City" };
  throw new Error("No autorizado");
}
