import { ButtonLink } from "@/components/ui/actions/button-link";

/** Fuera del componente para que corra solo al aparecer. No mueve el foco: se puede seguir escribiendo. */
function scrollToNotice(node: HTMLDivElement | null) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  node?.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
}

/** Aparece al completar la configuración; la pantalla sube hasta él. */
export function SettingsReadyNotice() {
  return (
    <div ref={scrollToNotice} role="status" className="flex scroll-mt-4 flex-col items-start gap-3 rounded-2xl bg-success-muted p-4 text-success">
      <p className="font-semibold">Listo. Ya puedes dar de alta un evento.</p>
      <ButtonLink href="/events/new" variant="outline" className="text-foreground">
        Nuevo evento
      </ButtonLink>
    </div>
  );
}
