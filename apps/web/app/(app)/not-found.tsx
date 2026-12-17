import { homePath } from "@/components/layout/nav-items";
import { NotFoundScreen } from "@/components/layout/not-found-screen";
import { getSession } from "@/server/auth/session";

// Cuando una pantalla de la app llama a notFound(): conserva el menú y regresa al inicio de su rol
export default async function AppNotFound() {
  const { role } = await getSession();
  return <NotFoundScreen href={homePath(role)} label="Ir a mi inicio" />;
}
