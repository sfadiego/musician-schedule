# Ensamble

App para administrar grupos musicales que tocan en eventos (México). *Nombre provisional.*

**Estado:** inicio de desarrollo. El esqueleto está creado, pero las pantallas y los endpoints todavía no funcionan (solo responde `/api/health`).

## Roles

Cada persona tiene un rol por agrupación:

- **Administrador:** organiza eventos, músicos, cobros y pagos.
- **Músico:** consulta sus eventos y confirma su asistencia.

## Alcance de la fase 1

- Eventos, con aviso de choques de horario
- Cotización y anticipos
- Contratos en PDF
- Pago a músicos

## Stack

| Capa | Tecnología |
|---|---|
| Web y API | Next.js 16 y React 19 |
| Estilos | Tailwind CSS 4 |
| Validación | Zod 4 |
| Lenguaje | TypeScript |

**Previsto:** PostgreSQL con Drizzle, Supabase, Vitest y, después de la web, React Native con Expo.

## Cómo arrancar

Requiere Node 22 o superior y pnpm 10.

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `pnpm typecheck` | Revisa los tipos |
| `pnpm lint` | Revisa el estilo del código |
| `pnpm build` | Compila para producción |

Las variables de entorno están listadas en `apps/web/.env.example`. Se copian a `apps/web/.env.local`.

## Estructura

```
apps/web/          pantallas, API (app/api) y lógica de servidor (server/)
apps/mobile/       app móvil (pendiente)
packages/shared/   tipos y validaciones compartidos
supabase/          configuración local (pendiente)
docs/              reglas de negocio y especificaciones
diseno/            imágenes y flujo de diseño
prototipo.html     prototipo navegable con datos inventados
```

## Documentación

- [Reglas de negocio](docs/reglas-de-negocio.md) (fuente de verdad)
- [Cotización](docs/cotizacion.md)
- [Prototipo](docs/prototipo.md)
- [Convenciones y contexto para desarrollar](CLAUDE.md)
