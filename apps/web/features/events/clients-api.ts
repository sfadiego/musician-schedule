// Simulado. Lo agregado vive en el navegador hasta recargar.
import { isSameName, type Client, type NewClient } from "@ensamble/shared";
import { simulatedDelay } from "@/lib/simulated-delay";
import { bandClients } from "./clients-mock";

export async function getClients(bandId: string): Promise<Client[]> {
  await simulatedDelay();
  return structuredClone(bandClients[bandId] ?? []);
}

/** Un cliente nuevo no es de confianza hasta que se marque (reglas 2.6). */
export async function addClient(bandId: string, client: NewClient): Promise<Client> {
  await simulatedDelay();
  const added = { id: `c-new-${Date.now()}`, ...client, trusted: false };
  (bandClients[bandId] ??= []).push(added);
  return { ...added };
}

/** La confianza es del cliente, no del evento (reglas 2.6). Sin cliente con ese nombre no hay nada que marcar. */
export async function setClientTrust(bandId: string, name: string, trusted: boolean): Promise<void> {
  const client = bandClients[bandId]?.find((item) => isSameName(item.name, name));
  if (client) client.trusted = trusted;
}
