# 001 — Inicio de sesión y registro · Tareas

**Estado:** terminado el 2026-12-15 (las 5 fases)

## Fase 1 — Datos (terminada)
- [x] T001 Esquemas de Zod y estados — `packages/shared` — CA-2, CA-6 a CA-9
- [x] T002 Datos simulados y `api.ts` — `features/{auth,bands,musicians}` — CA-10, CA-11, CA-13
  - Verificado: `typecheck`, `lint`, `build` y 11 casos en una página temporal.

## Fase 1b — Ajuste por la spec del 2026-12-15
- [x] T012 `profileSchema`: `instrument` → `instruments` (arreglo, el primero es el principal) y `api.ts`/mock de instrumentos — CA-8 a CA-10

## Fase 2 — Componentes
- [x] T003 Agregar `combobox` y `field` de shadcn (con `input-group`, que piden) — verificado: `typecheck`, `lint`, `build`
- [x] T004 Botón de Google y elección de rol — CA-1, CA-4
- [x] T005 Selector de estado y búsqueda de agrupación — CA-11, CA-12b (el aviso de nombre repetido, CA-13, va en el registro, T010)
- [x] T006 Selector múltiple de instrumentos con alta y principal — CA-10
  - Fase 2 verificada: `typecheck`, `lint`, `build` y 13 casos en navegador (celular y computadora) con una página temporal ya borrada.

## Fase 3 — Inicio de sesión
- [x] T007 Pantalla y formulario, solo con correo — CA-1, CA-2
- [x] T008 Selector simulado de rol, cookie y destino al entrar, con datos de ejemplo de cada rol — CA-3
  - Fase 3 verificada: `typecheck`, `lint`, `build` y 7 casos en navegador (errores, entrada como músico y como administrador con Google, menús y enlace a registro). El estado "Enviando" ya existe; la demora simulada va en T011.

## Fase 4 — Registro
- [x] T009 Elegir y cambiar rol; Google o contraseña — CA-4 a CA-7
- [x] T010 Campos de músico y de administrador, con el aviso de nombre repetido — CA-8, CA-9, CA-13

## Fase 4b — Invitación y músico sin agrupación
- [x] T013 Página `/invite/[token]` simulada con salidas a registro e inicio de sesión — CA-16, CA-17
- [x] T014 Aviso de músico sin agrupación en `/my-events`, con unirme (solicitud simulada) y crear — CA-12, CA-15
  - Fase 4 verificada: `typecheck`, `lint`, `build` y 25 casos en navegador (registro de ambos roles, Google, datos conservados al cambiar de rol, nombre repetido, solicitud, aviso sin agrupación e invitación).
  - Decisión: la solicitud se muestra al terminar el registro (antes no existe la cuenta); el músico que la envía sigue viendo el aviso hasta que lo agreguen.

## Fase 5 — Repaso
- [x] T011 Demora simulada de 0,5 s con "Enviando…", teclado y lector de pantalla, celular y computadora — CA-14
  - Hecho: demora en `signIn` y `register`; foco en el primer error con el mensaje enlazado (`aria-describedby`, `role="alert"`); `TextField` compartido; objetivos táctiles de 44 px en la estrella y en quitar instrumento; "Agregar" solo sin coincidencias; `name` y `autocomplete` en los campos; el rol se elige con botones `aria-pressed`; `touch-action: manipulation`; revisión con la guía de diseño web del proyecto.
  - Verificada: `typecheck`, `lint`, `build`, 15 casos nuevos y 25 de regresión en navegador.

## Cómo probar a mano
Con `pnpm dev` (puerto 3000):
1. `/login`: toca "Entrar" sin escribir (errores y foco en el correo). Escribe cualquier correo y contraseña, elige "Entrar como (prueba)" Músico o Administrador y entra: cada uno llega a su pantalla con su menú. "Continuar con Google" entra directo.
2. `/register`: elige rol (se puede cambiar sin perder lo escrito). Prueba Google, el teléfono de 10 dígitos, varios instrumentos (la estrella marca el principal), un instrumento nuevo, la búsqueda de agrupación (con y sin estado, y una que no exista).
3. Como administrador escribe "Grupo versátil" con estado Colima: avisa, pero deja continuar.
4. Como músico que pide unirse a una agrupación: "Solicitud enviada", y en "Mis eventos" queda el aviso de espera, con el diálogo para unirse y el enlace a crear agrupación.
5. `/invite/cualquier-texto`: lleva a registro o a inicio de sesión.
6. Hazlo en ancho de celular (400 px) y de computadora, y solo con teclado.

## Pendientes
- **Vitest** (cuando exista): teléfono de 10 dígitos, contraseña de 8 caracteres, instrumentos (mínimo 1 para músico, máximo 10), búsqueda sin acentos, nombre repetido solo en el mismo estado y "Agregar" solo sin coincidencias.
- **Al conectar el backend se quita:** el selector "Entrar como (prueba)", las cookies `ensamble-role` y `ensamble-no-band`, la demora simulada y `requestToJoin` vacío.
- **Fuera de esta spec:** el marco de la app no muestra el nombre de la agrupación; `/bands` (crear agrupación) está pendiente; recuperar contraseña sigue **[?]**.

## Ajuste posterior (2026-12-16)
A petición de quien desarrolla, las pantallas de entrada siguen el prototipo: logo grande con el nombre debajo, contenido centrado en la altura e iconos (`guitar`, `clipboard-list`) y textos del prototipo en la elección de rol. Se conserva el borde con contraste 3:1 (spec 002, CA-1).
