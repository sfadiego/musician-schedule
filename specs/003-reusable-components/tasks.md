# 003 — Componentes reutilizables · Tareas

**Estado:** terminadas el 2026-12-16 (aprobadas ese día) · **Plan aprobado:** 2026-12-16

Cada fase termina con `typecheck`, `lint`, `build`, revisión en celular (390 px) y computadora, y auditoría de lo nuevo o tocado con `.claude/commands/best-practices-react.md` (CA-9). Los datos temporales de prueba se borran antes de cerrar.

## Fase 1 — Datos, formato y tarjeta de evento
- [x] T001 Tipos `eventSummary` y `timeZone`, y tres eventos de ejemplo ordenados — archivos: `packages/shared/src/events.ts`, `features/events/mock.ts` — cubre: CA-1c, CA-1d — se verifica: `typecheck` y el mock cumple el esquema.
- [x] T002 Formato de montos, fecha y hora con zona recibida — archivos: `lib/format.ts` — cubre: CA-6, CA-1d — se verifica: casos sueltos con otra zona y otro año.
- [x] T003 Etiquetas y tarjeta de evento — archivos: `features/events/components/{event-tags,event-card}.tsx` — cubre: CA-1, CA-1a, CA-1b, CA-1e — se verifica: con datos temporales, todos los casos de CA-1f y un lugar muy largo.
- [x] T004 Lista con mensaje de vacío, usada en Inicio — archivos: `event-list.tsx`, `dashboard-overview.tsx` — cubre: CA-1f, CA-2 — se verifica: Inicio con tres tarjetas y con la lista vacía.

  - Fase 1 verificada (2026-12-16): `typecheck`, `lint`, `build`; Inicio a 390 px y 1280 px sin desborde; casos de CA-1f, otra zona, otro año, texto muy largo y lista vacía con una página temporal, ya borrada. Auditoría de lo nuevo sin hallazgos.

## Fase 2 — Piezas de Inicio y paso de datos
- [x] T005 Sección e indicadores; `StatCard` se mueve a eventos — archivos: `features/events/components/{section,dashboard-stats,stat-card,dashboard-overview}.tsx`, `components/ui/README.md` — cubre: CA-3, CA-11 — se verifica: Inicio se ve igual y `dashboard-overview` solo compone.
- [x] T006 Nombre de la agrupación por composición — archivos: `components/layout/{band-label,app-shell,app-sidebar}.tsx` — cubre: CA-9 — se verifica: el menú se ve igual con administrador, músico y músico sin agrupación.

  - Fase 2 verificada (2026-12-16): `typecheck`, `lint`, `build`; capturas de Inicio y del menú (administrador, músico y sin agrupación, 390 px y 1280 px) idénticas a las de antes.
  - Lección: `build` no detecta que se pasen iconos o funciones de un componente de servidor a uno de cliente; la pantalla se queda cargando. Verificar siempre en el navegador y revisar el registro del servidor.
  - `role` aún atraviesa `AppShell` y `AppSidebar` para llegar al menú. Se deja así: es un valor simple y las opciones (con iconos) no pueden cruzar de servidor a cliente.

## Fase 3 — Mensaje centrado y entrada
- [x] T007 Reescribir los recorridos de regresión de las specs 001 y 002 y correrlos antes de cambiar nada — archivos: scripts temporales — cubre: CA-10 — se verifica: pasan con el código actual.
- [x] T008 Mensaje centrado en sus cuatro lugares — archivos: `components/layout/{message-screen,error-screen,not-found-screen}.tsx`, `no-band-notice.tsx`, `register-form.tsx` — cubre: CA-4 — se verifica: mismos textos y acciones, nivel de título correcto y aviso al lector de pantalla.
- [x] T009 Encabezado de entrada, enlace destacado y línea "pregunta + enlace" — archivos: `features/auth/components/{auth-header,text-link}.tsx`, páginas de entrada, `login-form.tsx`, `register-form.tsx` — cubre: CA-5, CA-6 — se verifica: regresión de T007 y áreas de 44 px.

  - Fase 3 verificada (2026-12-16): `typecheck`, `lint`, `build`; 43 recorridos de las specs 001 y 002 en navegador (390 px), sin fallas antes y después del cambio; capturas comparadas. Páginas temporales borradas. `register-form` sigue monolítico hasta la fase 5.

## Fase 4 — Consultas y fallos
- [x] T010 Hook de consultas y las tres búsquedas — archivos: `hooks/use-async-result.ts`, `band-search.tsx`, `band-name-field.tsx`, `instrument-picker.tsx` — cubre: CA-8, CA-9 — se verifica: buscan igual y, forzando el fallo, el campo sigue usable.
- [x] T011 Fallos al entrar, registrarse y solicitar unirse; sin tipos forzados en `login-form` — archivos: `login-form.tsx`, `register-form.tsx`, `no-band-notice.tsx` — cubre: CA-7, CA-9 — se verifica: forzando cada fallo, hay mensaje, se conserva lo escrito y el botón vuelve.

  - Fase 4 verificada (2026-12-16): `typecheck`, `lint`, `build`; 17 casos de fallo forzado en navegador (restaurados los datos simulados) y la regresión de 43 recorridos. "Saltar al contenido" falló en 2 de 3 primeras corridas tras arrancar el servidor y pasó en la siguiente y 6 veces aislado; parece de tiempos de la prueba (esta fase no toca el marco). Revisarlo en T013.
  - Corregido de paso: al cambiar de músico (con agrupación elegida) a administrador, el registro enviaba una solicitud.
  - El `as keyof Errors` de `register-form` se quita en T012.

## Fase 5 — Registro y cierre
- [x] T012 Partir el registro en hook y grupos de campos — archivos: `features/auth/hooks/use-register-form.ts`, `features/auth/components/{account-fields,musician-fields,admin-fields,register-form}.tsx` — cubre: CA-9 — se verifica: regresión de la spec 001, en especial conservar lo escrito al cambiar de rol.
- [x] T013 Auditoría final y cierre de documentos — archivos: `spec.md`, `specs/README.md`, `memory.md` — cubre: CA-9, CA-10, CA-11 — se verifica: regresión completa, ninguna pieza sin uso y sin hallazgos de la auditoría.

  - Fase 5 (2026-12-16): `typecheck`, `lint`, `build`; 17 casos de fallo sin fallas; auditoría sin tipos forzados ni piezas sin uso. Regresión: 42 de 43. "Saltar al contenido" falla solo al final del recorrido completo (deja de responder al Tab tras el bloque de registro, aun recargando); en navegador recién abierto funciona siempre. Se atribuye al navegador de prueba; causa exacta no identificada.
  - Error visto solo con `pnpm dev`: `new Date()` en `EventCard`. Corregido con `await connection()` y `Suspense` por tarjeta. Desde ahora, cada fase revisa también la consola de desarrollo.

## Cobertura de criterios
CA-1 T003 · CA-1a, CA-1b, CA-1e T003 · CA-1c T001 · CA-1d T001, T002 · CA-1f T003, T004 · CA-2 T004 · CA-3 T005 · CA-4 T008 · CA-5 T009 · CA-6 T002, T009 · CA-7 T011 · CA-8 T010 · CA-9 todas las fases, T006, T010–T013 · CA-10 T007, T013 · CA-11 T005, T013

## Cómo probar a mano
Con `pnpm dev`, a 390 px y en computadora, con la consola del navegador abierta:
1. **Inicio:** tres tarjetas de evento; ámbar en la de anticipo pendiente y rojo con "Choque" en la última.
2. **Entrada:** `/login`, `/register` e `/invite/abc` comparten el encabezado.
3. **Registro:** elige un rol, escribe algo y cambia de rol: se conserva.
4. **Sin agrupación:** regístrate como músico sin elegir una y abre "Unirme a una agrupación".
5. **Mensaje centrado:** una dirección que no existe (`/xyz`).

Los mensajes de fallo no se pueden provocar desde la interfaz mientras todo sea simulado.

## Pendientes
- ~~Error de hidratación del menú en celular (venía del primer commit).~~ Corregido el 2026-12-16 en `sidebar.tsx`, a petición de quien desarrolla: 11 pantallas sin errores de consola a 390 px y 1280 px.
- Pruebas automáticas de formato de fechas y montos, cuando se instale Vitest.
