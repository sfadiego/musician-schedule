---
description: Refactorizar código sin cambiar su comportamiento
argument-hint: <qué quieres refactorizar y por qué>
---

# Refactor

Refactor solicitado: $ARGUMENTS

Si la descripción está vacía o es ambigua, pregunta antes de continuar: qué código se toca y qué se quiere mejorar.

## Paso 1: Entender (sin tocar código)
- Lee `CLAUDE.md`, `memory.md`, `docs/constitution.md` y, si tocas `apps/web`, `apps/web/AGENTS.md`.
- Localiza el código afectado y todo lo que lo usa (importaciones, rutas, pruebas).
- Si hay una regla de negocio involucrada, revisa `docs/reglas-de-negocio.md`. Si el código y la regla no coinciden, pregunta antes de decidir.

## Paso 2: Proponer el plan (ALTO: esperar autorización)
Muestra:
- **Qué cambia y por qué**, en 2-3 líneas.
- **Archivos** que se modifican, mueven o eliminan.
- **Riesgos** y cómo se comprueba que el comportamiento no cambia.
- Si el cambio altera comportamiento visible, permisos o datos, no es un refactor: indícalo y sugiere `/sdd-specify`.

No edites nada hasta que se apruebe.

## Paso 3: Ejecutar
- Cambios pequeños, un paso verificable a la vez.
- Sin cambiar comportamiento, sin funciones nuevas y sin dependencias nuevas.
- Respeta la estructura por módulos y las convenciones de la constitution (código en inglés, interfaz en español).
- Borra el código que quede sin uso.

## Paso 4: Verificar
- `pnpm typecheck`, `pnpm lint` y `pnpm build`; reporta los fallos con su salida.
- Si hay pruebas, ejecútalas. Si no, indica qué habría que probar a mano.
- Revisa que nada importe lo que ya no existe.

## Paso 5: Cierre
- Resume qué cambió, qué simplificaste y qué queda pendiente.
- Actualiza `memory.md` solo si cambió el estado del proyecto.

## Paso 6: Evitar sobreingeniería
Antes de dar el trabajo por terminado, relee el cambio como revisor externo y quita todo lo que no sea necesario para la tarea solicitada:
- Sin abstracciones, parámetros, opciones ni configuración "por si acaso".
- Sin capas, archivos o componentes nuevos que se usen una sola vez, si bastaba con mover o simplificar lo existente.
- Sin código muerto, comentarios que repiten lo que hace el código ni manejo de casos que no pueden ocurrir.
- Sin mejoras ajenas a la descripción (otros nombres, estilos o arreglos "ya que estaba ahí"): si las ves, anótalas como sugerencia, no las hagas.
- Ante dos soluciones válidas, elige la más simple y di en una línea qué simplificaste.
Si algo de lo escrito no cumple directamente la tarea, elimínalo y vuelve a ejecutar `pnpm typecheck`, `pnpm lint` y `pnpm build`.

## Límites
- Sin commit ni push sin consentimiento previo.
- No borres registros de base de datos ni toques `.env*`, claves o datos reales (`memory.md`, sección 1).
- Ante la duda, pregunta antes.
