# agenda-musicos

App para administrar grupos musicales que tocan en eventos (México). Nombre provisional: **Ensamble** (no se ha revisado si está libre).
Estado: **inicio de desarrollo**. El esqueleto está creado: las pantallas muestran "Pendiente" y los endpoints responden 501, salvo `/api/health`. Las reglas se siguen validando en el prototipo.

Quien desarrolla toca en un grupo versátil, del que es la persona encargada, y en una banda: son el primer caso de prueba. Hay dos roles **por agrupación**: **administrador** (organiza) y **músico** (consulta y confirma).

## Memoria y seguridad
@memory.md

## Dónde está cada cosa
| Qué | Dónde |
|---|---|
| Constitution: principios, parámetros y organización del código (manda sobre lo demás) | `docs/constitution.md` |
| Reglas de negocio por pantalla (fuente de verdad) | `docs/reglas-de-negocio.md` |
| Especificación de la cotización | `docs/cotizacion.md` |
| Specs por feature (SDD) y su flujo | `specs/`, `specs/README.md` |
| Modelo de datos y permisos por rol | `docs/modelo-de-datos.md` (**por escribir**) |
| Prototipo y cómo trabajar con él | `prototipo.html`, `docs/prototipo.md` |

Toda regla nueva o cambiada se anota en `docs/reglas-de-negocio.md`, con su marca **[C]**, **[P]**, **[?]** o **[Falta]**, no aquí. Si el código y las reglas no coinciden, preguntar antes de decidir.

**Se trabaja con SDD:** no se programa sin spec, plan y tareas aprobados (`/sdd-specify`, `/sdd-plan`, `/sdd-tasks`, `/sdd-implement`).

## Alcance de la fase 1
Para cualquier género: eventos (con aviso de choques), cotización y anticipos, contratos en PDF y pago a músicos.
Fuera: repertorio y setlists, partituras, catálogo de grupos, abonos del cliente.

## Stack
Todo en TypeScript.

| Capa | Tecnología | Estado |
|---|---|---|
| Gestor de paquetes | pnpm 10 (monorepo), Node 22 o superior | instalado |
| Web y API | Next.js 16 (App Router y *route handlers*), React 19 | instalado |
| Estilos | Tailwind CSS 4 | instalado |
| Validación y tipos | Zod 4 | instalado |
| Base de datos y acceso | PostgreSQL con Drizzle | pendiente |
| Sesiones y archivos | Supabase (Google, o correo con contraseña) | pendiente |
| PDF | `@react-pdf/renderer` | pendiente |
| Pruebas | Vitest | instalado en `packages/shared` |
| Móvil | React Native con Expo | pendiente, después de la web |

## Estructura
Por módulo; detalle y glosario en `docs/constitution.md`, sección 5.
```
apps/web/
  app/(auth)/     login, register, invite/[token]
  app/(app)/      dashboard, calendar, events, musicians, profile, bands, my-events
  app/api/        route handlers; datos bajo /api/bands/[bandId]/
  features/       auth, bands, events, attendance, musicians, billing, fund, documents, notifications
                  (cada uno: components/, server/, api.ts)
  components/     ui/{forms, actions, display, overlays, navigation} (sobre shadcn/ui) y layout
  server/         auth, db (schema, migrations, seed), http
apps/mobile/      pendiente (solo README)
packages/shared/  tipos y validaciones con Zod (@ensamble/shared)
supabase/         configuración local (por generar)
docs/             constitution, reglas y especificaciones
diseno/           imágenes y flujo de diseño
```

La API vive dentro de Next.js; no hay servidor aparte.

- **`app/`:** solo rutas, delgadas. `app/api/` recibe, valida con `@ensamble/shared` y llama al módulo.
- **`features/<módulo>/server/`:** reglas de negocio y consultas. No se importa desde componentes de cliente.
- **`server/`:** sesión, permisos y conexión; solo `server/db` toca la base.
- **Pantallas:** consumen la API mediante el `api.ts` de su módulo. La app móvil usará la misma API.

Antes de escribir código en `apps/web`, leer `apps/web/AGENTS.md`: esta versión de Next.js tiene cambios importantes.

## Comandos
Desde la raíz: `pnpm install`, `pnpm dev` (puerto 3000), `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build`.

## Convenciones de código
- Código en inglés (`depositStatus`, `not_required`), con el glosario de `docs/constitution.md`; interfaz y documentos en español.
- Los tipos se derivan de los esquemas de Zod (`z.infer`); no se duplican.
- Los errores de la API responden `{ error: "mensaje" }` con su código HTTP.
- "Por finalizar" no se guarda: es un evento confirmado cuya fecha ya pasó.
- Componentes de React: cumplir la lista de `.claude/commands/best-practices-react.md` (sin prop drilling, sin `useEffect` para derivar datos, sin estado redundante, sin componentes que mezclen todo, red solo vía `api.ts` con errores manejados y sin `any` ni `as` forzados).

## Reglas que el código siempre debe cumplir
- El permiso se comprueba en el servidor y por agrupación.
- Al músico nunca se le envía el precio al cliente, el desglose, la caja ni el pago de otros.
- El cliente ve un precio final; el mensaje de WhatsApp no lleva precio ni pagos.
- El dinero se guarda en centavos, como enteros.
- Inicio y fin de un evento son fecha y hora completas con zona horaria (puede cruzar la medianoche).
- La app no mueve dinero ni maneja IVA o facturas.
- No se borra información de una agrupación: se desactiva.
- Debe funcionar sin conexión (se completa en la última etapa, pero hay que preverlo al diseñar datos).

## Cuándo está terminado un cambio
Pasan `pnpm typecheck`, `pnpm lint` y `pnpm build`, y las pruebas cuando existan. Los cálculos de dinero, estados, choques y permisos llevan prueba.

## Límites
- Los secretos van en `.env.local`, nunca en el repositorio (`apps/web/.env.example` lista las variables).
- **No hacer commit ni push sin consentimiento previo**; tampoco desplegar ni migrar producción.
- **Prohibido borrar registros de base de datos** o tocar información sensible (claves, `.env*`, datos reales). Detalle en `memory.md`, sección 1.

## Git y hospedaje
Repositorio con remoto `origin`, por ahora solo la rama `main`. Previsto: ramas `develop` (pruebas) y `main` (producción), cada una con su proyecto de Supabase; Vercel y Supabase en planes gratuitos (Vercel Hobby es solo para uso no comercial).

## Diseño
- **No usar UX Pilot** (decisión del 2026-12-10), aunque exista la skill `ui-design`. El diseño se trabaja en el prototipo.
- Minimalista: acento morado #5b3fd6, fondo claro, tipografía Inter, iconos discretos, sin textos de ayuda largos. Menú lateral en computadora e inferior en celular.
- Un significado por color: verde = confirmado, ámbar = falta algo, rojo = choque o error, gris = neutro.
- Las tarjetas de una misma fila miden lo mismo en computadora (se estiran; no dejar huecos).
- Los títulos que separan grupos de tarjetas (p. ej. "Ajustes de Grupo versátil") son discretos, chicos, en gris y con línea: usar `GroupHeading` (`components/ui/display`), sin títulos grandes ni iconos.
- Los avisos van en la campana, nunca apilados en la pantalla. Las decisiones se toman en ventanas; las tarjetas no llevan botones.

## Siguiente paso
1. Resolver: qué funciona sin conexión; desde qué hora cuenta un choque (llegada o inicio, con extras o traslado); recuperación de contraseña, invitación con contraseña y quién hereda una agrupación.
2. Escribir `docs/modelo-de-datos.md`, con la tabla de permisos.
3. Primer flujo completo: entrar, crear agrupación y dar de alta músicos.
4. Eventos y agenda; después, el orden de la sección 6 de las reglas.

Faltan por diseñar: contrato, cambio de fecha, recordatorios de cobro, mis pagos, caja y aprobación de reemplazos.
