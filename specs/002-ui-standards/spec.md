# 002 — Estándares de interfaz · Spec

**Estado:** terminada el 2026-12-15 (aprobada el mismo día) · **Fecha:** 2026-12-15 · **Alcance:** frontend (sin datos nuevos)

## Objetivo
Que las pantallas ya construidas (spec 001 y el marco de la app) cumplan los estándares de accesibilidad y diseño del proyecto. Nace de la revisión del 2026-12-15 con la guía de diseño web (`.claude/skills/web-design-guidelines`) y las reglas de diseño de `CLAUDE.md`. No agrega funciones.

## Historias
- Como persona con baja visión, quiero distinguir los campos y botones para llenar un formulario sin adivinar dónde están.
- Como persona que usa el celular, quiero que todo lo que se toca sea de tamaño cómodo.
- Como persona que usa teclado o lector de pantalla, quiero saber en qué pantalla estoy y poder saltar al contenido.
- Como persona sensible al movimiento, quiero que la app no anime si mi sistema lo pide.
- Como usuario, quiero un mensaje claro si algo falla o si la dirección no existe, en vez de una pantalla en blanco.

## Criterios de aceptación
**Contraste y tamaño**
- [x] CA-1 El borde de los campos (texto, selector, casilla, búsqueda e instrumentos) se distingue del fondo y de las tarjetas con un contraste de al menos 3:1 (valor elegido: `#7a889d`).
- [x] CA-2 Todo lo que se toca mide al menos 44 px de alto y de ancho en celular, incluidos el botón de cerrar de las ventanas y las opciones de las listas de búsqueda.

**Reglas de diseño del proyecto**
- [x] CA-3 El aviso del músico sin agrupación es un estado vacío sin caja (no una tarjeta con botones). Conserva sus dos acciones y la ventana para unirse.
- [x] CA-4 Existe una pantalla de error con el mensaje en español y la acción "Intentar de nuevo", y otra para direcciones que no existen con un enlace de regreso. Dentro de la app conservan el menú.

**Accesibilidad**
- [x] CA-5 Con el sistema en "reducir movimiento", ninguna animación ni transición se reproduce (ventanas, listas, menú lateral).
- [x] CA-6 Cada pantalla tiene su propio título de pestaña con el formato "Pantalla · Ensamble" (inicio de sesión, registro, invitación y todas las del menú).
- [x] CA-7 En el marco de la app, el primer elemento al tabular es "Saltar al contenido", visible solo con foco, y lleva al contenido principal.

**Detalles de texto y formularios**
- [x] CA-8 El texto "Agregar …" del selector de instrumentos usa comillas curvas.
- [x] CA-9 Los títulos de las pantallas de entrada no dejan una palabra sola en la última línea.
- [x] CA-10 Los campos de correo y teléfono muestran un ejemplo en gris (por ejemplo, de formato), que desaparece al escribir.

**General**
- [x] CA-11 Nada de lo ya aprobado en la spec 001 deja de funcionar: se repiten sus pruebas en navegador, y pasan `typecheck`, `lint` y `build`.

## Reglas que aplica
`CLAUDE.md` (sección Diseño y "Cuándo está terminado un cambio"), `docs/constitution.md` (principio de celular primero) y la guía de `.claude/skills/web-design-guidelines`. No cambia reglas de negocio.

## Fuera de alcance
- Modo oscuro, rediseño de pantallas y cambios en `prototipo.html`.
- Revisión con lector de pantalla real (queda como prueba manual).
- Pruebas automáticas (esperan a Vitest).
- Pantallas todavía en "Pendiente": solo reciben el título de pestaña (CA-6).

## Decisiones tomadas (2026-12-15)
1. **Aviso del músico sin agrupación (CA-3):** estado vacío sin caja, con el texto centrado y las dos acciones debajo. No se crea ninguna excepción en `CLAUDE.md`.
2. **Color del borde (CA-1):** `#7a889d` (3.3:1 sobre el fondo y 3.6:1 sobre blanco).
3. **Pantalla de error (CA-4):** una en la raíz y otra dentro de la app que conserva el menú, con el mismo componente.
4. **Aviso al salir del registro con datos sin enviar:** queda fuera de esta spec.

## Dudas abiertas
Ninguna.
