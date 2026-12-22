"use client"

import { ChevronDownIcon } from "lucide-react"
import { loadStatus } from "@ensamble/shared"
import { Button } from "@/components/ui/actions/button"
import { useLoadMore, type LoadMorePage } from "@/hooks/use-load-more"

type Props = {
  /** Primer bloque, ya dibujado */
  first: LoadMorePage
  /** Pide el bloque que sigue después de `offset` elementos */
  loadMore: (offset: number) => Promise<LoadMorePage>
  /** Nombre de lo que se lista, para los avisos (p. ej. "evento" y "eventos") */
  itemName: { singular: string; plural: string }
}

// Función propia y fuera del componente: si se creara en cada render, React la volvería a ejecutar y el foco saltaría
function focusOnMount(element: HTMLLIElement | null) {
  element?.focus()
}

/** Lista con un botón "Cargar más". No sabe qué lista es: recibe elementos ya dibujados. */
function LoadMoreList({ first, loadMore, itemName }: Props) {
  const { items, remaining, status, focusId, addedCount, load } = useLoadMore(first, loadMore)
  const loading = status === loadStatus.enum.loading
  const failed = status === loadStatus.enum.failed
  return (
    <div className="flex flex-col gap-2.5">
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => {
          const focused = item.id === focusId
          return (
            <li key={item.id} ref={focused ? focusOnMount : undefined} tabIndex={focused ? -1 : undefined} className="rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              {item.node}
            </li>
          )
        })}
      </ul>
      <p role="status" className="sr-only">
        {addedCount > 0 && !loading ? (addedCount === 1 ? `Se cargó 1 ${itemName.singular} más` : `Se cargaron ${addedCount} ${itemName.plural} más`) : ""}
      </p>
      {failed && (
        <p role="alert" className="text-sm text-destructive">
          No pudimos cargar más {itemName.plural}.
        </p>
      )}
      {remaining > 0 && (
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
          <Button type="button" variant="ghost" aria-disabled={loading} onClick={load} className="text-muted-foreground hover:text-foreground aria-disabled:pointer-events-none aria-disabled:opacity-50">
            {!loading && !failed && <ChevronDownIcon />}
            {loading ? "Cargando…" : failed ? "Reintentar" : `Cargar más (${remaining} ${remaining === 1 ? "restante" : "restantes"})`}
          </Button>
          <span aria-hidden="true" className="h-px flex-1 bg-border" />
        </div>
      )}
    </div>
  )
}

export { LoadMoreList }
