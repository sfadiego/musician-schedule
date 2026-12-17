import { MusicIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/** `stacked`: logo grande con el nombre debajo, para las pantallas de entrada. */
export function Brand({ stacked = false }: { stacked?: boolean }) {
  return (
    <span translate="no" className={cn("flex items-center gap-2 font-extrabold", stacked ? "flex-col text-[15px] tracking-wide text-primary" : "text-lg")}>
      <span className={cn("flex items-center justify-center bg-primary text-primary-foreground", stacked ? "size-14 rounded-2xl" : "size-9 rounded-xl")}>
        <MusicIcon className={stacked ? "size-7" : "size-5"} />
      </span>
      Ensamble
    </span>
  );
}
