# 002 — Estándares de interfaz · Plan

**Estado:** aprobado el 2026-12-15 · **Spec aprobada:** 2026-12-15

## Enfoque
Ajustes pequeños y repartidos, sin datos ni pantallas nuevas. Lo global va en `app/globals.css` y en los componentes de `components/ui`; lo demás, en cada pantalla. Cada criterio se comprueba en el navegador con una medición, no a ojo.

## Archivos
| CA | Cambio | Archivos |
|---|---|---|
| 1 | `--input` pasa a `#7a889d`. El botón `outline` y las opciones del selector de rol usan ese mismo borde (hoy `border-border`, 1.1:1) | `app/globals.css`, `components/ui/actions/button.tsx`, `features/auth/components/role-chooser.tsx` |
| 2 | Cerrar ventana a 44 px (`size-11`) y con texto "Cerrar" en vez de "Close". Opciones de lista con `min-h-11`. Fila de la casilla "Toco un instrumento" y enlace "Inicia sesión" con alto de 44 px | `components/ui/overlays/dialog.tsx`, `components/ui/forms/combobox.tsx`, `features/auth/components/register-form.tsx`, `app/(auth)/register/page.tsx` |
| 3 | Estado vacío sin tarjeta: texto centrado y las dos acciones debajo | `features/bands/components/no-band-notice.tsx` |
| 4 | Componentes `ErrorScreen` (con "Intentar de nuevo") y `NotFoundScreen` (con enlace de regreso); cuatro archivos de ruta delgados | `components/layout/error-screen.tsx`, `components/layout/not-found-screen.tsx`, `app/error.tsx`, `app/not-found.tsx`, `app/(app)/error.tsx`, `app/(app)/not-found.tsx` |
| 5 | Bloque global `prefers-reduced-motion` | `app/globals.css` |
| 6 | Título con plantilla `%s · Ensamble` y un `metadata.title` por pantalla (12 páginas) | `app/layout.tsx`, cada `page.tsx` |
| 7 | Enlace "Saltar al contenido" como primer elemento; el `main` recibe `id="contenido"` | `components/layout/app-shell.tsx` |
| 8 | Comillas curvas en "Agregar" | `features/musicians/components/instrument-picker.tsx` |
| 9 | `text-balance` en los títulos de entrada | `app/(auth)/{login,register,invite/[token]}/page.tsx` |
| 10 | Placeholders de ejemplo (`ana@correo.com`, `55 1234 5678`) | `login-form.tsx`, `register-form.tsx` |

## Datos y contratos
Ninguno: no hay datos nuevos, ni validaciones, ni API.

## Decisiones
- **Pantalla de error:** en esta versión de Next, `error.tsx` recibe `retry` (no `reset`), que vuelve a pedir el contenido. Muestra un mensaje fijo en español, sin el texto del error, para no filtrar detalles del servidor.
- **Título en pantallas de error y de dirección inexistente:** como no admiten `metadata`, llevan un `<title>` de React dentro del componente.
- **Dirección inexistente:** se usa `app/not-found.tsx`, que atiende también las rutas sin coincidencia y se muestra sin menú (no sabe quién es la persona). La de `(app)/` atiende `notFound()` dentro de la app y conserva el menú. `global-not-found` es experimental y no se usa. Hay que comprobar el comportamiento real y, si una URL desconocida no cae en `app/not-found.tsx`, volver a consultarlo.
- **Movimiento reducido:** se acorta la duración a casi cero (`0.01ms`) en lugar de quitar la animación, porque las ventanas y listas esperan el fin de la animación para cerrarse.
- **Objetivo táctil:** 44 px de alto y de ancho para botones, íconos y filas. Los enlaces dentro de una frase quedan exentos, salvo los que ya llevan relleno propio.

## Riesgos
- **Bordes más oscuros** cambian la apariencia de todos los campos. `--input` también se usa para el fondo de campos deshabilitados (`disabled:bg-input/50`); hoy no hay ninguno, pero se revisa antes de cerrar.
- **Archivos compartidos de shadcn** (`dialog`, `combobox`, `button`): se anotan los ajustes en `components/ui/README.md`, para no perderlos en una actualización.
- **Un error dentro de `(app)/layout.tsx`** no lo atrapa `(app)/error.tsx`, sino el de la raíz: es el motivo de tener los dos.
- **Pruebas en navegador:** los guiones de la spec 001 están en una carpeta temporal y no en el repositorio. Para repetirlos se reconstruyen o se decide después una herramienta de pruebas (requeriría una dependencia nueva, que hay que autorizar).

## Verificación
- **Contraste (CA-1):** calcular la razón de los bordes con los valores finales del tema.
- **Tamaños (CA-2):** script en navegador que recorre inicio de sesión, registro (con etiquetas y lista abierta), "Mis eventos" con la ventana abierta e invitación, y falla si algún botón, enlace o casilla visible mide menos de 44 px (se excluyen los enlaces dentro de un párrafo).
- **Error y 404 (CA-4):** páginas temporales que lanzan un error y llaman a `notFound()` en la raíz y dentro de la app, y una URL inexistente; se borran al terminar.
- **Movimiento (CA-5):** emular `prefers-reduced-motion: reduce` y leer la duración calculada de una transición y de la ventana.
- **Títulos y salto (CA-6, CA-7):** leer `document.title` en cada ruta y comprobar que el primer Tab enfoca "Saltar al contenido" y que Enter mueve el foco al contenido.
- **Regresión (CA-11):** repetir las pruebas de la spec 001 y correr `typecheck`, `lint` y `build`.

## Revisión contra la constitution
- [x] Organización por módulo (componentes genéricos en `components/`, lo de negocio en `features/`)
- [x] Celular primero · [x] Colores del tema, sin valores sueltos (el borde se define como token)
- [x] Sin datos reales ni secretos · [x] Sin dependencias nuevas

## Lo que necesitará del backend
Nada.
