# 011 — Detalle del evento · Plan

**Estado:** aprobado el 2026-12-30 · **Spec aprobada:** 2026-12-30

## Enfoque
- **Una sola fuente por evento.** El almacén de borradores del servidor (`draft-store.ts`) pasa a guardar todos los eventos, con su estado. Las tarjetas de Agenda e Inicio se siguen calculando de ahí.
- **El detalle es una pantalla de cliente**, como el alta: pide el evento al servidor y la configuración de la agrupación (mensajes, cuota) al módulo `bands`.
- **Editar reutiliza el alta.** "Datos", "Cobro" y "Músicos" muestran las mismas secciones del alta, con el mismo formulario y sus validaciones; solo cambia qué se hace al guardar.
- Tres fases: **ver**, **publicar** (con anticipo y WhatsApp) y **editar**.

## Archivos
`packages/shared/src`
- `event-detail.ts` (nuevo) y su prueba: esquema del evento guardado y las reglas de publicar, anticipo, confirmar y "se puede editar".
- `settings.ts` o `event-detail.ts`: valores de las variables del mensaje de un evento (los usan la invitación y el envío al grupo).

`apps/web/features/events`
- `server/draft-store.ts` → `server/event-store.ts`; `server/events.ts` (nuevo): leer, publicar, cambiar anticipo, confirmar y guardar sección, con permiso por agrupación.
- `event-api.ts` (nuevo): lo que llama la pantalla, como `draft-api.ts`.
- `mock.ts`: detalle inventado de los eventos de ejemplo.
- `components/detail/` (nuevo): pantalla, encabezado, tarjeta de publicar, secciones Datos, Cobro, Músicos y Reparto, y el marco de "editar una sección".
- `components/new-event/`: las secciones se usan también al editar; en un evento ya publicado no sale "Ya pagó el anticipo".
- `hooks/use-event-form.ts`: recibe cómo guardar; "Continuar" va a `/events/{id}`.
- `components/event-link.tsx` y `draft-dialog.tsx`: acceso al detalle de un borrador.

`apps/web/app/(app)/events/[eventId]/page.tsx`: ruta delgada (solo administrador, con `Suspense`).

**Se reutiliza:** `EventTags`, `lineupProgress`, `breakdown`, `salaryCents`, `eventAmounts`, `missingToPublish`, `fillMessageTemplate`, `SettingsSection`, `Modal`, `ConfirmDialog`, `LeaveDialog`, `MessageScreen` y `switchBand`.

## Datos y contratos
Evento guardado: `{ id, band, draft (lo capturado), isDraft, status, depositStatus, managementFeeCents }`.
- Al **publicar** se fijan precio y anticipo: un cambio de configuración no altera un evento publicado.
- Cada músico conserva el sueldo con el que se asignó.

| Operación | Efecto |
|---|---|
| Publicar | Exige que no falte nada. Anticipo pagado → confirmado; si no, apartado. |
| Anticipo pagado | Apartado → confirmado; sin monto, se sugiere el 20 %. |
| Anticipo pendiente | Sin confianza, confirmado → apartado. |
| No necesario | Solo con confianza; anticipo en 0. |
| Confirmar a mano | Apartado y cliente de confianza. |
| Guardar sección | No en por finalizar, realizado ni cancelado. La fecha pasada solo es error si se cambió. |

## Decisiones
- Los cambios de estado son funciones puras en `shared`, con prueba; el servidor las aplica.
- El detalle se edita de una sección a la vez, en el mismo lugar; no hay ruta aparte.
- Los eventos de ejemplo toman sus músicos de los datos del módulo `musicians`.

## Riesgos
- Las secciones del alta se diseñaron para una pantalla completa: al editar en el detalle habrá que revisar anchos y el foco.
- El almacén cambia de forma: hay que probar de nuevo Agenda, Inicio, continuar y eliminar borradores, y los choques.
- Datos en memoria: se pierden al reiniciar el servidor.

## Revisión contra la constitution
- [x] Organización por módulo · [x] Permisos · [x] Dinero y fechas · [x] Seguridad (`memory.md`) · [x] Sin dependencias sin permiso
- **§8:** la regla del anticipo que vuelve a pendiente era **[P]** y quedó confirmada.
- **§2.1:** exigir los datos al guardar un publicado bloquea un guardado; solo porque dejaría un evento publicado con datos inválidos.

## Confirmado el 2026-12-30
1. El anticipo de un cliente sin confianza que vuelve a "pendiente" regresa el evento confirmado a apartado.
2. Las horas extra quedan para la spec de finalizar.
3. La ventana de un borrador conserva sus botones y suma "Ver detalle".
4. Un evento publicado exige todo lo que se pide para publicar.

## Lo que necesitará del backend
- Tabla de eventos con sus músicos y sueldos fijados, y permisos por agrupación.
- Las operaciones de arriba como endpoints bajo `/api/bands/[bandId]/events`.
- Aviso a los músicos al publicar y al cambiar un evento publicado.
