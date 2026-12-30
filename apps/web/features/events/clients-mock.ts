// Datos inventados. Los clientes y su confianza son de cada agrupación (reglas 1.1).
import type { Client } from "@ensamble/shared";

/** Los de los eventos de ejemplo, para que no se ofrezca agregarlos otra vez */
const sampleClients = (prefix: string): Client[] =>
  ["Familia Ríos", "Laura Méndez", "Hotel Real", "Jorge Salas", "Comité de la colonia", "Paty Guerrero"].map((name, index) => ({ id: `${prefix}-${index}`, name, phone: `55200000${prefix === "c1" ? "1" : "2"}${index}`, trusted: false }));

export const bandClients: Record<string, Client[]> = {
  "band-1": [
    { id: "c-lopez", name: "Familia López", phone: "5510000001", trusted: true },
    { id: "c-norte", name: "Constructora Norte", phone: "5510000002", trusted: false },
    { id: "c-karla", name: "Karla Hernández", phone: "5510000003", trusted: false },
    ...sampleClients("c1"),
  ],
  "band-2": [{ id: "c-rancho", name: "Rancho El Sauz", phone: "5510000004", trusted: false }, ...sampleClients("c2")],
};
