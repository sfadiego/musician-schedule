import { ButtonLink } from "@/components/ui/actions/button-link";
import { MessageScreen } from "./message-screen";

export function NotFoundScreen({ href, label }: { href: string; label: string }) {
  return (
    <>
      <title>No encontramos esta página · Ensamble</title>
      <MessageScreen heading="h1" title="No encontramos esta página" description="Revisa la dirección o vuelve al inicio.">
        <ButtonLink href={href} className="w-full">
          {label}
        </ButtonLink>
      </MessageScreen>
    </>
  );
}
