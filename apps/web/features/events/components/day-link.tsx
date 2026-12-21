import Link from "next/link";
import { cn } from "@/lib/utils";

type Props = { href: string; className?: string; children: React.ReactNode };

/** Enlace que cubre una casilla del calendario. El contenido es solo el texto para lectores de pantalla. */
export function DayLink({ href, className, children }: Props) {
  return (
    <Link href={href} className={cn("absolute inset-0 hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none", className)}>
      <span className="sr-only">{children}</span>
    </Link>
  );
}
