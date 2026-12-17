# 003 — Componentes reutilizables · Plan

**Estado:** aprobado el 2026-12-16 · **Spec aprobada:** 2026-12-16

## Enfoque
Extraer piezas pequeñas y corregir lo detectado en la auditoría. Un componente va en el módulo que lo usa y solo sube a `components/` cuando lo usa un segundo módulo (constitution 5.4). Las pantallas solo combinan piezas.

## Archivos
| Archivo | Qué hace |
|---|---|
| `features/events/components/event-card.tsx` (nuevo) | Tarjeta: bloque de fecha, datos, borde |
| `features/events/components/event-tags.tsx` (nuevo) | Estado, cobro, borrador y choque sobre `Badge` |
| `features/events/components/event-list.tsx` (nuevo) | Tarjetas y mensaje de vacío |
| `features/events/components/section.tsx` (nuevo) | Título y acción; se queda en eventos hasta que otro módulo lo use |
| `features/events/components/dashboard-stats.tsx` (nuevo) | Los cuatro indicadores |
| `features/events/components/stat-card.tsx` (movido) | Sale de `components/ui/display`: solo lo usa eventos |
| `features/events/components/dashboard-overview.tsx` | Solo compone |
| `components/layout/message-screen.tsx` (nuevo) | Mensaje centrado; lo usan el marco, agrupaciones y entrada |
| `features/auth/components/auth-header.tsx` (nuevo) | Título y subtítulo de entrada |
| `features/auth/components/text-link.tsx` (nuevo) | Enlace destacado y línea "pregunta + enlace" |
| `lib/format.ts` (nuevo) | Montos desde centavos; fecha y hora con la zona que reciba |
| `hooks/use-async-result.ts` (nuevo) | Resultado de una consulta: descarta respuestas viejas y entrega el error |
| `features/bands/components/{band-search,band-name-field}.tsx`, `features/musicians/components/instrument-picker.tsx` | Usan el hook |
| `features/auth/hooks/use-register-form.ts` (nuevo) | Estado, validación y envío del registro |
| `features/auth/components/{account-fields,musician-fields,admin-fields}.tsx` (nuevos) | Partes del formulario |
| `features/auth/components/{register-form,login-form}.tsx` | Componen, manejan fallos; `login-form` usa `role.parse` |
| `features/bands/components/no-band-notice.tsx` | Usa el mensaje centrado y maneja el fallo al solicitar |
| `components/layout/{app-shell,app-sidebar}.tsx` y `band-label.tsx` (nuevo) | El nombre de la agrupación se pasa como contenido, no atravesando componentes |
| `components/layout/{error-screen,not-found-screen}.tsx`, páginas de entrada | Usan las piezas |
| `components/ui/README.md` | Quita `stat-card` y anota la convención |

## Datos y contratos
`packages/shared/src/events.ts`:
- `eventSummary`: `id`, `type`, `startsAt` (con zona), `place`, `status` (`eventStatus`), `depositStatus` (`depositStatus`), `isDraft`, `hasClash`.
- `dashboardSummary` agrega `timeZone`, la de la agrupación.

`features/events/mock.ts`: tres eventos inventados. La lista llega ya filtrada y ordenada, como la entregará el servidor. Sin endpoints.

## Decisiones
- **Sin librerías nuevas:** el hook y el manejo de errores se escriben con React; TanStack Query o Zustand se consultarían aparte.
- **Sin Context** para el nombre de la agrupación: basta la composición.
- **Sin "Saldo pendiente" ni "Liquidado":** solo aplican a eventos cerrados.
- **Errores:** mensaje junto al botón, con `role="alert"`; el detalle técnico no se muestra.

## Orden
1. Datos, formato y tarjeta de evento. 2. Piezas de Inicio y prop drilling. 3. Mensaje centrado y entrada. 4. Hook de consultas y manejo de fallos. 5. Partir el registro y auditoría final. Cada fase se verifica antes de la siguiente.

## Riesgos
- Partir el registro puede romper la spec 001 (conservar lo escrito al cambiar de rol): el estado sigue en un solo hook.
- Los scripts de regresión de las specs 001 y 002 se perdieron con la carpeta temporal: hay que reescribir los recorridos antes de la fase 3.
- Los fallos no ocurren con datos simulados: se prueban forzándolos temporalmente.
- "Año actual" y "hoy" se calculan en el servidor después de leer la sesión (`cacheComponents`).

## Revisión contra la constitution
- [x] Organización por módulo · [x] Permisos (Inicio redirige al músico) · [x] Dinero y fechas (zona de la agrupación) · [x] Seguridad (`memory.md`) · [x] Sin dependencias sin permiso
- [ ] Pruebas automáticas de dinero (6): pendientes hasta instalar Vitest.

## Lo que necesitará del backend
Próximos eventos con estos campos, filtrados y ordenados; zona horaria de la agrupación; cálculo de choques e indicadores; y permiso de administrador por agrupación.
