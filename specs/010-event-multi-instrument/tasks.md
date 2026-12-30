# 010 — Varios instrumentos por músico en el alta de evento · Tareas

**Estado:** aprobadas el 2026-12-29 · fases 1 a 5 hechas, falta el cierre · **Plan aprobado:** 2026-12-29

Cada fase termina con `pnpm typecheck`, `lint`, `test` y `build`, y con la auditoría de `best-practices-react.md` en lo que toque componentes. La revisión en celular y computadora va al final (`/sdd-revision-cel-computer 010`).

## Fase 1 — Cálculos (sin pantalla)
- [x] T001 `shared/src/event-draft.ts` y prueba: `freeInstrument` (principal si cabe, si no el primero con lugar, sin puestos el principal). Cubre: CA-3, CA-7. *Verificar:* pruebas con puesto lleno, en cero y formato "Otro".
- [x] T002 `event-draft.ts` y prueba: `playsInPositions`. Cubre: CA-9, CA-12. *Verificar:* puesto en cero no cuenta; sin puestos, todos.

## Fase 2 — La ficha con varios instrumentos (sin cambiar cómo se comporta)
- [x] T003 `shared/src/musicians.ts`: `instruments` en la ficha y en el alta rápida, mínimo 1 y máximo 10. Cubre: CA-1. *Verificar:* pruebas del esquema.
- [x] T004 `musicians/mock.ts` y `api.ts`: listas; algunos músicos de cada agrupación con dos. Cubre: CA-18. *Verificar:* typecheck.
- [x] T005 Adaptar la pantalla al campo nuevo usando el principal, y buscar en todos sus instrumentos. *Verificar:* las cuatro verificaciones y la pantalla igual que antes.

## Fase 3 — En qué instrumento toca
- [x] T006 `use-event-musicians.ts`: cada marcado guarda el puesto que ocupa (marcar, planta y suplente); el cupo y "Puesto completo" salen de ahí. Cubre: CA-3, CA-6, CA-7, CA-8. *Verificar:* planta no pasa el cupo y el sueldo no cambia.
- [x] T007 `playing-select.tsx` (nuevo) y `musician-row.tsx`: cambiar con cuál toca y mostrar los demás. No en suplentes. Cubre: CA-4, CA-15. *Verificar:* solo se ofrecen instrumentos con lugar; 44 px.
- [x] T008 Borradores: al continuar, cada quien conserva su instrumento. Cubre: CA-5. *Verificar:* guardar y continuar con uno cambiado.
- [x] T009 `substitute-dialog.tsx`: primero quienes tocan el puesto; el elegido lo ocupa. Cubre: CA-16. *Verificar:* con un suplente que lo toca como segundo instrumento.
- [x] T010 `vacantPositions` (con prueba) y `lineup-warnings.tsx`: cada de planta sin cubrir aparta un solo lugar. Cubre: CA-7. *Verificar:* sin avisar dos veces.

## Fase 4 — Quién se ve
- [x] T011 `use-event-musicians.ts` y `musicians-section.tsx`: solo marcados o con puesto, también en el buscador, y la línea de ocultos. Cubre: CA-9 a CA-12. *Verificar:* agregar y quitar un puesto.
- [x] T012 `lineup-warnings.tsx` y planta: los ocultos no salen en "Sin marcar" ni se asignan. Cubre: CA-13. *Verificar:* Los Norteños con Banda (Diego y Toño).

## Fase 5 — Músico nuevo
- [x] T013 `new-musician-dialog.tsx`: `InstrumentPicker`; desde suplentes viene el instrumento del puesto. Cubre: CA-1, CA-2. *Verificar:* sin instrumento no agrega; Escape cierra la lista y luego la ventana.
- [x] T014 Aviso cuando el agregado queda oculto, y "Agregar puesto" con instrumentos recién creados. Cubre: CA-14. *Verificar:* con un instrumento inventado.

## Fase 6 — Observaciones tras probar (2026-12-29, maqueta aprobada)
- [x] T017 `lineupProgress` (con prueba), `lineup-editor.tsx` y `lineup-summary.tsx`: lo que falta dentro de los puestos; se retiran `lineup-warnings.tsx` y sus cálculos. Cubre: CA-19.
- [x] T018 `instrument-badges.tsx` en lugar del texto y de la lista "Toca". Cubre: CA-4, CA-15.

## Fase 7 — Revisión de diseño (2026-12-29)
- [x] T019 Un solo cálculo para el encabezado y los puestos. Cubre: CA-20.
- [x] T020 Puestos arriba de la lista y "Planta" junto al nombre. Cubre: CA-21, CA-22.

## Cierre
- [ ] T015 `/sdd-revision-cel-computer 010` a 390 y 1280 px, con regresión del alta de evento. Cubre: CA-17 y todos.
- [ ] T016 Marcar los CA, "Cómo probar a mano", `specs/README.md`, estado de la spec y `memory.md`.

## Cómo probar a mano
Se completa al cerrar.

## Pendientes
- Fases 1 a 5 (2026-12-29): pasan las cuatro verificaciones y una prueba corta en el navegador a 390 y 1280 px. Sin probar en el navegador: CA-5 (continuar un borrador, T008), CA-2 y CA-12; quedan para la revisión.
- Auditoría: `useEventMusicians` creció (puestos, visibles y planta); si vuelve a crecer, separar la parte de puestos.
