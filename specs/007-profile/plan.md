# 007 — Perfil · Plan

**Estado:** aprobado el 2026-12-22 · **Spec aprobada:** 2026-12-22

## Enfoque
- `app/(app)/profile/page.tsx` lee la sesión y compone: músico ve solo "Mis datos"; administrador ve todas las secciones.
- Los datos simulados viven en el navegador (`api.ts` + `mock.ts`): se conservan al navegar y se pierden al recargar. Así el logotipo no viaja al servidor.
- Cada sección guarda sola (espera de 600 ms; inmediato al marcar o elegir; al salir guarda lo pendiente), con estado "Guardado", error y "Reintentar".

## Archivos
- `packages/shared/src/settings.ts`: esquemas y cálculos puros.
- `features/auth/`: `components/my-data-section.tsx`, `api.ts` (leer y guardar mis datos).
- `features/bands/`: `api.ts`, `mock.ts` (configuración por agrupación) y una sección por tema: agrupaciones y formatos, cobro, cuota, mensajes, logotipo, cotización.
- `hooks/use-autosave.ts` y `components/ui`: sección con estado de guardado, selector "por hora / por evento" y campo de archivo.
- Se reutiliza: `InstrumentPicker`, `StateSelect`, `BandNameField`, `TextField`, `Checkbox`, `Textarea`, `Dialog`, `ButtonLink` (accesos rápidos, Músicos, Cambiar de agrupación).

## Datos y contratos
- Tipos con Zod: mis datos, identidad, formatos, cobro, cuota, mensajes, cotización y logotipo (PNG o JPG, 2 MB).
- Dinero en centavos enteros; se captura en pesos enteros y la hora extra se redondea al peso.
- Plantillas no vacías; condiciones de 0 a 600 caracteres; desmarcar un formato conserva su alineación.
- Funciones puras: hora extra sugerida y "configuración completa".

## Decisiones
- No se crea un módulo `profile`: mis datos van en `auth` y la configuración en `bands`.
- "Abrir" otra agrupación usa una acción de servidor que cambia la cookie; el formulario se reinicia con la agrupación nueva.
- El nombre y el estado nuevos solo se ven en Perfil (sin cookie); fuera de Perfil no cambian mientras los datos sean simulados.
- El aviso de nombre repetido excluye a la propia agrupación.
- Se instala Vitest (dependencia de desarrollo, autorizado) para probar la hora extra y "configuración completa".

## Riesgos
- El fallo de guardado (CA-7) no se puede provocar desde la pantalla; lo verifico forzándolo temporalmente.
- La spec 006 sigue sin commit y sus cambios se mezclarían con estos; conviene confirmarla antes.

## Revisión contra la constitution
- Módulos, dinero en centavos y seguridad: cumple. Permisos: solo se ocultan secciones según la sesión simulada; la comprobación real llega con el backend.
- Pruebas: la sección 6 las exige para dinero; se cubren con Vitest.
- Revisión con `best-practices-react.md`: el plan evita efectos para derivar datos, prop drilling y componentes que lo mezclen todo; se repite al cerrar.

## Lo que necesitará del backend
- Leer y guardar mis datos y la configuración por agrupación, con permiso de administrador por agrupación; subir el logotipo.
