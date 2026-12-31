# Memoria del proyecto Ensamble

Estado y contexto entre sesiones. No repite las reglas: apunta a ellas. Sin datos personales, claves ni datos reales de clientes.

## 1. Reglas de seguridad (obligatorias)

1. **Sin commit ni push sin consentimiento previo y explícito.** Se pide cada vez; aprobar uno no autoriza el siguiente. Tampoco merge, rebase, reescribir historial, borrar ramas, abrir PR o desplegar.
2. **Prohibido borrar registros de base de datos,** en cualquier entorno: ni `DELETE`, `TRUNCATE`, `DROP`, reinicio de base, ni migraciones que eliminen tablas o columnas. Si hiciera falta, se explica y lo ejecuta una persona.
3. **Prohibido tocar información sensible sin autorización:** no leer, mostrar, copiar ni modificar `.env*`, claves o tokens; no usar datos reales de clientes o músicos; no enviarlos a servicios externos ni escribirlos en logs, pruebas, documentos o commits.
4. **Ante la duda, preguntar antes.** Esto incluye migraciones, cambios de permisos o de autenticación y cualquier cosa que no se pueda deshacer.

Estas reglas son sobre lo que hace quien desarrolla (persona o asistente) sobre el proyecto y sus datos. Las funciones de la app, como borrar un borrador, se rigen por `docs/reglas-de-negocio.md`.

## 2. Qué es
App para administrar grupos musicales que tocan en eventos (México). Nombre provisional: **Ensamble**. Roles por agrupación: administrador y músico.

## 3. Dónde mirar
| Tema | Archivo |
|---|---|
| Instrucciones, stack, estructura y comandos | `CLAUDE.md` |
| Principios, parámetros y organización del código | `docs/constitution.md` |
| Reglas de negocio | `docs/reglas-de-negocio.md` |
| Cotización | `docs/cotizacion.md` |
| Specs por feature (SDD): comandos `/sdd-specify`, `/sdd-plan`, `/sdd-tasks`, `/sdd-implement`, `/sdd-revision-cel-computer` | `specs/`, `.claude/commands/` |
| Prototipo (referencia visual y de flujo) | `prototipo.html`, `docs/prototipo.md` |

## 4. Estado actual (2026-12-31)
- **Hecho:** prototipo navegable; constitution aprobada (v1.1); esqueleto en Next.js por módulos; shadcn/ui con el tema del proyecto, separado por tipo en `components/ui`; layout con menú lateral e inferior, encabezado y campana (vacía). Desde el 2026-12-16 (ajustes sin spec, a petición de quien desarrolla): campana y nombre de la agrupación en el menú lateral; Inicio con indicadores y "Próximos eventos" (datos simulados); pantallas de entrada como en el prototipo. Spec 002 (estándares de interfaz, 2026-12-15): bordes y áreas táctiles de 44 px, pantallas de error y de dirección inexistente, títulos de pestaña y "Saltar al contenido". Spec 004 (2026-12-18): Agenda del administrador con calendario mensual propio (piezas genéricas en `components/ui`), lista, historial por meses, filtros por estado y agrupación, borradores y cambio de agrupación, con datos simulados. Spec 005 (2026-12-21): revisión de componentes sin cambios visibles (`ButtonLink`, `ExternalButtonLink`, `WrapButton`, `TextButton`, `DayLink`; nombre accesible al quitar un instrumento; se borró `card`). Spec 006 (2026-12-21): botón "Cargar más" (sin scroll infinito) en la lista del mes de Agenda (10 en 10) y en Próximos eventos de Inicio (3 en 3), con un componente genérico (`LoadMoreList` y `useLoadMore`) y acciones de servidor que devuelven las tarjetas ya dibujadas; enums de Zod en lugar de cadenas sueltas (`loadStatus`, `deleteDraftStep`, `agendaView`). Spec 001: pantallas de inicio de sesión, registro, invitación y aviso del músico sin agrupación, con datos simulados.
- **Spec 007 (Perfil), terminada el 2026-12-23** (frontend simulado): tipos, cálculos, datos simulados, guardado automático, "Mis datos" para ambos roles y, para el administrador, agrupaciones, formatos, cobro, cuota, mensajes de WhatsApp, logotipo y cotización. Se corrigió además que el tabulador quedara atrapado en el selector de instrumentos. `pnpm test` corre Vitest en `packages/shared`.
- **Spec 008 (Ventana reutilizable), terminada el 2026-12-23:** toda ventana se arma con `Modal` o `ConfirmDialog` (`components/ui/overlays`). Sin probar aún con un formulario largo real ni con el teclado del celular.
- **Ajustes sin spec (2026-12-23, a petición de quien desarrolla):** iconos en los botones de Perfil; el nombre, estado y (2026-12-24) formatos y logotipo de la agrupación se editan en una ventana; Perfil separa "Tu cuenta" de los "Ajustes de <agrupación>" y junta cobro y cuota en una tarjeta y "Crear otra agrupación" es otra (simulado; las creadas se pierden al recargar, salvo el nombre de la abierta).
- **Spec 009 (Alta de evento), terminada el 2026-12-29** (frontend simulado): formulario en `/events/new` (cliente, fecha, lugar, horario, ropa, cobro, desglose y músicos), borradores en la memoria del servidor que salen en Agenda e Inicio, continuar un borrador y aviso al salir sin guardar. La cuota por administrar es opcional y empieza en 0. Después del cierre, el mismo día: no se pueden marcar más músicos de un instrumento que sus puestos (CA-31, probado solo a 1280 px) y los datos de prueba tienen los 16 de planta de Banda en la segunda agrupación. Pendientes en su `tasks.md`.
- **Spec 010 (varios instrumentos en el alta de evento), fases 1 a 5 el 2026-12-29:** la ficha tiene una lista de instrumentos (el primero es el principal), el evento guarda el puesto que ocupa cada quien, se ocultan los músicos sin puesto y "Músico nuevo" usa `InstrumentPicker`. Lo que falta se ve dentro de "Puestos de este evento" y cada instrumento es un badge que cambia con cuál toca. Falta `/sdd-revision-cel-computer 010` y el cierre.
- **Spec 011 (detalle del evento), terminada el 2026-12-30** (frontend simulado): `/events/[id]` muestra el evento, publica, cambia el anticipo, confirma, envía por WhatsApp y edita por sección con las piezas del alta; "Continuar" lleva ahí. El almacén simulado es `features/events/server/event-store.ts`. Los eventos de ejemplo tienen detalle inventado. Después del cierre: Datos y Cobro se editan en ventana con secciones plegables y Músicos en pantalla completa. `Modal` solo se cierra solo cuando la pantalla se oculta de verdad (las pruebas en la versión compilada no veían el fallo de desarrollo).
- **Spec 012 (cancelar y borrar evento), terminada el 2026-12-31** (frontend simulado), sin commit: cancelar y borrar desde el detalle; borrar borradores desde la Agenda (ya no es simulado). Con el servidor, borrar será lógico. Además: "Ver más" en los músicos del detalle y "Ver quiénes son" para los ocultos del alta.
- **Funciona:** `/api/health`. Salvo las de entrada, Inicio, Agenda y Perfil, las pantallas muestran "Pendiente" y el resto de la API responde 501.
- **Sin instalar:** Supabase, Drizzle y PDF. Vitest solo en `packages/shared` (sin pruebas de componentes).
- **Provisional:** la agrupación activa del administrador sale de la cookie `ensamble-band` (la escribe una acción de servidor al abrir un evento de otra agrupación); el rol de la sesión sale de la cookie `ensamble-role` (y `ensamble-no-band` para el músico sin agrupación), que escriben el inicio de sesión y el registro simulados (`server/auth/session.ts`, `features/auth/api.ts`); sin cookie es administrador. `/` redirige a `/login` desde `next.config.ts`.
- **Git:** repositorio con un primer commit en `main` y remoto `origin`.

## 5. Decisiones clave
- Todo en Next.js (pantallas y API); sin servidor aparte.
- Código y rutas en inglés; interfaz y documentos en español.
- Entrada con Google o con correo y contraseña; invitación por enlace. Sin SMS ni WhatsApp de pago.
- Costo cero mientras no haya ingresos (Vercel Hobby es solo para uso no comercial).
- No usar UX Pilot.
- SDD (2026-12-14): no se programa sin spec, plan y tareas aprobados.
- Revisión en celular y computadora (2026-12-23): una sola vez al terminar todas las fases, con `/sdd-revision-cel-computer`, para no alargar cada fase.
- Componentes reutilizables (2026-12-16): las pantallas y los componentes de negocio se arman con componentes, sin HTML en crudo; lo que se repite o tiene identidad propia es un componente. No se crean piezas sin uso.
- Revisión por spec (2026-12-21): cada spec con componentes se revisa con `.claude/commands/best-practices-react.md` al escribir el plan y otra vez al cerrar, con los hallazgos reportados antes de darla por terminada.
- Pruebas en el navegador (2026-12-30): solo en la fase de cierre de cada spec, no entre fases, porque alargaban demasiado.
- shadcn/ui primero (2026-12-30): antes de crear un componente de interfaz desde cero, revisar si ya existe en `components/ui` o en la librería de shadcn. Si shadcn lo tiene, proponerlo y usarlo (colocado en la carpeta de su tipo y solo con las partes que se usen); solo si no sirve, crear uno propio y decir por qué.
- Funciones reutilizables (2026-12-28): antes de crear una función, buscar si ya existe una que haga lo mismo (`apps/web/lib`, `apps/web/hooks`, `packages/shared`). Si una sirve también a otro componente, se mueve a una librería genérica: a `packages/shared` si es pura y la usará también la app móvil; si no, a `apps/web/lib` o `hooks`. Lo que solo usa un componente se queda en él.

## 6. Pendientes
- **Por decidir:** qué funciona sin conexión; recuperación de contraseña; si la invitación admite contraseña; quién hereda una agrupación.
- **Por hacer:** specs 003 a 009, 011 y 012 terminadas; falta el cierre de la 010; siguen la pantalla Músicos, finalizar y la cotización; se construyen las pantallas antes del modelo de datos (decisión de quien desarrolla, 2026-12-17); mismo calendario para el músico (Mis eventos, regla 2.10), "Cargar más" por cursor (no por posición) cuando exista el servidor, nombres de campo de formulario con el enum `registerField` (decisión pendiente), Google Calendar, bitácora de cambios del evento y vistas de semana y día quedan para specs futuras; (de la spec 001 quedan pendientes en `specs/001-auth/tasks.md`) con el servidor, comprobar en `switchBand` que la persona administra la agrupación y mostrar en toda la app el nombre guardado en Perfil; pruebas de componentes (Vitest en `apps/web`, por decidir); `docs/modelo-de-datos.md` con la tabla de permisos; primer flujo completo (entrar, crear agrupación, dar de alta músicos).

## 7. Cómo actualizar este archivo
Al terminar un cambio que modifique el estado, una decisión o un pendiente: actualizar las secciones 4 a 6, con fecha. Las reglas de negocio nuevas van en su documento, no aquí.
