# 005 — Revisión de componentes · Spec

**Estado:** terminada el 2026-12-21 (aprobada el 2026-12-18) · **Fecha:** 2026-12-18 · **Alcance:** frontend (sin cambios visibles)

Origen: revisión de los componentes existentes del 2026-12-18 (hallazgos 1 a 8). Corrige dos fallas de accesibilidad y quita repetición de piezas, sin cambiar cómo se ve ni cómo funciona la app.

## Objetivo
Que los lectores de pantalla entiendan todos los botones y textos, y que lo que hoy se escribe a mano en varios lugares sea una sola pieza reutilizable, como pide la spec 003 y `memory.md`.

## Historias
- Como persona que usa lector de pantalla, quiero que cada botón diga qué hace y que todo esté en español, para poder usar la app.
- Como quien desarrolla, quiero una sola pieza para cada patrón repetido, para cambiar el estilo en un solo lugar.

## Criterios de aceptación
**Accesibilidad**
- [x] CA-1 Cuando un lector de pantalla llega al botón de quitar un instrumento elegido, entonces anuncia "Quitar" y el nombre del instrumento (p. ej. "Quitar Guitarra").
- [x] CA-2 No aplica (2026-12-18): el selector de instrumentos solo dibuja el chip y el campo de texto; los botones de limpiar y de abrir la lista no se muestran en ninguna pantalla. Se conservan sin cambios, como las demás piezas de shadcn sin uso.
- [x] CA-3 Cuando se abre el menú lateral en celular, entonces su título y su descripción para lectores de pantalla están en español ("Menú" y "Navegación principal").

**Piezas reutilizables**
- [x] CA-4 Todo enlace con aspecto de botón (nuevo evento, reintentar, continuar un borrador, mes anterior y siguiente, cambio de vista, enlace externo de invitar a mi administrador y los demás) usa una sola pieza, y no queda ninguno armado a mano.
- [x] CA-5 Todo botón que envuelve una tarjeta o un bloque (evento de otra agrupación y borrador) usa una sola pieza.
- [x] CA-6 El botón "Usar correo y contraseña" usa una pieza de botón con aspecto de enlace, junto a la de enlace de texto.
- [x] CA-7 Los dos enlaces de casilla del calendario (día vacío y día con eventos) usan una sola pieza.

**Piezas sin uso**
- [x] CA-8 Se elimina la pieza `card`, que ninguna pantalla usa (duda 1, resuelta). Las demás piezas sin uso vienen del generador de shadcn y se conservan; no se crea ninguna pieza sin uso.

**Sin cambios**
- [x] CA-9 Las pantallas se ven igual que antes (capturas a 390 y 1280 px, antes y después) y se comportan igual; las specs 001 a 004 siguen pasando su regresión.
- [x] CA-10 El código nuevo cumple `.claude/commands/best-practices-react.md`.
- [x] CA-11 La consola de `pnpm dev` queda sin errores ni avisos en las pantallas tocadas.

## Reglas que aplica
- Spec 002 (áreas táctiles y accesibilidad) y spec 003 (componentes reutilizables, sin HTML en crudo).
- `memory.md`, sección 5: "No se crean piezas sin uso".

## Fuera de alcance
- Rediseño o cambios visibles de cualquier pantalla.
- Dar nombre a los botones de limpiar y abrir lista del selector (no se usan).
- Quitar las piezas de shadcn sin uso fuera de `card` (se pelearía con sus actualizaciones).
- Nuevas pantallas o funciones.
- Pruebas automáticas (Vitest sigue sin instalar).

## Dudas resueltas
1. **`card`:** se elimina (decisión del 2026-12-18, a recomendación).
