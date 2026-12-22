# 006 — Cargar más eventos · Spec

**Estado:** terminada el 2026-12-21 (aprobada el mismo día) · **Fecha:** 2026-12-21 · **Alcance:** frontend (datos simulados)

Las listas de eventos muestran un primer bloque y un botón "Cargar más" para ver el resto. Es un solo componente reutilizable que se usa en **Agenda** (lista del mes) e **Inicio** (próximos eventos).

## Por qué un botón y no scroll infinito
Decisión del 2026-12-21: son listas finitas y acotadas (un mes, o los próximos), se busca por fecha y se vuelve a ellas desde un evento. Un botón conserva la posición, deja llegar al pie de la página, es predecible con teclado y lector de pantalla y no esconde en qué punto de la lista se está.

## Objetivo
Que las listas largas no obliguen a recorrer decenas de tarjetas de golpe, sin perder el control de cuándo se cargan más.

## Historias
- Como administrador, quiero ver primero los eventos más cercanos de la lista y pedir más cuando los necesite, para no recorrer una lista interminable.
- Como administrador, quiero que Agenda e Inicio se comporten igual, para no aprender dos formas de hacer lo mismo.
- Como persona que usa teclado o lector de pantalla, quiero saber cuántos eventos faltan y cuántos se cargaron, para no perderme.

## Criterios de aceptación
**El componente (igual en todas las pantallas)**
- [x] CA-1 Cuando una lista tiene más elementos que su primer bloque, entonces muestra solo ese bloque y debajo un botón "Cargar más" que indica cuántos faltan (p. ej. "Cargar más (12 restantes)").
- [x] CA-2 Cuando toco "Cargar más", entonces los siguientes elementos aparecen **debajo** de los ya visibles, sin moverlos ni volver al inicio de la página; el conteo se actualiza y el botón desaparece cuando ya no queda nada. Un evento nunca aparece repetido, aunque cambien los datos entre dos cargas.
- [x] CA-3 Cuando la lista tiene un bloque o menos, entonces no aparece el botón.
- [x] CA-4 Mientras se cargan más elementos, entonces el botón dice "Cargando…", no se puede pulsar otra vez y, si lo estoy usando con teclado, no pierde el foco.
- [x] CA-5 Cuando la carga falla, entonces aparece el aviso "No pudimos cargar más eventos" con "Reintentar", y lo que ya se veía se conserva.
- [x] CA-6 Cuando se cargan más elementos, entonces el foco pasa al primer elemento nuevo y un lector de pantalla anuncia cuántos se agregaron (p. ej. "Se cargaron 10 eventos más").
- [x] CA-7 El botón mide al menos 44 px de alto, se alcanza y se activa con teclado y es del ancho de la lista en celular.
- [x] CA-8 El componente no sabe de eventos: sirve para cualquier lista con tarjetas, y Agenda e Inicio lo usan con el mismo aspecto.

**Agenda**
- [x] CA-9 Cuando la lista del mes (vista lista, o debajo del calendario) tiene más de 10 eventos, entonces muestra los primeros 10, en orden de fecha, y "Cargar más".
- [x] CA-10 Cuando miro el calendario del mes, entonces muestra **todos** los eventos del mes, aunque la lista esté recortada.
- [x] CA-11 Cuando cambio de mes, de estado, de agrupación o de vista, entonces la lista vuelve a mostrar el primer bloque. Cuando abro o cierro un día, entonces la lista del mes conserva lo que ya había cargado.
- [x] CA-12 Cuando abro un día (`?day=`), entonces se ven todos los eventos de ese día, sin botón.
- [x] CA-13 Cuando no hay eventos, entonces se ve el mensaje de lista vacía de siempre, sin botón.

**Inicio**
- [x] CA-14 Cuando entro a Inicio, entonces "Próximos eventos" muestra los 3 primeros y, si hay más, "Cargar más" que agrega 3 en 3 (duda 2, resuelta).
- [x] CA-15 Los indicadores de Inicio no cambian de aspecto, y "eventos próximos" coincide con el total de la lista de próximos (incluido lo que aún no se cargó).

**General**
- [x] CA-16 Las tarjetas, colores, estados y textos de los eventos se ven igual que antes (capturas a 390 y 1280 px, tomadas el mismo día, con la línea base después de agregar los datos simulados).
- [x] CA-17 Los datos simulados alcanzan para ver el botón y varias cargas seguidas en las dos pantallas: diciembre de 2026 con más de 20 eventos (hoy tiene 11) y más de 6 próximos en Inicio.
- [x] CA-18 Las specs 001 a 005 siguen pasando su regresión y la consola de `pnpm dev` queda sin errores ni avisos.
- [x] CA-19 El código nuevo cumple `.claude/commands/best-practices-react.md`; la revisión se hace en el plan y al cerrar.

## Reglas que aplica
- `docs/reglas-de-negocio.md` 2.4 (Inicio) y 2.5 (Agenda). Si se aprueba la duda 2, la regla 2.4 pasa de "los tres próximos" a "tres y cargar más".
- Spec 002 (áreas táctiles y accesibilidad), spec 003 (componentes reutilizables) y `memory.md` (sin piezas sin uso).

## Nota
Sin JavaScript el botón no hace nada; se acepta, igual que el resto de la app, que ya necesita JavaScript.

## Fuera de alcance
- Carga automática al llegar al final (scroll infinito) y paginación numerada.
- Virtualizar la lista (dibujar solo lo visible).
- Calendario y lista del músico (Mis eventos).
- Conectar con un servidor real: los datos siguen simulados.

## Dudas resueltas (2026-12-21, se aprobaron las cuatro propuestas)
1. **Tamaño del bloque en Agenda:** 10, y cada "Cargar más" suma 10.
2. **Inicio:** 3 de inicio y "Cargar más" de 3 en 3, hasta agotar los próximos. Cambia la regla 2.4 **[C]**, que se actualiza al cerrar la spec.
3. **Volver con "Atrás":** la lista vuelve al primer bloque; lo cargado no se recuerda.
4. **Cuándo aparece el botón:** solo si hay más elementos que el primer bloque, sin umbral aparte.
