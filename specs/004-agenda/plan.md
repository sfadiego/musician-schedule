# 004 — Agenda · Plan

**Estado:** terminado el 2026-12-18 (aprobado el 2026-12-17) · **Spec aprobada:** 2026-12-17

## Enfoque
Agenda es una página de servidor cuyo estado vive en la **URL** (`?view=`, `?month=`, `?status=`, `?band=`, `?day=`). Así los filtros se conservan al cambiar de vista o de mes (CA-8), se pueden compartir y casi no hace falta JavaScript en el navegador (guía de Next: `app/api-reference/file-conventions/page.md`, `searchParams`).

**Calendario propio, sin librería** (aprobado por quien desarrolla el 2026-12-17). Se descarta react-big-calendar porque la spec pide puntos por día y calendario plegado en celular (CA-4), zona horaria por evento (CA-15), nuestros colores (CA-6) y teclado (CA-16), y exigiría un adaptador de fechas y su hoja de estilos. Google Calendar no depende de esta decisión: la sincronización irá por la API de Google, desde el servidor. Sin dependencias nuevas.

### Piezas genéricas y reutilizables
Las reglas 2.10 ya piden el mismo calendario y lista para el músico (Mis eventos), así que desde el inicio se separa lo que no sabe de eventos de lo que sí. Esto adelanta la regla 5.4 de la constitution (subir a genérico con un segundo módulo): el segundo uso está documentado y quien desarrolla pidió componentes reutilizables.

| Pieza | Dónde | Qué hace |
|---|---|---|
| `MonthCalendar` | `components/ui/display/` | Cuadrícula del mes. Recibe `month`, `today` y `renderDay(day)`; no conoce eventos |
| `MonthNavigator` | `components/ui/navigation/` | Título del mes y enlaces anterior, "Hoy" y siguiente |
| `LinkToggle` | `components/ui/navigation/` | Botones calendario↔lista como enlaces (`aria-current`) |
| `Disclosure` | `components/ui/display/` | Bloque plegable (el calendario en celular), sin `<details>` suelto en las pantallas |
| `lib/calendar.ts` | `lib/` | Funciones puras: semanas del mes, día de un instante en una zona, mes anterior y siguiente |
| `eventTone()` | `features/events/` | Prioridad de color, única para tarjeta y cuadrícula |
| `EventMonthCalendar`, `DayChip`, `DayEvents` | `features/events/components/` | Arman el calendario con eventos usando las piezas anteriores |
| `AgendaToolbar`, `AgendaFilters`, `AgendaView` | `features/events/components/` | Composición de la pantalla |

### Cumplimiento de `best-practices-react.md`
1. **Prop drilling:** las piezas se componen con `children` y `renderDay`; nada baja más de un nivel. `AgendaView` arma las piezas, no les pasa datos para otras.
2. **`useEffect`:** ninguno. Todo se deriva en el render o en el servidor; los filtros escriben la URL en el manejador del evento.
3. **Estado redundante:** no hay `useState` para filtros, mes ni vista; la URL es la única fuente.
4. **Componentes grandes:** la lógica de fechas va en `lib/calendar.ts` (pura); el cliente usa un hook `useAgendaFilters` y `AgendaFilters` solo dibuja.
5. **Datos y errores:** la página pide solo a `getAgenda` (`api.ts`), con `try/catch` y pantalla de error con reintento (CA-14); sin `fetch` en componentes.
6. **Tipado:** `agendaQuery` de Zod valida la URL con valores por defecto; sin `any` ni `as`; el estado vacío y el error se resuelven con tipos, no con aserciones.

Estructura de la pantalla:
- `AgendaToolbar`: `MonthNavigator`, `LinkToggle` y `AgendaFilters` (cliente, reescribe la URL).
- Vista calendario: en computadora `EventMonthCalendar` arriba; en celular la lista del mes primero y el calendario dentro de `Disclosure`, con un punto por día.
- Vista lista: `EventList` (ya existe) agrupada por mes.
- `?day=`: `DayEvents`, con "Nuevo evento" con esa fecha.

## Archivos
| Fase | Archivos |
|---|---|
| 1. Datos | `packages/shared/src/events.ts` (`endsAt`, `band` en `eventSummary`; `agendaQuery`, `agenda`); `features/events/mock.ts` (2 agrupaciones, todos los estados, meses pasados); `features/events/api.ts` (`getAgenda`); `EventCard`/`EventList`/Inicio leen la zona de `event.band` |
| 2. Piezas genéricas | `lib/calendar.ts`; `components/ui/display/{month-calendar,disclosure}.tsx`; `components/ui/navigation/{month-navigator,link-toggle}.tsx`; `components/ui/README.md` |
| 3. Piezas de eventos | `features/events/event-tone.ts`; `event-card.tsx` ("hasta HH:MM", tachado, agrupación con 2 o más); `event-month-calendar.tsx`, `day-chip.tsx`, `day-events.tsx` |
| 4. Pantalla | `app/(app)/calendar/page.tsx`; `agenda-view.tsx`, `agenda-toolbar.tsx`, `agenda-filters.tsx`, `use-agenda-filters.ts`; estados vacío, error y carga; redirección del músico |
| 5. Cierre | ventana de borrador, cambio de agrupación, regresión, auditoría, `docs/reglas-de-negocio.md` (2.5), `memory.md`, `specs/README.md` |

## Datos y contratos
- `eventSummary` suma `endsAt` (ISO con zona) y `band: { id, name, timeZone }`. Se quita `timeZone` suelto de `dashboardSummary`: una sola fuente de la zona (CA-15).
- `agendaQuery` (Zod): `month` (`AAAA-MM`), `status` (enum de estados o "todos"), `bandId` opcional. Los valores inválidos de la URL caen al valor por defecto (mes actual, todos), sin error.
- `agenda`: `{ bands: BandRef[], activeBandId, events: EventSummary[] }`. Con `bands.length < 2` no se muestra filtro ni agrupación (CA-9).
- Un evento pertenece a un mes si su inicio cae en ese mes **en la zona de su agrupación** (CA-15). Los filtros se aplican en `getAgenda`, no en el componente, para que el contrato sea el mismo cuando exista `/api`.
- "Por finalizar" no se guarda: se deriva de confirmado con fecha pasada. Como el filtro por estado lo necesita, el filtro lo trata como un estado más, calculado en `api.ts` con la fecha de hoy.

## Decisiones
1. **Calendario propio, sin librería y con piezas genéricas** (aprobado el 2026-12-17).
2. **Estado en la URL** y no en memoria del navegador.
3. **Prioridad de color en un solo lugar** (`event-tone.ts`): rojo, ámbar, verde, gris; cancelado tachado.
4. **Cambio de agrupación simulado** con una cookie `ensamble-band` (como `ensamble-role`), escrita por una acción de servidor al abrir un evento de otra agrupación. Toca el archivo de sesión simulada; la cookie solo guarda un id inventado.
5. **Borrador (opción A, aprobada):** al tocarlo se abre una ventana con "Continuar" (va a `/events/new?draft=ID`) y "Eliminar" (con confirmación). Sin servidor, "Eliminar" queda simulado: no borra nada y avisa con claridad que se completará con el backend.
6. **Quitar `timeZone` de Inicio** y leerlo de cada evento, para no tener dos fuentes.

## Riesgos
- **Fecha de hoy:** `new Date()` en un componente de servidor falla con `pnpm dev` si no va tras `connection()` y `Suspense` (nos pasó en `EventCard`). `lib/calendar.ts` recibe "hoy" como dato y se calcula en un único componente envuelto así.
- **Revisar `pnpm dev`:** cada fase revisa también la consola de desarrollo, no solo `build`.
- **Datos dependientes de la URL:** con `cacheComponents` la página debe quedar dentro de `Suspense`; el layout ya lo hace.
- **Funciones o iconos de servidor a cliente:** solo falla al ejecutar. Los filtros (cliente) reciben datos simples.
- **Cruce de medianoche y zonas:** cubiertos con casos de prueba manuales (evento hasta las 02:00; agrupación en otra zona).
- **Táctiles de 44 px:** los puntos de la cuadrícula en celular se hacen botones de 44 px de alto.
- **Pruebas automáticas:** Vitest no está instalado. Pendiente de probar cuando exista: semanas del mes, día de un evento por zona, prioridad de color, filtro por estado incluido "por finalizar".

## Revisión contra la constitution
- [x] Organización por módulo (eventos en `features/events`; las piezas sin negocio en `components/ui` y `lib/`, adelantando 5.4 por el uso de 2.10) · [x] Permisos (el músico es redirigido; el servidor real comprobará por agrupación) · [x] Dinero y fechas (inicio y fin con zona; zona por agrupación; sin dinero nuevo) · [x] Seguridad (`memory.md`: solo datos inventados; la cookie guarda un id de prueba) · [x] Sin dependencias sin permiso (ninguna)
- Choque: la spec 003 dejó la agrupación fuera de la tarjeta; aquí vuelve solo con dos agrupaciones o más, como decidió la spec 004.

## Lo que necesitará del backend
- `GET` de eventos por mes, estado y agrupación, con la agrupación y su zona incluidas; paginado por mes.
- Permiso por agrupación en cada evento devuelto; los de otra agrupación solo para quien la administra.
- Al músico no se le devuelve cobro ni caja (aquí no aparecen).
- Para Google Calendar más adelante: identificador estable, fecha de última modificación y, por evento, el id externo y el estado de sincronización.
- Cambio de agrupación activa y eliminación de borrador como operaciones del servidor (desactivar, sin borrar registros).
