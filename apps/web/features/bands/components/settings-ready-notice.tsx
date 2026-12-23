import { ButtonLink } from "@/components/ui/actions/button-link";

export function SettingsReadyNotice() {
  return (
    <div role="status" className="flex flex-col items-start gap-3 rounded-2xl bg-success-muted p-4 text-success">
      <p className="font-semibold">Listo. Ya puedes dar de alta un evento.</p>
      <ButtonLink href="/events/new" variant="outline" className="text-foreground">
        Nuevo evento
      </ButtonLink>
    </div>
  );
}
