import { cn } from "@/lib/utils"

/** Botón que envuelve un bloque entero (p. ej. una tarjeta): ocupa el ancho y alinea el contenido a la izquierda. */
function WrapButton({ className, ...props }: React.ComponentProps<"button">) {
  return <button data-slot="wrap-button" type="button" className={cn("w-full text-left", className)} {...props} />
}

export { WrapButton }
