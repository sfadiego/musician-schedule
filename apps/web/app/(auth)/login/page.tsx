import type { Metadata } from "next";
import { AuthHeader } from "@/features/auth/components/auth-header";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = { title: "Inicia sesión" };

export default function LoginPage() {
  return (
    <>
      <AuthHeader title="Inicia sesión" />
      <LoginForm />
    </>
  );
}
