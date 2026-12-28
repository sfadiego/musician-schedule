# 009 — Alta de evento · Tareas

**Estado:** aprobadas el 2026-12-28 · en curso · **Plan aprobado:** 2026-12-28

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
- [ ] T026 Marcar los CA, "Cómo probar a mano", `specs/README.md`, estado de la spec, `memory.md` y `components/ui/README.md` si hubo piezas nuevas.

## Cómo probar a mano
Se completa al cerrar.

## Pendientes
- En Perfil, el botón de quitar un instrumento mide 24 px (anterior a esta spec).
- Los scripts de prueba de las specs 007 y 008 quedaron viejos: esas pantallas cambiaron después.
- Después de guardar en `/events/new`, tocar "Nuevo" no hace nada: es la misma dirección.
- Auditoría (T024), sin corregir: `useEventForm` devuelve muchas cosas y el contexto redibuja todas las secciones con cada tecla. Aceptable con este tamaño.
- Al guardar un borrador sin fecha válida (los de prueba ya pasados) se pide cambiarla.
- ~~Día en la Agenda al cruzar la medianoche~~ Resuelto en la fase 3.
- ~~Etiqueta "Cotizado" en borradores~~ Quitada el 2026-12-28: un borrador muestra "Borrador" y el anticipo.
- Al guardar, el choque se marca en el borrador, no en el otro evento. Lo resolverá el servidor.
- ~~Error al escribir la hora~~ Resuelto el 2026-12-28: a lo más 6 horas entre llegada e inicio.
