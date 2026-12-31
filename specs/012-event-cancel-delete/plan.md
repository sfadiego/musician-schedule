# 012 — Cancelar y borrar evento · Plan

**Estado:** aprobado el 2026-12-30 · **Spec aprobada:** 2026-12-30

## Enfoque
Las reglas (cuándo se puede cancelar o borrar, cuánto se devuelve, el mensaje) son funciones puras en `packages/shared`, con pruebas. El almacén simulado del evento guarda la cancelación o quita el evento, y el detalle agrega las dos acciones al final de la página. No se crean componentes genéricos ni se traen nuevos de shadcn.

## Archivos

| Archivo | Cambio |
|---|---|
| `packages/shared/src/event-removal.ts` (nuevo, con `.test.ts`) | `canCancel`, `canDelete`, validación de la cancelación, `cancelEvent`, `keptCents` y `cancelMessage` |
| `packages/shared/src/event-detail.ts`, `index.ts` | El evento guardado admite su cancelación |
| `features/events/server/event-store.ts` | Guarda la cancelación, `removeEvent` y recalcula el choque de los eventos que se encimaban |
| `features/events/server/events.ts`, `event-api.ts` | Acciones `cancel` y `remove`, con permiso y reglas comprobados en el servidor |
| `components/detail/removal-actions.tsx` (nuevo) | Los botones "Cancelar evento" y "Borrar evento" |
| `components/detail/cancel-dialog.tsx` (nuevo) y `hooks/use-cancel-form.ts` | Ventana con `Modal`, `SegmentedRadio`, `TextField` y `TextareaField` |
| `components/detail/cancelled-card.tsx` (nuevo) | "Avisar por WhatsApp" (CA-13) |
| `components/detail/charge-summary.tsx` | Devuelto, lo que queda para la agrupación y observación (CA-8) |
| `components/detail/event-view.tsx` | Coloca las piezas nuevas |
| `components/draft-dialog.tsx`, `hooks/use-delete-draft.ts`, `api.ts` | Ver decisión 1 |

Borrar usa `ConfirmDialog`, que ya existe, y después abre la Agenda.

## Datos y contratos
- `cancellation`: `{ refundCents: entero ≥ 0, note: texto de hasta 500 }`, opcional en el evento guardado. Lo que queda para la agrupación se calcula (anticipo menos devuelto), no se guarda.
- Entrada de la ventana: `{ refund: boolean, refundCents?, note }`. Con `refund`, el monto es mayor a 0 y no mayor al anticipo; los errores salen por campo con `errorsByField`.
- `canCancel`: publicado, ni realizado ni cancelado. `canDelete`: no realizado y anticipo no pagado. Un cancelado conserva el anticipo como pagado aunque se devuelva, así que no se puede borrar (CA-9).
- Mensaje fijo, sin configuración: tipo, fecha, lugar y "Se canceló". Sin cliente, montos ni observación.

## Decisiones
1. **Aprobado:** hoy "Eliminar" en la ventana de un borrador de la Agenda es simulado y dice que no se eliminó. La spec decía que "ya existe y no cambia", pero quedaría contradiciendo al detalle, que sí borrará. Ambos borran de verdad (en memoria).
2. Los botones van al final del detalle, discretos y en rojo, no junto a "Publicar" o "Editar".
3. En la ventana, "Volver" y "Cancelar evento", para no confundir con el "Cancelar" de otras ventanas.

## Riesgos
- Algunos eventos de ejemplo traen la etiqueta "Choque" sin un evento con quién chocar. Solo se recalcula la de los que de verdad se encimaban.
- Borrar un evento de ejemplo lo quita hasta reiniciar el servidor.

## Revisión contra la constitution
- [x] Organización por módulo: reglas en `shared`, todo lo demás en `features/events`.
- [x] Permisos: las dos acciones exigen administrar la agrupación y repiten las reglas en el servidor.
- [x] Dinero y fechas: centavos enteros; "por finalizar" se calcula.
- [x] Seguridad (`memory.md`): datos simulados; no se toca ninguna base.
- [x] Sin dependencias.
- [!] **Borrar contra "no se borra información":** `CLAUDE.md` dice que no se borra información de una agrupación, se desactiva; las reglas confirmadas dicen que un evento borrado no se recupera. Propuesta para el servidor: marcarlo como borrado, sin mostrarlo nunca, y no eliminar el registro. En esta fase los datos son de memoria y no cambia nada.
- [!] **§2.3, el dinero deja historial:** hoy un anticipo marcado como pagado y regresado a pendiente no deja rastro, y ese evento se podría borrar. Con movimientos reales, `canDelete` debe mirar el historial.

## Lo que necesitará del backend
- Borrado lógico de eventos y movimientos de dinero.
- Aviso a los músicos al cancelar o borrar.
- Que los músicos y la cuota no se paguen en un cancelado.
