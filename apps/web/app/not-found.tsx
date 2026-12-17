import { NotFoundScreen } from "@/components/layout/not-found-screen";

// También atiende las direcciones que no existen: ahí no se sabe quién es la persona, así que no lleva menú
export default function RootNotFound() {
  return (
    <main className="px-4">
      <NotFoundScreen href="/" label="Ir al inicio" />
    </main>
  );
}
