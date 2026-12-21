import Link from "next/link";
import { cn } from "@/lib/utils";

/** Estilo del enlace de texto destacado (área de 44 px). */
const textLinkClass = "py-3 font-medium text-primary underline-offset-4 hover:underline";

type Props = { question: string; href: string; label: string; className?: string };

/** Botón con aspecto de enlace de texto, para acciones que no navegan. */
export function TextButton({ className, ...props }: React.ComponentProps<"button">) {
  return <button data-slot="text-button" type="button" className={cn("block", textLinkClass, className)} {...props} />;
}

/** Línea "pregunta + enlace" al pie de las pantallas de entrada. */
export function AuthPrompt({ question, href, label, className }: Props) {
  return (
    <p className={cn("text-center text-sm text-muted-foreground", className)}>
      {question}{" "}
      <Link href={href} className={cn("inline-block", textLinkClass)}>
        {label}
      </Link>
    </p>
  );
}
