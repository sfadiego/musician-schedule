import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/actions/button";

type Props = { label: string; previousHref: string; nextHref: string; todayHref: string };

/** Mes en curso con enlaces a los meses vecinos y a hoy. Son enlaces: el estado vive en la URL. */
export function MonthNavigator({ label, previousHref, nextHref, todayHref }: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="min-w-0 text-lg font-bold">{label}</h2>
      <nav aria-label="Cambiar de mes" className="flex shrink-0 gap-2">
        <Link href={previousHref} aria-label="Mes anterior" className={buttonVariants({ variant: "outline", size: "icon" })}>
          <ChevronLeftIcon />
        </Link>
        <Link href={todayHref} className={buttonVariants({ variant: "outline" })}>
          Hoy
        </Link>
        <Link href={nextHref} aria-label="Mes siguiente" className={buttonVariants({ variant: "outline", size: "icon" })}>
          <ChevronRightIcon />
        </Link>
      </nav>
    </div>
  );
}
