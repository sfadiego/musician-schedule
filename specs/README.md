# Especificaciones (SDD)

Primero se aprueba **qué** se construye, después **cómo**, luego las tareas, y solo entonces el código. Si algo cambia, se corrige la spec antes que el código.

| Paso | Comando | Produce | Se aprueba antes de |
|---|---|---|---|
| 1 | `/sdd-specify <feature>` | `spec.md` | planear |
| 2 | `/sdd-plan NNN` | `plan.md` | dividir en tareas |
| 3 | `/sdd-tasks NNN` | `tasks.md` | programar |
| 4 | `/sdd-implement NNN` | código, fase por fase | la fase siguiente |
| 5 | `/sdd-revision-cel-computer NNN` | revisión en celular y computadora, al terminar todas las fases | dar la spec por terminada |

- Una carpeta por feature: `specs/NNN-nombre-en-ingles/`, con `contracts/` cuando haya API.
- Las reglas de negocio se **citan** por sección de `docs/reglas-de-negocio.md`, no se copian.
- Estado en cada archivo: borrador, aprobado (con fecha) o terminado.

| Spec | Estado |
|---|---|
| [001-auth](001-auth/spec.md) | terminada el 2026-12-15 (frontend simulado) |
| [002-ui-standards](002-ui-standards/spec.md) | terminada el 2026-12-15 (frontend simulado) |
| [003-reusable-components](003-reusable-components/spec.md) | terminada el 2026-12-16 (frontend simulado) |
| [004-agenda](004-agenda/spec.md) | terminada el 2026-12-18 (frontend simulado) |
| [005-component-review](005-component-review/spec.md) | terminada el 2026-12-21 (sin cambios visibles) |
| [006-load-more](006-load-more/spec.md) | terminada el 2026-12-21 (Cargar más en Agenda e Inicio) |
| [007-profile](007-profile/spec.md) | terminada el 2026-12-23 (frontend simulado) |
| [008-reusable-modal](008-reusable-modal/spec.md) | terminada el 2026-12-23 (las tres ventanas actuales la usan) |
| [009-event-creation](009-event-creation/spec.md) | terminada (2026-12-29) |
| [010-event-multi-instrument](010-event-multi-instrument/spec.md) | fases 1 a 5 hechas (2026-12-29); falta el cierre |
| [011-event-detail](011-event-detail/spec.md) | terminada el 2026-12-30 (frontend simulado) |
| [012-event-cancel-delete](012-event-cancel-delete/spec.md) | terminada el 2026-12-31 (frontend simulado) |
