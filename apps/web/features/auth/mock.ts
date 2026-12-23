// Datos inventados
import type { MyData, Role } from "@ensamble/shared";

export const googleAccount = { name: "Alex Ramírez", email: "alex@example.com" };

// Uno por rol, porque la sesión simulada solo conoce el rol
export const myData: Record<Role, MyData> = {
  admin: { name: "Alex Ramírez", phone: "5512345678", instruments: ["Guitarra"] },
  musician: { name: "Sam Torres", phone: "3312345678", instruments: ["Trompeta", "Voz"], state: "Jalisco" },
};
