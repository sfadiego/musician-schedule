import Link from "next/link"
import { buttonVariants } from "@/components/ui/actions/button"

type Style = Pick<NonNullable<Parameters<typeof buttonVariants>[0]>, "variant" | "size" | "className">

/** Enlace interno con aspecto de botón. */
function ButtonLink({ variant, size, className, ...props }: Style & Omit<React.ComponentProps<typeof Link>, keyof Style>) {
  return <Link data-slot="button-link" className={buttonVariants({ variant, size, className })} {...props} />
}

/** Enlace a otro sitio con aspecto de botón: abre en otra pestaña de forma segura. */
function ExternalButtonLink({ variant, size, className, ...props }: Style & Omit<React.ComponentProps<"a">, keyof Style>) {
  return <a data-slot="button-link" target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant, size, className })} {...props} />
}

export { ButtonLink, ExternalButtonLink }
