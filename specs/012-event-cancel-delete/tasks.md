# 012 — Cancelar y borrar evento · Tareas

**Estado:** aprobado el 2026-12-31 · **Plan aprobado:** 2026-12-30

Cada fase termina con `pnpm typecheck`, `pnpm lint`, `pnpm test` y `pnpm build`, y con la auditoría de componentes (`best-practices-react.md`). Las pruebas en el navegador van solo en la fase 4.

## Fase 1 — Reglas
- [x] T001 `packages/shared/src/event-removal.ts`: `canCancel` y `canDelete`. Cubre CA-1, CA-2, CA-3 y CA-9. Se verifica con pruebas por cada estado, con y sin anticipo pagado.
- [x] T002 Validación de la cancelación, `cancelEvent` y `keptCents`; la cancelación en el evento guardado (`event-detail.ts`). Cubre CA-5, CA-6 y CA-8. Pruebas: montos 0, igual y mayor al anticipo; sin anticipo pagado.
- [x] T003 `cancelMessage`. Cubre CA-13. Prueba: no lleva cliente, montos ni observación.

## Fase 2 — Almacén y acciones
- [x] T004 `event-store.ts`: guardar la cancelación, `removeEvent` y recalcular el choque de los eventos que se encimaban. Cubre CA-7 y CA-11.
- [x] T005 `events.ts` y `event-api.ts`: `cancel` y `remove`, con permiso y reglas en el servidor. Cubre CA-1, CA-2 y CA-3. Se verifica con las automáticas y la revisión del código.

## Fase 3 — Pantallas
- [x] T006 `removal-actions.tsx` al final del detalle. Cubre CA-1, CA-2 y CA-3.
- [x] T007 `cancel-dialog.tsx` y `use-cancel-form.ts`, con "Volver" y "Cancelar evento". Cubre CA-4, CA-5, CA-6 y CA-12.
- [x] T008 Detalle del cancelado: devuelto, lo que queda y observación (`charge-summary.tsx`), y `cancelled-card.tsx` con "Avisar por WhatsApp". Cubre CA-8 y CA-13.
- [x] T009 Borrar desde el detalle con `ConfirmDialog` y abrir la Agenda. Cubre CA-10 y CA-11.
- [x] T010 Borrado real desde la ventana del borrador en la Agenda (`draft-dialog.tsx`, `use-delete-draft.ts`, `api.ts`) y quitar el paso "simulado". Cubre CA-14.

## Fase 4 — Revisión y cierre
- [x] T011 `/sdd-revision-cel-computer 012`: criterios a 390 y 1280 px, teclado y regresión del detalle, el alta, la Agenda e Inicio.
- [x] T012 Marcar los criterios, "Cómo probar a mano", `specs/README.md`, estado de la spec y `memory.md`.

## Cobertura
| Criterio | Tareas |
|---|---|
| CA-1, CA-2, CA-3 | T001, T005, T006 |
| CA-4 | T007 |
| CA-5, CA-6 | T002, T007 |
| CA-7 | T004 |
| CA-8 | T002, T008 |
| CA-9 | T001 |
| CA-10, CA-11 | T004, T009 |
| CA-12 | T007, T011 |
| CA-13 | T003, T008 |
| CA-14 | T010 |

## Cierre (2026-12-31)
- Navegador a 390 y 1280 px: criterios de la spec, 49 de 49 en cada ancho, sin errores de consola ni del servidor.
- Regresión: alta y Agenda (6/6), publicar (16/16) y editar (33/33) en cada ancho. No se volvieron a correr las de ventanas (008) ni las de solo ver el detalle (011).
- Auditoría de componentes, por lectura del código: sin fallos que corregir. `event-view.tsx` sigue creciendo y conviene vigilarlo.

## Ajustes pedidos durante el cierre
- Detalle: la tarjeta de músicos muestra 5 y "Ver más" abre la lista completa, solo si sobran 2 o más.
- Alta: "Ver quiénes son" junto al aviso de músicos ocultos (anotado en la spec 010).

## Cómo probar a mano
1. Abre un evento publicado: al final están "Cancelar evento" y, sin anticipo pagado, "Borrar evento".
2. Cancela uno con anticipo pagado, elige "Devolver" y un monto: el detalle muestra lo devuelto y lo que queda.
3. En un evento futuro cancelado, usa "Avisar por WhatsApp".
4. En la Agenda, toca un borrador y elimínalo.
