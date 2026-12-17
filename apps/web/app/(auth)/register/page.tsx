import type { Metadata } from "next";
import { AuthHeader } from "@/features/auth/components/auth-header";
import { RegisterForm } from "@/features/auth/components/register-form";
import { AuthPrompt } from "@/features/auth/components/text-link";

export const metadata: Metadata = { title: "Crea tu cuenta" };

export default function RegisterPage() {
  return (
    <>
      <AuthHeader title="Crea tu cuenta" subtitle="Primero dinos cómo vas a usar la app." />
      <RegisterForm />
      <AuthPrompt question="¿Ya tienes cuenta?" href="/login" label="Inicia sesión" className="mt-4" />
    </>
  );
}
