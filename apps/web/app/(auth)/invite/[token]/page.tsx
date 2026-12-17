import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/actions/button";
import { AuthHeader } from "@/features/auth/components/auth-header";

// Simulado: el token se validará y se ligará a una ficha cuando exista el backend (regla 2.1b)
export const metadata: Metadata = { title: "Invitación" };

export default function InvitePage() {
  return (
    <>
      <AuthHeader title="Te invitaron a Ensamble" subtitle="Crea tu cuenta o inicia sesión para ver tus eventos." />
      <div className="flex flex-col gap-4 text-center">
        <Link href="/register" className={buttonVariants()}>
          Crear cuenta
        </Link>
        <Link href="/login" className={buttonVariants({ variant: "outline" })}>
          Ya tengo cuenta
        </Link>
      </div>
    </>
  );
}
