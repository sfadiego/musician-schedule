---
description: SDD paso 4. Implementar las tareas aprobadas, una fase a la vez
argument-hint: <número de spec>
---

# Implementar

Feature: $ARGUMENTS

Antes de empezar lee `CLAUDE.md`, `memory.md`, `docs/constitution.md` y `specs/README.md`. Sin commit ni push, sin borrar datos y sin tocar información sensible (`memory.md`, sección 1).

1. `spec.md`, `plan.md` y `tasks.md` deben estar **aprobados**; si no, detente.
2. Implementa **solo la siguiente fase**. Lee `apps/web/AGENTS.md` antes de escribir.
3. Reglas: reutiliza `components/`; código en inglés e interfaz en español; enums en vez de literales; celular primero; cambios mínimos, sin código "por si acaso"; sin dependencias nuevas sin permiso.
4. Si algo obliga a cambiar la spec o el plan, detente y propón el cambio antes de programarlo.
5. Verifica: relee el código como revisor externo, `pnpm typecheck`, `pnpm lint`, `pnpm build`, pruebas cuando existan. La revisión en celular y computadora **no** se hace por fase: va una sola vez al final, con `/sdd-revision-cel-computer`. Audita los componentes nuevos o tocados con `.claude/commands/best-practices-react.md` y corrige lo que falle antes de dar la fase por hecha. Reporta los fallos tal cual.
6. Marca las tareas en `tasks.md`, actualiza `memory.md` y **ALTO:** espera autorización para la siguiente fase. Si era la última, propón `/sdd-revision-cel-computer`.
