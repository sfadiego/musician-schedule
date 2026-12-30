# 008 — Ventana reutilizable · Spec

**Estado:** terminada el 2026-12-23 · **Fecha:** 2026-12-23 · **Alcance:** frontend

## Objetivo
Que todas las ventanas de la app se armen con una sola pieza a la que se le pasa el contenido, para que se vean y se comporten igual en cualquier pantalla. Hoy hay tres (restablecer mensajes, borrador y unirse a una agrupación), cada una armada a mano, y las reglas 2.11 piden varias más, algunas con formularios que en un celular no caben en la pantalla.

## Historias
- Como persona que usa la app, quiero que todas las ventanas se abran, se cierren y se lean igual, para no aprender cada una.
- Como persona que usa la app en el celular, quiero alcanzar siempre los botones de una ventana, aunque su contenido sea largo.
- Como quien desarrolla, quiero armar una ventana pasando solo su contenido, para no repetir su estructura.

## Criterios de aceptación
- [x] CA-1 Cuando se crea una ventana, basta con indicar título, contenido y, si hacen falta, descripción y botones. No depende de ninguna pantalla ni de datos de la agrupación.
- [x] CA-2 Toda ventana tiene título, botón "Cerrar" y, con botones de acción, estos van al final, en fila y con el principal a la derecha; en celular se reparten el ancho. (Cambiado el 2026-12-30: antes en celular iban apilados.)
- [x] CA-3 Cuando el contenido no cabe (390 × 667 px), la ventana no se sale de la pantalla: se desplaza solo el contenido y el título, "Cerrar" y los botones siguen visibles.
- [x] CA-4 La ventana se cierra con "Cerrar", con Escape y al tocar fuera. Al cerrarse, el foco vuelve a lo que la abrió.
- [x] CA-5 Mientras está abierta, el teclado no sale de ella y la pantalla de atrás no se desplaza.
- [x] CA-6 Mientras se guarda o se elimina algo, la ventana no se puede cerrar y el botón dice qué está haciendo.
- [x] CA-7 Cuando se vuelve a abrir, empieza limpia: sin errores ni pasos anteriores.
- [x] CA-8 Cuando se cambia de pantalla con la ventana abierta, se cierra.
- [x] CA-9 Las confirmaciones (pregunta, explicación, "Cancelar" y la acción) se arman indicando solo textos y qué hacer al confirmar. Si la acción borra algo, su botón se distingue en rojo.
- [x] CA-10 Las tres ventanas actuales usan la pieza nueva y conservan sus textos y su funcionamiento, salvo lo que piden los criterios anteriores.
- [x] CA-11 Áreas táctiles de 44 px, sin desplazamiento horizontal a 390 y 1280 px.

## Reglas que aplica
`docs/reglas-de-negocio.md` 2.11 (ventanas), 2.5 (borradores) y 3 (decisiones en ventanas); constitution 2.8. Ventanas `<dialog>` del prototipo.

## Fuera de alcance
- Construir las ventanas de 2.11 que todavía no existen (agregar músico, suplente, etc.).
- El panel de la campana y el menú lateral: no son ventanas de decisión.
- Ventanas encima de otras ventanas.

## Dudas abiertas
Ninguna. Decidido el 2026-12-23: la ventana va al centro también en celular; se cierra al tocar fuera aunque haya algo escrito; las tres ventanas actuales pasan a la pieza nueva.
