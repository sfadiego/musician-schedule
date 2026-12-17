# 001 — Inicio de sesión y registro · Plan

**Estado:** aprobado el 2026-12-15 (spec aprobada el mismo día)

## Enfoque
Pantallas con datos simulados. Las pantallas piden datos a `features/*/api.ts`, que después llamará a `/api`.

## Archivos
| Parte | Archivos |
|---|---|
| Validaciones | `packages/shared/src/{auth,bands,states}.ts` |
| Datos simulados | `features/{auth,bands,musicians}/{mock,api}.ts` |
| Componentes | `features/auth/components/{google-button,role-chooser}.tsx`, `features/bands/components/{band-search,state-select}.tsx`, `features/musicians/components/instrument-picker.tsx` |
| shadcn | `components/ui/forms/{combobox,field}.tsx` |
| Pantallas | `app/(auth)/{layout,login/page,register/page}.tsx`, `features/auth/components/{login-form,register-form}.tsx` |
| Invitación y músico sin agrupación | `app/(auth)/invite/[token]/page.tsx`, `app/(app)/my-events/page.tsx`, `features/bands/components/no-band-notice.tsx` |
| Sesión simulada | `server/auth/session.ts` |

## Decisiones
- Botón de Google simulado.
- Selector simulado de rol en el inicio de sesión; sustituye a la cookie escrita solo por el registro. Se quita al conectar cuentas reales.
- El inicio de sesión es solo con correo (sin teléfono).
- Instrumentos: selector múltiple; en `profileSchema`, `instrument: string` pasa a `instruments: string[]` (el primero es el principal), con mínimo 1 para músico y opcional para administrador.
- Rol simulado en una cookie que escribe el formulario y lee `server/auth/session.ts` (cambio en `server/` autorizado).
- Errores junto a cada campo, validados con Zod; un mismo esquema servirá a la API.
- Componentes de servidor por defecto; `"use client"` solo en formularios.

## Riesgos
- shadcn puede pedir sobrescribir `button` o `input`: responder que no. Si pide una dependencia nueva, consultar.
- La búsqueda de agrupación no devuelve más que nombre y estado, tampoco en el mock.

## Revisión contra la constitution
- [x] Organización por módulo · [x] Sin datos reales · [x] Sin dependencias nuevas previstas

## Lo que necesitará del backend
Registro e inicio de sesión (Google y correo); buscar agrupaciones; saber si un nombre existe en un estado; crear agrupación y solicitud para unirse; catálogo de instrumentos con alta.
