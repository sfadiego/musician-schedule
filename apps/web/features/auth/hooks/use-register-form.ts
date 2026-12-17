"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { credentialsSchema, profileSchema, registerField, role, type BandSummary, type RegisterErrors, type Role, type StateName } from "@ensamble/shared";
import { homePath } from "@/components/layout/nav-items";
import { requestToJoin } from "@/features/bands/api";
import { focusFirstInvalid } from "@/lib/focus";
import { getGoogleAccount, register } from "../api";

/** Primer mensaje por campo de las validaciones que fallaron. */
function fieldErrors(results: { error?: { issues: { path: PropertyKey[]; message: string }[] } }[]) {
  const errors: RegisterErrors = {};
  for (const issue of results.flatMap((result) => result.error?.issues ?? [])) {
    const field = registerField.safeParse(issue.path[0]);
    if (field.success) errors[field.data] ??= issue.message;
  }
  return errors;
}

/** Estado, validación y envío del registro. Todo vive aquí para conservar lo escrito al cambiar de rol (spec 001, CA-4). */
export function useRegisterForm() {
  const router = useRouter();
  const [chosenRole, setChosenRole] = useState<Role | null>(null);
  const [google, setGoogle] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<StateName | undefined>();
  const [band, setBand] = useState<BandSummary | null>(null);
  const [bandName, setBandName] = useState("");
  const [playsInstrument, setPlaysInstrument] = useState(false);
  const [instruments, setInstruments] = useState<string[]>([]);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [pending, setPending] = useState(false);
  const [requestedBand, setRequestedBand] = useState<string | null>(null);
  const [failure, setFailure] = useState<string | null>(null);
  // Rol con el que ya se creó la cuenta: si solo falló la solicitud, no se crea otra
  const [registeredAs, setRegisteredAs] = useState<Role | null>(null);

  async function connectGoogle() {
    setFailure(null);
    try {
      const account = await getGoogleAccount();
      setName(account.name);
      setGoogle(account.email);
      setErrors({});
    } catch {
      setFailure("No pudimos conectar con Google. Inténtalo de nuevo.");
    }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!chosenRole) return;
    const common = { name, phone, state };
    const profile = profileSchema.safeParse(
      chosenRole === role.enum.musician
        ? { ...common, role: chosenRole, instruments, bandId: band?.id }
        : { ...common, role: chosenRole, bandName, instruments: playsInstrument ? instruments : undefined },
    );
    const credentials = google ? null : credentialsSchema.safeParse({ email, password });

    setErrors(fieldErrors(credentials ? [profile, credentials] : [profile]));
    if (!profile.success || (credentials && !credentials.success)) {
      focusFirstInvalid(form);
      return;
    }

    setPending(true);
    setFailure(null);
    let created = registeredAs === chosenRole;
    try {
      if (!created) {
        await register(profile.data);
        setRegisteredAs(chosenRole);
        created = true;
      }
      // La agrupación elegida solo cuenta si se registra como músico
      if (chosenRole === role.enum.musician && band) {
        await requestToJoin(band.id);
        setRequestedBand(band.name);
        return;
      }
      router.push(homePath(chosenRole));
    } catch {
      setFailure(created ? "Tu cuenta se creó, pero no pudimos enviar la solicitud. Inténtalo de nuevo." : "No pudimos crear tu cuenta. Inténtalo de nuevo.");
      setPending(false);
    }
  }

  return {
    chosenRole, setChosenRole,
    google, connectGoogle, forgetGoogle: () => setGoogle(null),
    email, setEmail,
    password, setPassword,
    name, setName,
    phone, setPhone,
    state, setState,
    band, setBand,
    bandName, setBandName,
    playsInstrument, setPlaysInstrument,
    instruments, setInstruments,
    errors, failure, pending, requestedBand, submit,
  };
}

export type RegisterFormState = ReturnType<typeof useRegisterForm>;
