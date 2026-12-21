# 004 — Agenda · Tareas

**Estado:** terminadas el 2026-12-18 · **Plan aprobado:** 2026-12-17

Cada fase termina con `typecheck`, `lint`, `build`, revisión de la **consola de `pnpm dev`** (sin errores ni avisos de hidratación), revisión en celular (390 px) y computadora, y auditoría de lo nuevo o tocado con `.claude/commands/best-practices-react.md`. Los datos y páginas temporales de prueba se borran al terminar. Sin commit.

## Fase 1 — Datos y cálculo de fechas
- [x] T001 Esquemas: `endsAt` y `band` en `eventSummary`; `agendaQuery` (mes, estado, agrupación, con valores por defecto) y `agenda`; se quita `timeZone` de `dashboardSummary` — archivos: `packages/shared/src/events.ts` (y `index.ts` si hace falta) — cubre: CA-7, CA-9, CA-15 — se verifica: `typecheck`; una URL con valores inválidos cae a los por defecto.
- [x] T002 Funciones puras de calendario: semanas del mes (lunes primero), día de un instante en una zona, mes anterior y siguiente, lectura segura de `AAAA-MM` — archivos: `lib/calendar.ts` — cubre: CA-2, CA-11, CA-15 — se verifica: casos sueltos con febrero, año nuevo, mes que empieza en domingo, evento que cruza la medianoche y dos zonas.
- [x] T003 Datos simulados: dos agrupaciones con zonas distintas; eventos en todos los estados (también por finalizar), en meses pasados y futuros; con choque, anticipo pendiente, borrador, cancelado y uno que cruza la medianoche — archivos: `features/events/mock.ts` — cubre: CA-10 — se verifica: `typecheck` y revisión de que cada caso de la spec tiene al menos un evento.
- [x] T004 `getAgenda`: filtra por mes (en la zona de cada evento), estado (incluido "por finalizar", derivado) y agrupación; devuelve agrupaciones y la activa — archivos: `features/events/api.ts` — cubre: CA-2, CA-8, CA-9 — se verifica: llamadas sueltas con cada filtro y con mes sin eventos.
- [x] T005 Inicio y tarjeta leen la zona de `event.band`; se quita `timeZone` de sus props — archivos: `event-card.tsx`, `event-list.tsx`, `dashboard-overview.tsx`, `features/events/api.ts` — cubre: CA-15 — se verifica: Inicio se ve igual que antes (capturas a 390 y 1280 px) y la consola de `pnpm dev` sin errores.

  - Fase 1 verificada (2026-12-17): `typecheck`, `lint`, `build`; 15 casos de `lib/calendar.ts` (febrero de 4 semanas, mes de 6 semanas, cambio de año, zonas, mes inválido); `getAgenda` con página temporal (ya borrada): URL inválida cae a predeterminados, filtros por mes, estado (incluido "por finalizar" y borrador) y agrupación, mes vacío, y el evento de Tijuana a las 22:00 cuenta como 31 de diciembre; Inicio con las mismas tres tarjetas a 390 y 1280 px; consola de `pnpm dev` con 0 errores en Inicio, Agenda y entrada. Auditoría: sin `any`, `as`, `useEffect` ni `useState`.
  - "Por finalizar" se calcula con la hora de fin del evento (confirmado cuya hora de fin ya pasó). La regla 1.2 dice "fecha"; si debe contar desde el día, se ajusta `agendaStatusOf`.
  - `getAgenda` recibe la hora de la consulta (`now`) y devuelve `month` y `today`: la página la pasará tras `connection()`.
  - Los scripts de prueba de las specs 001 a 003 se perdieron al limpiar archivos temporales; en T016 se reescribe la regresión.

## Fase 2 — Piezas genéricas
- [x] T006 `MonthCalendar` (cuadrícula con `renderDay`, encabezado de días, hoy marcado) y `Disclosure` (bloque plegable) — archivos: `components/ui/display/{month-calendar,disclosure}.tsx`, `components/ui/README.md` — cubre: CA-4, CA-16 — se verifica: página temporal con casillas de ejemplo a 390 y 1280 px, sin desborde, casillas de al menos 44 px de alto.
- [x] T007 `MonthNavigator` (anterior, "Hoy", siguiente, como enlaces) y `LinkToggle` (calendario/lista, con `aria-current`) — archivos: `components/ui/navigation/{month-navigator,link-toggle}.tsx`, `components/ui/README.md` — cubre: CA-1, CA-2, CA-16 — se verifica: recorrido con teclado y áreas táctiles de 44 px en la página temporal.

  - Fase 2 verificada (2026-12-18): `typecheck`, `lint`, `build`; página temporal (ya borrada) a 390 y 1280 px: sin desborde, casillas de 56 px (celular) y 112 px (computadora), los enlaces y el resumen de 390 px miden al menos 44 px, febrero con 4 semanas y noviembre con 6; teclado: Tab recorre mes anterior, Hoy, mes siguiente, vista y resumen; Enter y Espacio abren y cierran el bloque y Tab entra a su contenido; `aria-current` en la vista activa; consola de `pnpm dev` con 0 errores. Auditoría: sin `any`, `as`, `useEffect` ni `useState`.
  - La prueba dio un aviso de React por pasar a un componente un día con la propiedad `key`; `CalendarDay.key` se renombró a `date` (10 casos de `lib/calendar.ts` siguen bien).
  - Los chips de evento en computadora miden unos 16 px de alto a propósito: CA-16 pide 44 px en celular, donde la pieza muestra puntos y toda la casilla es un enlace.
  - Los scripts de prueba ahora se guardan en `~/.cache/ensamble-qa/` (fuera del proyecto), porque la carpeta temporal se limpia sola.
  - El calendario en celular y en computadora se dibujará dos veces en `AgendaView` (uno dentro de `Disclosure` con `md:hidden` y otro con `hidden md:block`), porque un `<details>` no puede quedar siempre abierto solo con CSS.

## Fase 3 — Piezas de eventos
- [x] T008 `eventTone()` con la prioridad rojo > ámbar > verde > gris; la tarjeta la usa, suma "hasta HH:MM" si cruza la medianoche, tachado si está cancelado y la agrupación solo con dos o más — archivos: `features/events/event-tone.ts`, `event-card.tsx`, `event-tags.tsx` — cubre: CA-6, CA-7, CA-9 — se verifica: página temporal con un evento de cada caso (choque con anticipo pendiente, confirmado, cancelado, borrador, otra agrupación) y con una sola agrupación.
- [x] T009 `EventMonthCalendar` y `DayChip`: chips con hora y tipo y "+N más" en computadora; un punto por día en celular — archivos: `features/events/components/{event-month-calendar,day-chip}.tsx` — cubre: CA-4, CA-5, CA-6, CA-15 — se verifica: mes con día vacío, con uno, con muchos eventos y con el evento de otra zona en el día correcto.
- [x] T010 `DayEvents`: lista del día elegido con "Nuevo evento" con esa fecha si es de hoy o posterior — archivos: `features/events/components/day-events.tsx`, `new-event-button.tsx` (acepta fecha) — cubre: CA-11, CA-12 — se verifica: día pasado, día de hoy y día futuro.

  - Fase 3 verificada (2026-12-18): `typecheck`, `lint`, `build`; página temporal (ya borrada) a 390 y 1280 px, sin desborde y consola de `pnpm dev` con 0 errores: calendario con evento que cruza la medianoche ("hasta 02:00"), el de Tijuana a las 22:00 en el 31 de diciembre, día con cuatro eventos (3 puntos en celular; 2 chips y "+2 más" en computadora), tachado del cancelado, colores por tono (rojo, ámbar, verde, gris), agrupación en la tarjeta solo con `activeBandId`, "Nuevo evento" con fecha en día de hoy o posterior y sin botón en día pasado, casilla vacía futura enlaza al alta y la pasada no, lista del día vacía con mensaje. Auditoría: sin `any`, `as`, `useEffect` ni `useState`.
  - Decisiones de interpretación: el evento de **otra agrupación** va gris salvo que choque (así se leyó CA-6); el **cancelado** es siempre gris. La tarjeta de Inicio ahora pinta en verde lo confirmado (antes solo rojo y ámbar), porque la tarjeta es la misma (CA-3).
  - `EventLink` es el único lugar donde se decide a dónde lleva un evento; la fase 5 lo amplía para borradores y otra agrupación.

## Fase 4 — Pantalla
- [x] T011 Filtros por estado y agrupación que reescriben la URL, conservando mes y vista; el de agrupación solo con dos o más — archivos: `features/events/hooks/use-agenda-filters.ts`, `features/events/components/agenda-filters.tsx` — cubre: CA-8, CA-9 — se verifica: el filtro se conserva al cambiar de mes y de vista; sin estado propio en el componente.
- [x] T012 `AgendaToolbar` y `AgendaView`: sin `?view=`, computadora con calendario arriba y celular con lista primero y calendario plegado; con `?view=` se muestra esa vista — archivos: `features/events/components/{agenda-toolbar,agenda-view}.tsx` — cubre: CA-1, CA-3, CA-4 — se verifica: a 390 y 1280 px, ambas vistas y el botón de cambio.
- [x] T013 Página: valida la URL, pide a `getAgenda` con `try/catch`, vacío y error con reintento en español, carga con esqueleto, "hoy" tras `connection()` y `Suspense`, y el músico vuelve a su inicio — archivos: `app/(app)/calendar/page.tsx`, `features/events/components/agenda-view.tsx` — cubre: CA-2, CA-14, CA-17 — se verifica: mes sin eventos, filtro sin resultados, fallo forzado temporal de `getAgenda`, y rol músico.

  - Fase 4 verificada (2026-12-18): `typecheck`, `lint`, `build`; recorrido con Chrome sin interfaz a 390 y 1280 px, 88 casos sin fallas: vista inicial (lista en celular, calendario en computadora, con la vista activa marcada), `?view=list` y `?view=calendar` (en celular el calendario plegado y se abre), mes anterior, siguiente y "Hoy", filtro por estado y por agrupación (conservan mes y vista), URL inválida, mes y filtro sin resultados, día abierto con "Nuevo evento", sin desborde, táctiles de 44 px en celular, consola de `pnpm dev` con 0 errores y músico redirigido a Mis eventos. Fallo forzado de `getAgenda` (cambio temporal, restaurado): mensaje en español, un solo h1, "Reintentar" a la misma URL y vuelve al quitar el fallo. Auditoría: sin `any`, `as`, `useEffect` ni `useState`.
  - El parámetro de agrupación en la URL es `bandId`.
  - Las etiquetas de estado viven en un solo archivo (`status-labels.ts`); las etiquetas de la tarjeta lo usan.

## Fase 5 — Borrador, agrupación y cierre
- [x] T014 Ventana del borrador: "Continuar" y "Eliminar" con confirmación; "Eliminar" simulado, no borra y avisa que se completará con el backend — archivos: `features/events/components/draft-dialog.tsx`, `features/events/api.ts` — cubre: CA-13 — se verifica: con teclado y celular; el borrador sigue en la lista tras "Eliminar".
- [x] T015 Cambio de agrupación simulado al abrir un evento de otra: cookie `ensamble-band` escrita por una acción de servidor — archivos: `features/bands/server/active-band.ts` (y su acción), enlace del evento — cubre: CA-13 — se verifica: al abrir un evento de la otra agrupación cambia la activa; la cookie solo guarda un id inventado.
- [x] T016 Regresión completa: specs 001 a 003 (43 casos y 17 de fallo) y recorrido de la Agenda — archivos: scripts temporales — cubre: CA-1 a CA-17 — se verifica: sin fallas nuevas, consola de `pnpm dev` limpia en todas las pantallas a 390 y 1280 px, sin desborde horizontal, sin objetos táctiles menores de 44 px, y recorrido con teclado.
- [x] T017 Auditoría final y cierre — archivos: `spec.md`, `plan.md`, `tasks.md`, `specs/README.md`, `memory.md`, `docs/reglas-de-negocio.md` (2.5: filtro único de estado, prioridad de color, "hasta HH:MM"), `components/ui/README.md` — cubre: todos — se verifica: sin hallazgos de la auditoría, ninguna pieza sin uso, criterios marcados y "Cómo probar a mano" completo.

  - Fase 5 verificada (2026-12-18): `typecheck`, `lint`, `build`. Ventana del borrador y cambio de agrupación con Chrome sin interfaz a 390 y 1280 px: 44 casos sin fallas (continuar, eliminar con confirmación, cancelar, resultado simulado, el borrador sigue en la lista, Escape y reapertura, botones de 44 px, abrir un evento de otra agrupación cambia la activa y el nombre en el menú, volver a la primera, chip del calendario). Fallos forzados (versión compilada con fallos inyectados, ya restaurada): 34 casos sin fallas (iniciar sesión, crear cuenta, Google, buscar agrupaciones, eliminar borrador y cargar la agenda: mensaje en español, botón disponible, lo escrito se conserva).
  - Regresión de las specs 001 a 004 reescrita (la anterior se perdió): 97 casos bien y 2 fallas en el script, no en la app ("ventana de unirse"); en prueba aislada la ventana abre 4 de 4 veces. Cubre títulos, un solo h1, sin desborde, consola, táctiles de 44 px, "Saltar al contenido", inicio de sesión, registro (cambio de rol conserva lo escrito), músico sin agrupación, acceso del músico a la Agenda, Inicio y menú. Los scripts viven en `~/.cache/ensamble-qa/` (fuera del proyecto).
  - Auditoría final (T017): sin `any` ni `as` forzados en lo nuevo (quedan los `as React.CSSProperties` del `sidebar` de shadcn, anteriores); el único `useEffect` es el de `useAsyncResult` (spec 003, con su limpieza); ninguna pieza sin uso.
  - Cambio de agrupación: cookie `ensamble-band` (httpOnly, id de prueba) escrita por una acción de servidor; `getSession` la lee. `docs/reglas-de-negocio.md` (2.5) actualizado.

## Cobertura de criterios
| Criterio | Tareas |
|---|---|
| CA-1 | T007, T012, T016 |
| CA-2 | T002, T004, T007, T013 |
| CA-3 | T012 |
| CA-4 | T006, T009, T012 |
| CA-5 | T009 |
| CA-6 | T008, T009 |
| CA-7 | T001, T002, T008 |
| CA-8 | T004, T011 |
| CA-9 | T001, T004, T008, T011 |
| CA-10 | T003 |
| CA-11 | T002, T010 |
| CA-12 | T010 |
| CA-13 | T014, T015 |
| CA-14 | T013 |
| CA-15 | T001, T002, T005, T009 |
| CA-16 | T006, T007, T016 |
| CA-17 | T013 |

## Cómo probar a mano
Con `pnpm dev`, a 390 px y en computadora, con la consola del navegador abierta:
1. **Agenda** (menú): calendario en computadora y lista en celular; en celular, "Calendario" y "Lista" cambian la vista y el calendario va plegado bajo la lista.
2. **Mes:** flechas, "Hoy"; vuelve a diciembre de 2026 con los eventos de ejemplo. Febrero de 2027 está vacío.
3. **Historial:** noviembre de 2026 trae un evento realizado y uno cancelado (tachado).
4. **Filtros:** por estado (p. ej. "Por finalizar" muestra el cumpleaños del 12) y por agrupación; cambia de mes y de vista y se conservan.
5. **Colores:** rojo con "Choque" (26 de diciembre), ámbar (Posada), verde (confirmados), gris (el resto y la otra agrupación).
6. **Día 19:** cuatro eventos; en computadora dos chips y "+2 más", en celular tres puntos. Tocarlo abre la lista del día con "Nuevo evento".
7. **Día vacío:** uno de hoy en adelante abre el alta con la fecha; uno pasado no hace nada.
8. **Borrador** (XV años): ventana con "Continuar" y "Eliminar"; "Eliminar" pide confirmación y avisa que es simulado.
9. **Otra agrupación:** tocar un evento de "Los Norteños del Valle" cambia el nombre en el menú y abre su detalle.
10. **Músico:** cambia la cookie `ensamble-role` a `musician` o entra como músico y abre `/calendar`: te manda a Mis eventos.

Los mensajes de fallo no se pueden provocar desde la interfaz mientras todo sea simulado.

## Pendientes
- Pruebas automáticas, cuando se instale Vitest: semanas del mes, día de un evento según su zona (incluido el que cruza la medianoche), prioridad de color, filtro por estado con "por finalizar" y valores inválidos de la URL.
- Con dos agrupaciones, "Eliminar" borrador y el cambio de agrupación dependen del servidor: hoy están simulados.
- Si se toca un borrador de otra agrupación, "Continuar" no cambia la agrupación activa.
- Fuera de esta spec: sincronización con Google Calendar, bitácora de cambios del evento, alta y detalle del evento, vistas de semana y día, y el mismo calendario para el músico (Mis eventos).
