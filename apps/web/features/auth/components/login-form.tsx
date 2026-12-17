"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginSchema, role, type Role } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { Field, FieldError, FieldGroup, FieldLabel, FieldSeparator } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/forms/native-select";
import { homePath } from "@/components/layout/nav-items";
import { focusFirstInvalid } from "@/lib/focus";
import { roleLabels, signIn } from "../api";
import { GoogleButton } from "./google-button";
import { AuthPrompt } from "./text-link";

type Errors = { email?: string; password?: string };

export function LoginForm() {
  const router = useRouter();
  const [chosenRole, setChosenRole] = useState<Role>(role.enum.admin);
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  async function enter() {
    setPending(true);
    setFailure(null);
    try {
      await signIn(chosenRole);
      router.push(homePath(chosenRole));
    } catch {
      setFailure("No pudimos entrar. Inténtalo de nuevo.");
      setPending(false);
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = loginSchema.safeParse(data);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      setErrors({ email: fields.email?.[0], password: fields.password?.[0] });
      focusFirstInvalid(form);
      return;
    }
    setErrors({});
    void enter();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <GoogleButton onClick={() => void enter()} disabled={pending} />
      <FieldGroup>
        <FieldSeparator>o</FieldSeparator>
        <TextField id="email" name="email" label="Correo" type="email" autoComplete="email" spellCheck={false} placeholder="ana@correo.com" error={errors.email} />
        <TextField id="password" name="password" label="Contraseña" type="password" autoComplete="current-password" error={errors.password} />
        {/* Provisional: se quita al conectar las cuentas reales */}
        <Field>
          <FieldLabel htmlFor="role">Entrar como (prueba)</FieldLabel>
          <NativeSelect id="role" className="w-full" value={chosenRole} onChange={(event) => setChosenRole(role.parse(event.target.value))}>
            {role.options.map((value) => (
              <NativeSelectOption key={value} value={value}>
                {roleLabels[value]}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </Field>
      </FieldGroup>
      <FieldError className="text-center">{failure}</FieldError>
      <Button type="submit" disabled={pending}>
        {pending ? "Enviando…" : "Entrar"}
      </Button>
      <AuthPrompt question="¿Primera vez?" href="/register" label="Crea tu cuenta" />
    </form>
  );
}
