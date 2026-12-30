# 011 — Detalle del evento · Tareas

**Estado:** terminado el 2026-12-30 · **Plan aprobado:** 2026-12-30

Cada fase termina con `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` y la auditoría de `best-practices-react.md`. Las pruebas en el navegador van en el cierre (decisión del 2026-12-30). Sin commit sin permiso.

## Fase 1 — Ver el evento
- [x] T001 `packages/shared/src/event-detail.ts` (nuevo): esquema del evento guardado y "se puede editar" (no en por finalizar, realizado ni cancelado), con prueba. Cubre: CA-4, CA-19. Verificar: `pnpm test`.
- [x] T002 `server/event-store.ts` (antes `draft-store.ts`): guarda eventos completos; las tarjetas de Agenda e Inicio salen de ahí. Verificar: borradores, "continuar", eliminar y choques como antes.
- [x] T003 `mock.ts`: detalle inventado de los eventos de ejemplo, con sus músicos del módulo `musicians` y estados distintos. Cubre: CA-21.
- [x] T004 `server/events.ts` y `event-api.ts` (nuevos): leer un evento, solo quien administra su agrupación. Cubre: CA-3.
- [x] T005 Ruta `app/(app)/events/[eventId]/page.tsx` y `components/detail/event-screen.tsx`: carga, fallo, no encontrado, músico redirigido y cambio de agrupación. Cubre: CA-2, CA-3.
- [x] T006 `components/detail/`: encabezado (tipo, cliente, agrupación y etiquetas) y secciones Datos y Cobro al cliente. Cubre: CA-4, CA-5, CA-6.
- [x] T007 `components/detail/`: secciones Músicos y Reparto, y aviso de puestos sin cubrir. Cubre: CA-7, CA-8, CA-9.
- [x] T008 "Continuar" abre el detalle; `event-link.tsx` y `draft-dialog.tsx` suman "Ver detalle". Cubre: CA-1, CA-2.

Notas (2026-12-30): los datos inventados del detalle quedaron en `server/event-data-mock.ts`, no en `mock.ts`, para no llevarlos al navegador. Se quitó el aviso "Borrador guardado" de la Agenda, que ya nadie usaba. Probado a 390 y 1280 px.

## Fase 2 — Publicar y cobrar
- [x] T009 `event-detail.ts`: publicar, cambiar el anticipo y confirmar a mano, como funciones puras con prueba. Cubre: CA-11, CA-13, CA-14.
- [x] T010 `server/events.ts`: publicar (fija precio, anticipo y cuota), anticipo y confirmar; refresca Agenda e Inicio. Cubre: CA-10, CA-11, CA-13, CA-14.
- [x] T011 Tarjeta de publicar: qué falta, "Publicar" deshabilitado y confirmación. Cubre: CA-10, CA-11.
- [x] T012 Estado del anticipo en "Cobro al cliente" y botón "Confirmar evento". Cubre: CA-13, CA-14.
- [x] T013 Valores del mensaje compartidos con la invitación (`invite-button.tsx`) y "Enviar por WhatsApp" en publicados, sin precio ni pagos. Cubre: CA-12. Verificar: prueba del mensaje.

## Fase 3 — Editar por sección
- [x] T014 `use-event-form.ts` recibe cómo guardar, sin cambiar el alta. La fecha pasada solo es error si se cambió. Cubre: CA-16.
- [x] T015 `server/events.ts`: guardar una sección; rechaza los no editables y, en publicados, lo incompleto (con prueba en `shared`). Cubre: CA-18, CA-19.
- [x] T016 Marco de "Editar / Guardar / Cancelar", una sección a la vez, y Datos con las secciones del alta. Cubre: CA-15, CA-16.
- [x] T017 Cobro (horas, precio, anticipo, logística y otros, sin "Ya pagó" en publicados). Cubre: CA-15, CA-16.
- [x] T018 Músicos con la tarjeta del alta, conservando el sueldo de quien ya estaba. Cubre: CA-17, CA-18.
- [x] T019 Salir con una edición sin guardar pide confirmación; "Cambios guardados" con reenvío por WhatsApp. Cubre: CA-20.

## Cierre
- [x] T020 `/sdd-revision-cel-computer 011`: criterios a 390 y 1280 px, teclado, y regresión de Agenda, Inicio y alta. Incluye lo de las fases 2 y 3 (publicar, anticipo, confirmar, WhatsApp y editar por sección), aún sin probar en navegador, y "Ver detalle" de un borrador en celular. Cubre: CA-22.
- [x] T021 Marcar los criterios, "Cómo probar a mano", `specs/README.md`, estado de la spec y `memory.md`.

## Resultado de la revisión (2026-12-30)
A 390 y 1280 px, sin errores en consola ni en el servidor: detalle 17, publicar 14, editar y teclado 24, abrir desde Inicio y Agenda 4, y borradores y choques 6 (por cada ancho). Regresión: general 99, spec 007 185, spec 008 272, y el alta (010) 34 por cada ancho. Los guiones viejos del alta que buscan el aviso ámbar retirado ya no se usan. No se probó el aviso del navegador al recargar o cerrar con una edición sin guardar.

## Ajustes después del cierre (2026-12-30)
A petición de quien desarrolla, sin tareas previas:
- [x] Anticipo en una etiqueta con menú (`BadgeMenu` sobre `dropdown-menu` de shadcn).
- [x] Nombres de dato en negritas, horas junto a "Total músicos" y tarjetas de la misma altura por fila.
- [x] Datos y Cobro en ventana, con secciones plegables (`accordion` de shadcn); Músicos en pantalla completa, con los botones fijos.
- [x] Ventanas: la de atrás se oscurece, botones lado a lado en celular y foco inicial en la ventana.
- [x] Cancelado sin saldo ni reparto; aviso de fecha pasada, de por finalizar y de con qué choca.
- [x] Corregido: una ventana montada ya abierta se cerraba sola en desarrollo (`Modal`); la nota del precio imprimía un dato vacío sin tarifa configurada.
- [x] Clientes y músicos de los eventos de ejemplo completados.

## Cómo probar a mano
1. En "Nuevo evento" llena cliente, fecha, horario y lugar, marca la planta y pulsa "Continuar": se abre el detalle.
2. Pulsa "Publicar" y confirma; envía por WhatsApp y revisa que el mensaje no lleve precio.
3. Cambia el anticipo a "Pagado" y de vuelta a "Pendiente": el evento pasa a confirmado y regresa a apartado.
4. Edita Datos, Cobro y Músicos; intenta guardar sin cliente o sin músicos.
5. Abre un evento desde Agenda (en un borrador, "Ver detalle") y uno de Los Norteños desde la otra agrupación.

## Pendientes
- Horas extra, finalizar, pagos, cancelar, borrar, cotización y contrato: otras specs.
- Avisos a los músicos al publicar y al editar, con el servidor.
