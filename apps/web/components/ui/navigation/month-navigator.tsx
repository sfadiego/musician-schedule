import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/actions/button-link";

type Props = { label: string; previousHref: string; nextHref: string; todayHref: string };

/** Mes en curso con enlaces a los meses vecinos y a hoy. Son enlaces: el estado vive en la URL. */
export function MonthNavigator({ label, previousHref, nextHref, todayHref }: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="min-w-0 text-lg font-bold">{label}</h2>
      <nav aria-label="Cambiar de mes" className="flex shrink-0 gap-2">
        <ButtonLink href={previousHref} aria-label="Mes anterior" variant="outline" size="icon">
          <ChevronLeftIcon />
        </ButtonLink>
        <ButtonLink href={todayHref} variant="outline">
          Hoy
        </ButtonLink>
        <ButtonLink href={nextHref} aria-label="Mes siguiente" variant="outline" size="icon">
          <ChevronRightIcon />
        </ButtonLink>
      </nav>
    </div>
  );
}
