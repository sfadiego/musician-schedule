# 006 — Cargar más eventos · Plan

**Estado:** terminado el 2026-12-21 (aprobado el mismo día, corregido tras la revisión QA) · **Spec aprobada:** 2026-12-21

## Enfoque
Un componente de cliente genérico, `LoadMoreList`, dibuja el primer bloque que le manda el servidor y, al pulsar "Cargar más", pide el siguiente a una **acción de servidor** que devuelve las tarjetas ya dibujadas. Es el patrón de Next para "cargar más" y deja el cliente igual cuando exista el servidor real: solo cambia lo que hace `api.ts`.

Se descartaron:
- **Mandar todas las tarjetas y ocultar las que sobran:** no pagina de verdad y mandaría todo cuando haya cientos de eventos.
- **Una librería o un componente de terceros:** sin dependencias nuevas (decisión del 2026-12-21).

### Flujo
1. La página de servidor calcula el primer bloque (10 en Agenda, 3 en Inicio) y cuántos faltan. En Agenda sale de cortar `agenda.events` (que sigue completo para el calendario); en Inicio lo da `getDashboard` (`nextEvents` y `moreNext`).
2. `PagedEventList` (servidor) dibuja las tarjetas del primer bloque con `EventItem` y se las pasa a `LoadMoreList` junto con la acción (ya atada a la consulta).
3. Al pulsar, `useLoadMore` llama a la acción con cuántos elementos lleva; la acción **vuelve a leer la sesión en el servidor**, valida con Zod y responde con las siguientes tarjetas y cuántas faltan.
4. Al cambiar mes, estado, agrupación o vista, la lista se reinicia porque `LoadMoreList` lleva una `key` hecha **solo con esos cuatro valores** (nunca con `day`): abrir o cerrar un día no la reinicia (CA-11).

### Piezas
| Pieza | Dónde | Qué hace |
|---|---|---|
| `LoadMoreList` | `components/ui/display/load-more-list.tsx` (cliente) | `<ul>` con el primer bloque y los bloques cargados, botón "Cargar más (N restantes)", "Cargando…", error con "Reintentar" y zona de anuncio. No conoce eventos. Define su propio tipo `LoadMorePage = { items: { id: string; node: ReactNode }[]; remaining: number }` |
| `useLoadMore` | `hooks/use-load-more.ts` | Recibe `first` y `loadMore` **por parámetro** (no importa acciones ni red). Guarda las páginas cargadas, los faltantes y `idle`/`loading`/`failed`; descarta los `id` ya mostrados |
| `EventItem` | `features/events/components/event-item.tsx` | La tarjeta con su `Suspense` (hoy dentro de `EventList`); la usan `EventList`, `PagedEventList` y la acción |
| `PagedEventList` | `features/events/components/paged-event-list.tsx` | Une lista vacía, primer bloque y `LoadMoreList` |
| `visibleBandId` | `features/events/visible-band.ts` | **Una sola** regla "mostrar la agrupación solo si hay más de una": `visibleBandId(bands, activeBandId)`. La usan `AgendaView` y la acción, para que las tarjetas cargadas se vean igual que las primeras |
| `loadMoreAgendaEvents`, `loadMoreNextEvents` | `features/events/server/load-more-events.tsx` (`"use server"`) | Validan, leen la sesión (solo administrador), calculan `visibleBandId` y devuelven la siguiente página |
| `getEventsPage`, `getNextEvents` | `features/events/api.ts` | Simulados. `getAgenda` y `getEventsPage` comparten una función interna de filtro y orden, para que no se desfasen |
| `eventPage` | `packages/shared/src/events.ts` | Esquema Zod **de datos** para `api.ts`: `events: EventSummary[]` y `remaining`. No se usa para el componente |
| `dashboardSummary` | `packages/shared/src/events.ts` | Pierde `.max(3)`; suma `moreNext`; `upcomingCount` se deriva de la misma lista que `nextEvents` |
| `pageSizes` | `features/events/page-sizes.ts` | `agenda = 10`, `home = 3`; única fuente del tamaño |

`EventList` se queda para el detalle de un día (sin botón, CA-12).

### Agenda: una sola lista en pantalla
Hoy `AgendaView` dibuja `list` dos veces (bloque de celular y de computadora, ambos montados). Con estado habría dos listas con cargas distintas. Se reorganiza en un solo contenedor flexible con `order-*` y `md:order-*`:
- Celular: lista primero y calendario plegado (`Disclosure`) debajo.
- Computadora: calendario arriba y lista debajo.
El calendario puede seguir dibujado dos veces (no tiene estado).

### Comportamiento del componente
- **Foco (CA-6):** el elemento a enfocar es el primero de la última página cargada, **derivado** de las páginas guardadas, sin estado aparte. Se enfoca con una función definida **fuera** del componente (identidad estable), para que no se repita en cada render. El `<li>` lleva `tabIndex={-1}` y anillo `focus-visible`; se enfoca el `<li>`, no el enlace, que puede no estar listo dentro de su `Suspense`.
- **Botón (CA-4):** mientras carga usa `aria-disabled` y se ignora el clic, no `disabled`, para no perder el foco del teclado.
- **Anuncio (CA-6):** "Se cargaron N eventos más" derivado de la última página, en una zona de estado; el error se anuncia como alerta.
- **Duplicados (CA-2):** el hook ignora los `id` ya mostrados. Con servidor real se cambiará el desplazamiento por un cursor (último `startsAt` + `id`); la firma `loadMore(offset)` se encapsula para que ese cambio no toque el componente.

### Cumplimiento de `best-practices-react.md` (revisión del plan)
1. **Prop drilling:** `LoadMoreList` recibe `first`, `loadMore` e `itemName` y los usa directo. `activeBandId` baja de `AgendaView` a `PagedEventList` y de ahí a `EventItem`, y cada uno lo usa; la regla de visibilidad vive en `visibleBandId`, no se reenvía calculada.
2. **`useEffect`:** ninguno. La carga y el foco se resuelven en el manejador del clic y con una referencia estable; el reinicio lo hace la `key`.
3. **Estado redundante:** son estado las páginas cargadas, `remaining` (verdad del servidor, no deducible) y el estado de la carga. Se derivan al dibujar: el texto del botón, el anuncio, el elemento a enfocar y si se ve el botón. Copiar `first` a `useState` es válido porque la `key` reinicia, sin efectos de sincronización.
4. **Componentes grandes:** lógica en `useLoadMore`; `LoadMoreList` solo dibuja; el filtro y orden en `api.ts`.
5. **Datos y errores:** el hook **recibe** `loadMore` por parámetro y no importa red ni acciones; la acción usa `api.ts`; `try/catch` con estado `failed` y "Reintentar" (CA-5).
6. **Tipado:** dos tipos distintos y sin mezclar: `eventPage` (Zod, datos) y `LoadMorePage` (interfaz). Sin `any` ni `as`; desplazamiento validado con Zod (entero ≥ 0).

## Seguridad y reglas
- El permiso se comprueba en el servidor: la acción solo responde al administrador y toma la agrupación activa de la sesión.
- Al músico no se le enviaría nada: Inicio y Agenda son del administrador.
- Dinero y fechas no cambian.

## Datos simulados
`mock.ts` hoy tiene **11 eventos en diciembre** de 2026. Se suman al menos 12 más (23 o más) para ver 10 + 10 + 3 y probar los filtros por estado y agrupación. `nextEventsMock` suma al menos 4 próximos tras los 3 actuales (7 o más). `upcomingCount` pasa a derivarse de esa lista.

## Archivos
| Fase | Archivos |
|---|---|
| 1. Datos y API simulados | `packages/shared/src/events.ts`, `features/events/{mock.ts,api.ts,page-sizes.ts,visible-band.ts}`, `components/event-item.tsx`, `event-list.tsx`, `agenda-view.tsx` (usa `visibleBandId`) |
| 2. Componente genérico y acción | `components/ui/display/load-more-list.tsx`, `hooks/use-load-more.ts`, `features/events/server/load-more-events.tsx`; página temporal que se borra. **Aquí se prueba el riesgo de tarjetas asíncronas dentro de una acción** |
| 3. Agenda | `paged-event-list.tsx`, `agenda-view.tsx` (una sola lista con `order-*`) |
| 4. Inicio | `dashboard-overview.tsx`; `getDashboard` |
| 5. Verificación y cierre | `tasks.md`, `docs/reglas-de-negocio.md` (2.4 y 2.5), `memory.md`, `components/ui/README.md` |

## Capturas y herramientas de prueba
Fuera del proyecto, en `~/.cache/ensamble-qa/` (no se versionan): **`006/before/`** (línea base, tomada **al terminar la Fase 1**, después de agregar los datos y el mismo día que las del final) y **`006/after/`**. Se generan con `shots.mjs`, ampliado a las pantallas de esta spec. Los scripts `p4.mjs` y `reg.mjs` dependen de la fecha del día: se fija una fecha en el arnés antes de la regresión.

## Verificación
- Capturas a 390 y 1280 px, antes y después, para comparar las tarjetas (CA-16).
- Navegador: el botón aparece solo cuando corresponde, suma bloques hasta agotarse, no repite eventos, el calendario conserva todos los del mes, la lista se reinicia con mes, estado, agrupación y vista, **no** se reinicia al abrir un día, y el foco y el anuncio se mueven bien con teclado.
- Fallos forzados (acción que falla, con inyección temporal que se restaura): "No pudimos cargar más eventos" con "Reintentar".
- Regresión de las specs 001 a 005, `pnpm typecheck`, `pnpm lint`, `pnpm build` y consola de `pnpm dev` limpia.
- Revisión final con `best-practices-react.md` del código escrito.

## Riesgos
- **Tarjetas asíncronas dentro de una acción:** `EventCard` espera `connection()` y va en `Suspense`; se comprueba en la Fase 2, en cuanto exista el cliente que llame a la acción.
- **Reinicio por `key`:** una prueba por cada filtro y una para `?day=`.
- **Inicio cambia de regla (2.4):** se anota en `docs/reglas-de-negocio.md` al cerrar.
- **Sin Vitest:** sin pruebas automáticas de `useLoadMore`; se anota para cuando exista.
