---
description: SDD paso 5. Revisar en celular y computadora, una sola vez al terminar la spec
argument-hint: <número de spec>
---

# Revisión en celular y computadora

Feature: $ARGUMENTS

Antes de empezar lee `CLAUDE.md`, `memory.md`, `docs/constitution.md` y `specs/README.md`. Sin commit ni push, sin borrar datos y sin tocar información sensible (`memory.md`, sección 1).

1. Todas las fases de `tasks.md` deben estar implementadas; si no, detente.
2. Compila y sirve en un puerto aparte (nunca el 3000). Reutiliza los scripts de `~/.cache/ensamble-qa/`, fuera del repositorio.
3. Prueba a 390 y 1280 px, con cada rol que aplique: los criterios de la spec, las tareas de prueba en navegador de `tasks.md`, teclado, áreas táctiles de 44 px, sin desplazamiento horizontal y consola y registro del servidor limpios.
4. Regresión de las specs anteriores.
5. Corre las pruebas en segundo plano y por partes. Antes de empezar y al terminar, revisa que no queden servidores ni Chrome sin interfaz de corridas anteriores; detén solo los que hayas abierto, por su PID. Si la Mac entra en reposo, las pruebas se congelan: avisa antes de correrlas.
6. Los fallos forzados son temporales: restaura el código, vuelve a compilar y repite.
7. Corrige lo que falle, reporta los fallos tal cual (también los que no sepas explicar), marca las tareas y **ALTO**.
