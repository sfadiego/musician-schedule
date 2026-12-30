import { payMode, type Musician, type MusicianPay } from "@ensamble/shared";

export const instruments = [
  "Voz", "Guitarra", "Bajo", "Bajo sexto", "Batería", "Teclado", "Percusión", "Acordeón", "Violín", "Vihuela",
  "Guitarrón", "Trompeta", "Trombón", "Clarinete", "Saxofón", "Charcheta", "Tuba", "Tambora", "Tarola", "DJ",
];

const hour = (pesos: number): MusicianPay => ({ mode: payMode.enum.hour, rateCents: pesos * 100 });
const fixed = (pesos: number): MusicianPay => ({ mode: payMode.enum.event, rateCents: pesos * 100 });

function musician(id: string, name: string, instrument: string | string[], phone: string, pay: MusicianPay, isRegular = false, isRegistered = true): Musician {
  return { id, name, instruments: [instrument].flat(), phone, pay, isRegular, isRegistered };
}

// Fichas por agrupación. "m-diego" es la misma persona en las dos, para probar choques.
export const bandMusicians: Record<string, Musician[]> = {
  "band-1": [
    musician("m-ana", "Ana", "Voz", "5500000001", hour(600), true),
    musician("m-diego", "Diego (tú)", ["Guitarra", "Voz"], "5500000002", hour(500), true),
    musician("m-luis", "Luis", "Teclado", "5500000003", hour(500), true),
    musician("m-marco", "Marco", "Batería", "5500000004", hour(450), true),
    musician("m-pepe", "Pepe", "Bajo", "5500000005", hour(400), true),
    musician("m-raul", "Raúl", ["Trompeta", "Voz"], "5500000006", hour(400), false, false),
    musician("m-sofia", "Sofía", ["Voz", "Guitarra"], "5500000007", hour(550)),
    musician("m-hector", "Héctor", "Teclado", "5500000008", hour(450)),
    musician("m-nico", "Nico", "Batería", "5500000009", fixed(1800), false, false),
  ],
  "band-2": [
    musician("m-diego", "Diego (tú)", ["Bajo sexto", "Guitarra"], "5500000002", fixed(2000)),
    musician("m-toño", "Toño", "Acordeón", "5500000010", fixed(2000)),
    // De planta: justo los que pide el formato Banda
    musician("m-banda-1", "Carla", ["Voz", "Tarola"], "5500000011", fixed(2000), true),
    musician("m-banda-2", "Iván", "Voz", "5500000012", fixed(2000), true),
    musician("m-banda-3", "Norma", ["Trompeta", "Clarinete"], "5500000013", fixed(2000), true),
    musician("m-banda-4", "Óscar", "Trompeta", "5500000014", fixed(2000), true),
    musician("m-banda-5", "Paco", "Trompeta", "5500000015", fixed(2000), true),
    musician("m-banda-6", "Quique", "Trombón", "5500000016", fixed(2000), true),
    musician("m-banda-7", "Rosa", "Trombón", "5500000017", fixed(2000), true),
    musician("m-banda-8", "Saúl", "Trombón", "5500000018", fixed(2000), true),
    musician("m-banda-9", "Tere", "Clarinete", "5500000019", fixed(2000), true),
    musician("m-banda-10", "Uriel", "Clarinete", "5500000020", fixed(2000), true),
    musician("m-banda-11", "Vero", "Charcheta", "5500000021", fixed(2000), true),
    musician("m-banda-12", "Waldo", "Charcheta", "5500000022", fixed(2000), true),
    musician("m-banda-13", "Ximena", "Charcheta", "5500000023", fixed(2000), true),
    musician("m-banda-14", "Yair", "Tuba", "5500000024", fixed(2000), true),
    musician("m-banda-15", "Zoe", "Tambora", "5500000025", fixed(2000), true),
    musician("m-banda-16", "Abel", "Tarola", "5500000026", fixed(2000), true),
  ],
};
