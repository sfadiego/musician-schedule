import { FieldSeparator } from "@/components/ui/forms/field";
import { TextField } from "@/components/ui/forms/text-field";
import { cn } from "@/lib/utils";
import type { RegisterFormState } from "../hooks/use-register-form";
import { GoogleButton } from "./google-button";
import { textLinkClass } from "./text-link";

/** Botón de Google o, si ya se conectó, la cuenta elegida. */
export function GoogleAccess({ form }: { form: RegisterFormState }) {
  if (!form.google) return <GoogleButton onClick={() => void form.connectGoogle()} disabled={form.pending} />;
  return (
    <p className="text-sm text-muted-foreground">
      Cuenta de Google: {form.google}{" "}
      <button type="button" onClick={form.forgetGoogle} className={cn("block", textLinkClass)}>
        Usar correo y contraseña
      </button>
    </p>
  );
}

/** Datos de la cuenta, comunes a los dos roles. Va dentro de un `FieldGroup`. */
export function AccountFields({ form }: { form: RegisterFormState }) {
  return (
    <>
      {!form.google && (
        <>
          <FieldSeparator>o</FieldSeparator>
          <TextField id="email" name="email" label="Correo" type="email" autoComplete="email" spellCheck={false} placeholder="ana@correo.com" value={form.email} onChange={(e) => form.setEmail(e.target.value)} error={form.errors.email} />
          <TextField id="password" name="password" label="Contraseña (mínimo 8 caracteres)" type="password" autoComplete="new-password" value={form.password} onChange={(e) => form.setPassword(e.target.value)} error={form.errors.password} />
        </>
      )}
      <TextField id="name" name="name" label="Nombre" autoComplete="name" value={form.name} onChange={(e) => form.setName(e.target.value)} error={form.errors.name} />
      <TextField id="phone" name="phone" label="Teléfono (10 dígitos)" type="tel" inputMode="numeric" autoComplete="tel" placeholder="55 1234 5678" value={form.phone} onChange={(e) => form.setPhone(e.target.value)} error={form.errors.phone} />
    </>
  );
}
