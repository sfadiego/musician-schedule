import { payMode, type Musician, type MusicianPay } from "@ensamble/shared";

export const instruments = [
  "Voz", "Guitarra", "Bajo", "Bajo sexto", "Batería", "Teclado", "Percusión", "Acordeón", "Violín", "Vihuela",
  "Guitarrón", "Trompeta", "Trombón", "Clarinete", "Saxofón", "Charcheta", "Tuba", "Tambora", "Tarola", "DJ",
];

const hour = (pesos: number): MusicianPay => ({ mode: payMode.enum.hour, rateCents: pesos * 100 });
const fixed = (pesos: number): MusicianPay => ({ mode: payMode.enum.event, rateCents: pesos * 100 });

function musician(id: string, name: string, instrument: string, phone: string, pay: MusicianPay, isRegular = false, isRegistered = true): Musician {
  return { id, name, instrument, phone, pay, isRegular, isRegistered };
}

// Fichas por agrupación. "m-diego" es la misma persona en las dos, para probar choques.
export const bandMusicians: Record<string, Musician[]> = {
  "band-1": [
    musician("m-ana", "Ana", "Voz", "5500000001", hour(600), true),
    musician("m-diego", "Diego (tú)", "Guitarra", "5500000002", hour(500), true),
    musician("m-luis", "Luis", "Teclado", "5500000003", hour(500), true),
    musician("m-marco", "Marco", "Batería", "5500000004", hour(450), true),
    musician("m-pepe", "Pepe", "Bajo", "5500000005", hour(400), true),
    musician("m-raul", "Raúl", "Trompeta", "5500000006", hour(400), false, false),
    musician("m-sofia", "Sofía", "Voz", "5500000007", hour(550)),
    musician("m-hector", "Héctor", "Teclado", "5500000008", hour(450)),
    musician("m-nico", "Nico", "Batería", "5500000009", fixed(1800), false, false),
  ],
  "band-2": [
    musician("m-diego", "Diego (tú)", "Bajo sexto", "5500000002", fixed(2000), true),
    musician("m-toño", "Toño", "Acordeón", "5500000010", fixed(2000), true),
  ],
};
