---
description: SDD paso 2. Planear cómo se construye una spec aprobada
argument-hint: <número de spec>
---

# Planear

Feature: $ARGUMENTS

Antes de empezar lee `CLAUDE.md`, `memory.md`, `docs/constitution.md` y `specs/README.md`. Sin commit ni push, sin borrar datos y sin tocar información sensible (`memory.md`, sección 1).

1. La `spec.md` debe estar **aprobada** y sin dudas abiertas; si no, detente.
2. Explora el código y `apps/web/AGENTS.md`; reutiliza lo que exista.
3. Escribe `plan.md` desde la plantilla. En frontend: tipos con Zod en `packages/shared`, datos en `features/<módulo>/mock.ts`, pantallas que piden a `api.ts`, sin endpoints ni base de datos.
4. Revisa el plan contra la constitution y señala cualquier choque.
5. **ALTO:** espera aprobación.
