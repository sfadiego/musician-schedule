"use client";

import { useRouter } from "next/navigation";
import { role } from "@ensamble/shared";
import { MessageScreen } from "@/components/layout/message-screen";
import { homePath } from "@/components/layout/nav-items";
import { Button } from "@/components/ui/actions/button";
import { FieldError, FieldGroup } from "@/components/ui/forms/field";
import { useRegisterForm } from "../hooks/use-register-form";
import { AccountFields, GoogleAccess } from "./account-fields";
import { AdminFields } from "./admin-fields";
import { MusicianFields } from "./musician-fields";
import { RoleChooser } from "./role-chooser";

export function RegisterForm() {
  const router = useRouter();
  const form = useRegisterForm();

  if (form.requestedBand) {
    return (
      <MessageScreen role="status" heading="h2" title="Solicitud enviada" description={`El administrador de ${form.requestedBand} la revisará.`}>
        <Button type="button" onClick={() => router.push(homePath(role.enum.musician))}>
          Ir a mis eventos
        </Button>
      </MessageScreen>
    );
  }

  return (
    <form onSubmit={(event) => void form.submit(event)} noValidate className="flex flex-col gap-4">
      <RoleChooser value={form.chosenRole} onChange={form.setChosenRole} />
      {form.chosenRole && (
        <>
          <GoogleAccess form={form} />
          <FieldGroup>
            <AccountFields form={form} />
            {form.chosenRole === role.enum.musician ? <MusicianFields form={form} /> : <AdminFields form={form} />}
          </FieldGroup>
          <FieldError className="text-center">{form.failure}</FieldError>
          <Button type="submit" disabled={form.pending}>
            {form.pending ? "Enviando…" : "Crear cuenta"}
          </Button>
        </>
      )}
    </form>
  );
}
