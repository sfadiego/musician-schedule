import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/actions/button-link";

import { cn } from "@/lib/utils";

/** Botones del bloque: sin borde propio y sin esquinas, 44 px en celular y 36 px en computadora. */
const step = "h-11 rounded-none md:h-9 md:w-9";

type Props = { label: string; previousHref: string; nextHref: string; todayHref: string };

/** Mes en curso con enlaces a los meses vecinos y a hoy. Son enlaces: el estado vive en la URL. */
export function MonthNavigator({ label, previousHref, nextHref, todayHref }: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="min-w-0 text-lg font-bold">{label}</h2>
      <nav aria-label="Cambiar de mes" className="flex shrink-0 items-center overflow-hidden rounded-xl border bg-background">
        <ButtonLink href={previousHref} aria-label="Mes anterior" variant="ghost" size="icon" className={step}>
          <ChevronLeftIcon />
        </ButtonLink>
        <ButtonLink href={todayHref} variant="ghost" className={cn(step, "border-x px-3.5")}>
          Hoy
        </ButtonLink>
        <ButtonLink href={nextHref} aria-label="Mes siguiente" variant="ghost" size="icon" className={step}>
          <ChevronRightIcon />
        </ButtonLink>
      </nav>
    </div>
  );
}
