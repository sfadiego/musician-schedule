# 009 — Alta de evento · Tareas

**Estado:** terminadas el 2026-12-29 (aprobadas el 2026-12-28) · **Plan aprobado:** 2026-12-28

Cada fase termina con `pnpm test`, `typecheck`, `lint` y `build`, y se puede probar en `/events/new`. La revisión en celular y computadora va al final (`/sdd-revision-cel-computer 009`).

## Fase 1 — Cálculos (sin pantalla)
- [x] T001 `shared/src/time-zone.ts` y prueba: fecha, hora y zona a instante; inicio antes que la llegada cae al día siguiente. CA-11. *Verificar:* pruebas con México y Tijuana y cambio de año. *Hecho el 2026-12-28.*
- [x] T002 `shared/src/musicians.ts` y `event-draft.ts`: esquemas; solo la fecha es obligatoria y no puede ser pasada. CA-8, CA-19, CA-24. *Verificar:* pruebas. *Hecho el 2026-12-28.*
- [x] T003 `event-draft.ts`: precio por hora o por evento, anticipo, sueldos y desglose, con sus pruebas. CA-12 a CA-16. *Verificar:* 20 %, confianza, montos fuera de rango y caja negativa. *Hecho el 2026-12-28.*
- [x] T004 `event-draft.ts`: horario ocupado, choque, faltantes para publicar y puestos vacantes, con sus pruebas. CA-5, CA-21, CA-22. *Hecho el 2026-12-28.*

## Fase 2 — Datos de prueba
- [x] T005 `musicians/mock.ts` y `api.ts`; alineación por formato en `bands/mock.ts` y `api.ts`. CA-1, CA-17, CA-19, CA-20. *Verificar:* typecheck. *Hecho el 2026-12-28.*
- [x] T006 `events/clients-mock.ts` y `clients-api.ts`; músicos de cada evento de prueba en `events/mock.ts`. CA-6, CA-22. *Verificar:* typecheck. *Hecho el 2026-12-28.*

## Fase 3 — Guardar un borrador
- [x] T007 Leer la guía de Next.js sobre acciones de servidor, revalidación y enlaces. *Verificar:* anotar en el plan lo que cambie. *Hecho el 2026-12-28.*
- [x] T008 `events/server/draft-store.ts`, `drafts.ts` y `draft-api.ts`: guardar, leer y músicos ocupados; solo administrador. CA-24, CA-25, CA-26. *Verificar:* guardar dos veces no duplica. *Hecho el 2026-12-28.*
- [x] T009 `shared/src/events.ts` (`untimed`) y `event-card.tsx` sin hora. CA-24. *Verificar:* Agenda sin cambios en las tarjetas de antes. *Hecho el 2026-12-28.*
- [x] T010 Mover `use-dialog-form` a `apps/web/hooks`. *Verificar:* crear y editar agrupación siguen igual. *Hecho el 2026-12-28.*

## Fase 4 — Formulario: datos del evento
- [x] T011 `page.tsx`, `event-form` con su contexto, `use-event-form` y `missing-setup`. CA-1, CA-2. *Verificar:* con "Los Norteños del Valle" salen los pasos pendientes. *Hecho el 2026-12-28.*
- [x] T012 `progress-header`: faltantes, "Guardar borrador" y "Continuar". CA-5, CA-24, CA-25. *Verificar:* un borrador solo con fecha aparece en la Agenda. *Hecho el 2026-12-28.*
- [x] T013 Sección de cliente y ventana de cliente nuevo. CA-6, CA-7. *Verificar:* teclado y nombre nuevo sin confianza. *Hecho el 2026-12-28.*
- [x] T014 Secciones de fecha, lugar y horario, y de ropa. CA-8 a CA-11. *Verificar:* sin tipo se guarda como "Evento"; con un formato no se pregunta. *Hecho el 2026-12-28.*

## Fase 5 — Cobro y desglose
- [x] T015 Sección de cobro. CA-12, CA-13, CA-14. *Verificar:* lo escrito a mano no se pisa al cambiar horas. *Hecho el 2026-12-28.*
- [x] T016 Sección de desglose. CA-15, CA-16. *Verificar:* aviso con caja negativa. *Hecho el 2026-12-28.*

## Fase 6 — Músicos
- [x] T017 Sección de músicos y `musician-row`: buscar, marcar y "Asignar músicos de planta". CA-17, CA-22. *Verificar:* con un evento el 30 de diciembre hay un ocupado (el 26 ya pasó). *Hecho el 2026-12-28.*
- [x] T018 Ventanas de suplente y de músico nuevo. CA-18, CA-19. *Hecho el 2026-12-28.*
- [x] T019 Puestos del evento, advertencias e invitación por WhatsApp. CA-20, CA-21, CA-23. *Verificar:* el mensaje no lleva precio ni pagos. *Hecho el 2026-12-28.*

## Fase 7 — Cerrar el flujo
- [x] T020 Continuar un borrador desde la Agenda, también los de prueba. CA-3. *Verificar:* se recupera todo lo guardado. *Hecho el 2026-12-28.*
- [x] T021 `section-nav`. CA-4. *Hecho y retirado el 2026-12-28 (ver spec).*
- [x] T022 `use-leave-guard` y su ventana. CA-28. *Verificar:* sin cambios no pregunta. *Hecho el 2026-12-28.*
- [x] T023 Accesibilidad: errores junto a su campo y anunciados, orden de teclado y 44 px. CA-27. *Hecho el 2026-12-28.*
- [x] T024 Auditar con `best-practices-react.md` y reportar los hallazgos. *Hecho el 2026-12-28.*

## Revisión final
- [x] T025 390 × 667 y 1280 px, CA-1 a CA-28, y regresión de Agenda, Inicio y Perfil. *Hecho el 2026-12-28; scripts en `~/.cache/ensamble-qa/009/`.* Corregido: "Nuevo" no vaciaba un alta a medias, y en celular una casilla enfocada quedaba bajo el menú inferior.

## Cierre
- [x] T026 Marcar los CA, "Cómo probar a mano", `specs/README.md`, estado de la spec, `memory.md` y `components/ui/README.md` si hubo piezas nuevas. *Hecho el 2026-12-29.*

## Cambios después de la revisión (2026-12-28 y 29, pedidos por quien desarrolla)
Selector de tipo de evento (`CreatableSelect`), aviso de músicos frente al formato (CA-29), agrupación a la vista (CA-30) y encabezado nuevo. La revisión final se repitió completa el 2026-12-29. Auditoría con `best-practices-react.md`: se separaron `MusicianCount` y `LineupWarnings`, y el manejo de Escape de los buscadores pasó a `lib/keep-on-escape.ts`. La revisión encontró además que la flecha del selector medía 24 px y no tenía nombre (corregido).

## Cómo probar a mano
`pnpm dev`, entrar como administrador y abrir "Nuevo evento" con **Grupo versátil** (la que viene configurada).
1. Escribe solo la fecha y toca "Guardar borrador": aparece en la Agenda en ese día.
2. Llena cliente, fecha, lugar y horario, marca "Asignar músicos de planta" y toca "Continuar".
3. En la Agenda, abre ese borrador y toca "Continuar": vuelve lo capturado.
4. Quita un puesto o desmarca un músico: sale el aviso en "Músicos" y arriba.
5. En "Tipo de evento", escribe uno que no exista y toca "+ Agregar".
6. Con cambios sin guardar, toca "Agenda": pregunta antes de salir.
7. En Perfil, abre **Los Norteños del Valle** y entra a "Nuevo evento": salen los pasos pendientes.

Los datos son simulados: los borradores se pierden al reiniciar el servidor; la configuración, clientes, músicos y tipos nuevos, al recargar.

Límite de músicos por puesto (CA-31), pedido el 2026-12-29 después del cierre: hecho y probado en el navegador a 1280 px.

## Pendientes
- Los próximos eventos de prueba se acaban después del 9 de enero de 2027: Inicio saldrá vacío.
- Sin probar en un celular real con su teclado en pantalla.
- Sin la pantalla Músicos, una agrupación nueva no puede completar sueldos ni planta.
- Los scripts de prueba de las specs 001 a 004, 007 y 008 se actualizaron el 2026-12-29 y pasan. No se repitieron los que exigen provocar fallos en el código (007 CA-7, 008 CA-6).
- Después de guardar en `/events/new`, tocar "Nuevo" no hace nada: es la misma dirección.
- Auditoría (T024), sin corregir: `useEventForm` devuelve muchas cosas y el contexto redibuja todas las secciones con cada tecla. Aceptable con este tamaño.
- Al guardar un borrador sin fecha válida (los de prueba ya pasados) se pide cambiarla.
- ~~Día en la Agenda al cruzar la medianoche~~ Resuelto en la fase 3.
- ~~Etiqueta "Cotizado" en borradores~~ Quitada el 2026-12-28: un borrador muestra "Borrador" y el anticipo.
- Al guardar, el choque se marca en el borrador, no en el otro evento. Lo resolverá el servidor.
- ~~Error al escribir la hora~~ Resuelto el 2026-12-28: a lo más 6 horas entre llegada e inicio.
