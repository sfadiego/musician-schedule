# 002 — Estándares de interfaz · Tareas

**Estado:** aprobado el 2026-12-15 · todas las fases terminadas (2026-12-15) · **Plan aprobado:** 2026-12-15

Cada fase se aprueba antes de pasar a la siguiente. Todas terminan con `typecheck`, `lint` y `build`.

## Fase 1 — Tema y componentes compartidos
- [x] T001 Borde de campos: `--input` a `#7a889d`; botón `outline` y opciones del selector de rol con `border-input` — `app/globals.css`, `components/ui/actions/button.tsx`, `features/auth/components/role-chooser.tsx` — cubre: CA-1 — se verifica: contraste calculado ≥ 3:1 contra el fondo y contra blanco, y revisión visual de login y registro
- [x] T002 Movimiento reducido: bloque `prefers-reduced-motion` que acorta animaciones y transiciones a `0.01ms` — `app/globals.css` — cubre: CA-5 — se verifica: con la emulación activada, la duración calculada de una transición y de la ventana es casi cero, y la ventana abre y cierra bien
- [x] T003 Objetivos táctiles compartidos: cerrar ventana a 44 px y con "Cerrar" (también el pie de la ventana, `sheet` y el menú lateral, que estaban en inglés); opciones de lista con `min-h-11`; anotar los ajustes en `components/ui/README.md` — `components/ui/overlays/dialog.tsx`, `components/ui/forms/combobox.tsx`, `components/ui/README.md` — cubre: CA-2 — se verifica: medición en navegador de ambos elementos

  - Fase 1 verificada: `typecheck`, `lint`, `build` y 10 casos en navegador. Borde de campos 3.3:1 sobre el fondo y 3.6:1 sobre blanco (también en el botón de Google y en las opciones de rol); cerrar ventana y opciones de lista de 44 px; con movimiento reducido la animación pasa de 0.1 s a casi cero y la ventana sigue cerrándose.

## Fase 2 — Pantallas de la spec 001
- [x] T004 Aviso del músico sin agrupación como estado vacío, sin tarjeta, con las dos acciones debajo y la ventana intacta — `features/bands/components/no-band-notice.tsx` — cubre: CA-3 — se verifica: ya no usa `Card`, se ve centrado en celular y computadora, y la ventana para unirse sigue funcionando
- [x] T005 Objetivos táctiles de las pantallas: fila de la casilla "Toco un instrumento" y enlace "Inicia sesión" del registro a 44 px — `features/auth/components/register-form.tsx`, `app/(auth)/register/page.tsx` — cubre: CA-2 — se verifica: medición en navegador
- [x] T006 Texto y formularios: comillas curvas en "Agregar", `text-balance` en los títulos de entrada y ejemplos en los placeholders de correo y teléfono — `features/musicians/components/instrument-picker.tsx`, `app/(auth)/{login,register,invite/[token]}/page.tsx`, `login-form.tsx`, `register-form.tsx` — cubre: CA-8, CA-9, CA-10 — se verifica: texto visible en el navegador

  - Fase 2 verificada: `typecheck`, `lint`, `build`, 13 casos nuevos en navegador y regresión de las specs 001 (40 casos) y 002 fase 1 (10), sin fallos. La casilla "Toco un instrumento" tiene un área de 44 px (con la etiqueta de 44 px de alto).
  - Corrección no prevista: `buttonVariants` no resolvía conflictos de clases al usarse en enlaces, y los enlaces con aspecto de botón (`outline`) perdían el borde ("Crear una agrupación", "Ya tengo cuenta", "Invitar a mi administrador"). Ahora pasa por `cn`, igual que `Button`. Se anota en `components/ui/README.md`.

## Fase 3 — Pantallas de error y de dirección inexistente
- [x] T007 Componentes `ErrorScreen` (mensaje fijo y "Intentar de nuevo") y `NotFoundScreen` (enlace de regreso), ambos con su `<title>` — `components/layout/error-screen.tsx`, `components/layout/not-found-screen.tsx` — cubre: CA-4 — se verifica: `typecheck`, `lint`
- [x] T008 Archivos de ruta en la raíz y en `(app)/` — `app/error.tsx`, `app/not-found.tsx`, `app/(app)/error.tsx`, `app/(app)/not-found.tsx` — cubre: CA-4 — se verifica: con páginas temporales (que se borran) un error y un `notFound()` dentro de la app conservan el menú; en la raíz y en una URL inexistente no lo llevan; "Intentar de nuevo" funciona

  - Fase 3 verificada: `typecheck`, `lint`, `build` y 14 casos en navegador con páginas temporales (ya borradas). El error no muestra el texto interno; "Intentar de nuevo" recupera la pantalla; dentro de la app se conserva el menú y el regreso lleva al inicio de su rol (administrador o músico); las direcciones inexistentes responden 404, sin menú; los títulos de pestaña son correctos; los botones miden 44 px.
  - Nota: `error.tsx` de la raíz también atiende el inicio de sesión y el registro. Un `notFound()` lanzado fuera de la app (por ejemplo en `/login`) muestra la pantalla de la raíz.

## Fase 4 — Títulos y salto al contenido
- [x] T009 Plantilla `%s · Ensamble` y un `metadata.title` por página: login, registro, invitación, inicio, agenda, nuevo evento, evento, finalizar evento, músicos, mis eventos, perfil y agrupaciones — `app/layout.tsx` y las 12 páginas — cubre: CA-6 — se verifica: `document.title` de cada ruta
- [x] T010 "Saltar al contenido" como primer elemento del marco de la app, visible solo con foco, con destino en el `main` — `components/layout/app-shell.tsx` — cubre: CA-7 — se verifica: el primer Tab lo enfoca y Enter mueve el foco al contenido

  - Fase 4 verificada: `typecheck`, `lint`, `build` y 11 casos en navegador. Las 12 pantallas y la dirección inexistente tienen su título; "Saltar al contenido" es el primer elemento enfocable, invisible sin foco, de 44 px al enfocarlo, y Enter mueve el foco al `main` (celular, computadora y músico). Regresión: 63 casos de las specs 001 y 002 sin fallos.
  - Los títulos de las pantallas "Pendiente" son los de su encabezado actual (por ejemplo "Detalle del evento"); cambiarán con sus pantallas.

## Fase 5 — Verificación y cierre
- [x] T011 Auditoría final: script que mide los elementos tocables de inicio de sesión, registro (con etiquetas y lista abierta), "Mis eventos" con la ventana abierta e invitación; contraste de bordes; regresión de la spec 001 — cubre: CA-1, CA-2, CA-11 — se verifica: ningún elemento por debajo de 44 px y se repiten los casos de la spec 001 sin fallos
- [x] T012 Cierre: marcar criterios y estado de la spec, completar "Cómo probar a mano", actualizar `specs/README.md` y `memory.md` — se verifica: documentos coherentes entre sí

  - Auditoría (T011): 16 pantallas y estados medidos (inicio de sesión, invitación, registro en cada paso con listas abiertas, "Mis eventos" con la ventana, marco de la app para administrador y músico): ningún elemento tocable mide menos de 44 px. Se corrigió la lista de agrupaciones de la ventana para unirse, que sobresalía unos 6 px (`min-w-(--anchor-width)`). Contraste del borde: 3.3:1 sobre el fondo y 3.6:1 sobre blanco. Regresión sin fallos: spec 001 (40 casos) y spec 002 (fases 1 a 4).

## Cobertura de criterios
CA-1 T001, T011 · CA-2 T003, T005, T011 · CA-3 T004 · CA-4 T007, T008 · CA-5 T002 · CA-6 T009 · CA-7 T010 · CA-8 a CA-10 T006 · CA-11 T011

## Cómo probar a mano
Con `pnpm dev` y el celular o el modo móvil del navegador (390 px):
1. **Bordes y toques (CA-1, CA-2):** en `/login` y `/register` los campos, la casilla y las opciones se distinguen del fondo y se tocan sin esfuerzo; abre la lista de instrumentos y la ventana de "Unirme a una agrupación" (cierra con la X).
2. **Aviso sin agrupación (CA-3):** entra como músico sin agrupación (registro como músico sin elegir una): `/my-events` muestra el aviso centrado, sin tarjeta, con dos botones.
3. **Errores (CA-4):** una dirección que no existe (por ejemplo `/xyz`) muestra "No encontramos esta página". La de error se ve provocando un fallo en una pantalla (no hay forma desde la interfaz mientras todo sea simulado).
4. **Reducir movimiento (CA-5):** activa "Reducir movimiento" en el sistema y abre una ventana: aparece sin animación.
5. **Títulos y salto (CA-6, CA-7):** la pestaña dice "Pantalla · Ensamble"; en una pantalla de la app, el primer Tab muestra "Saltar al contenido" y Enter lleva al contenido.
6. **Textos (CA-8 a CA-10):** en el registro, escribe un instrumento nuevo ("Agregar “…”"), y mira los ejemplos en gris de correo y teléfono.

## Pendientes
- Aviso al salir del registro con datos sin enviar (fuera de esta spec).
- Revisión con lector de pantalla real.
