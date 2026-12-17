# 003 — Componentes reutilizables · Spec

**Estado:** terminada el 2026-12-16 (aprobada ese día, revisada tras QA y buenas prácticas) · **Alcance:** frontend (solo datos simulados nuevos)

## Objetivo
Que cada pieza de la interfaz que se repite, o que tiene identidad propia y un uso real (como un evento en una lista), exista una sola vez. Así las pantallas se leen como una lista de piezas, un cambio se hace en un solo lugar y las pantallas que faltan pueden reutilizarlas. De paso se corrigen las malas prácticas detectadas en el código actual.

## Historias
- Como quien desarrolla, quiero piezas listas para usar y sin malas prácticas, para construir las pantallas que faltan sin copiar y pegar.
- Como administrador o músico, quiero que lo mismo se vea igual en todas las pantallas, y enterarme si algo falla.

## Piezas
| Pieza | Dónde está hoy |
|---|---|
| Un evento dentro de una lista (hoy una fila; pasa a la tarjeta del prototipo) | Inicio |
| Lista de eventos, con su mensaje cuando no hay ninguno | Inicio |
| Sección con título y una acción a la derecha | Inicio |
| Indicadores | Inicio |
| Mensaje centrado con título, texto y acciones | Error, dirección inexistente, músico sin agrupación, "Solicitud enviada" |
| Encabezado de pantalla de entrada | Inicio de sesión, registro, invitación |
| Enlace de texto destacado | Inicio de sesión y registro |
| Formato de fechas y montos | Inicio |

## Criterios de aceptación

### Eventos en Inicio
- [x] CA-1 Cada evento de "Próximos eventos" es una pieza propia: la pantalla solo le pasa los datos.
- [x] CA-1a La tarjeta tiene a la izquierda la fecha en bloque (día de la semana, número y mes; el año solo si no es el actual) y a la derecha tipo, hora de inicio, lugar y etiquetas de estado, cobro y borrador. No lleva botones y toda ella abre el detalle.
- [x] CA-1b Borde y bloque de fecha en ámbar si el anticipo está pendiente y en rojo si hay choque (el rojo gana). El choque lleva además la etiqueta "Choque": no depende solo del color.
- [x] CA-1c Se muestran como máximo tres eventos, ordenados por inicio: desde hoy, con cotizados y borradores, sin cancelados ni realizados.
- [x] CA-1d Fecha y hora se muestran en la zona horaria de la agrupación.
- [x] CA-1e Un tipo o lugar muy largo pasa a otra línea sin desbordar la tarjeta a 390 px.
- [x] CA-1f Se comprueban: cotizado, apartado, confirmado, con anticipo, sin anticipo, anticipo pendiente, borrador, choque, choque con anticipo pendiente y otro año. Los que no estén en los tres ejemplos visibles se prueban con datos temporales. El choque viene marcado; no se calcula.
- [x] CA-2 La lista de eventos, con su mensaje "No hay eventos próximos", es una pieza que recibe los eventos.
- [x] CA-3 La sección con título y acción es una sola pieza, usada por "Próximos eventos".

### Piezas compartidas
- [x] CA-4 El mensaje centrado es una sola pieza en los cuatro lugares de la tabla, con el mismo tamaño de título y espaciado y sus propios textos y acciones. En error y dirección inexistente es el título principal de la pantalla; en los otros dos, un título secundario. "Solicitud enviada" se sigue anunciando al lector de pantalla.
- [x] CA-5 Las tres pantallas de entrada usan el mismo encabezado.
- [x] CA-6 El enlace destacado y el formato de fechas y montos están definidos una sola vez.

### Fallos y calidad
- [x] CA-7 Si falla iniciar sesión, crear la cuenta o enviar una solicitud, se muestra un mensaje en español, se conserva lo escrito y el botón vuelve a estar disponible.
- [x] CA-8 Si falla una búsqueda (agrupaciones, instrumentos o nombre repetido), el campo sigue usable y se puede continuar.
- [x] CA-9 El código nuevo o tocado cumple `.claude/commands/best-practices-react.md`, y se corrige lo detectado en la auditoría: paso de datos por componentes que no los usan, formulario de registro que mezcla todo, lógica de búsqueda repetida y tipos forzados.
- [x] CA-10 Las pantallas se ven y funcionan igual que antes, salvo la tarjeta (CA-1a, CA-1b), el mensaje centrado (CA-4), el encabezado de entrada (CA-5) y los mensajes de fallo (CA-7, CA-8). Siguen cumpliéndose las specs 001 y 002.
- [x] CA-11 No se crea ninguna pieza que no se use.

## Reglas que aplica
`docs/reglas-de-negocio.md` 2.4 (Inicio), 2.1 y 2.2 (entrada) y la sección de diseño general. `docs/constitution.md` 3 (zona horaria) y 5 (organización). Pantalla de referencia: Inicio en `prototipo.html`.

## Fuera de alcance
- Funciones nuevas, datos reales y pantallas en "Pendiente".
- Las piezas base que ya existen (botones, campos, ventanas), el encabezado de página y la campana.
- Calcular choques, estados e indicadores (llegará con los eventos reales).
- Agenda, Mis eventos y "Ver agenda".
- La agrupación en la tarjeta: Inicio es de una sola. Se agrega con Agenda o Mis eventos, donde se mezclan.
- Instalar librerías. **Pendiente explícito:** las pruebas automáticas de formato de fechas y montos que pide la constitution esperan a que se instale Vitest.

## Decisiones tomadas (2026-12-16)
1. La tarjeta de evento sigue el prototipo, con las etiquetas de cobro en gris.
2. El mensaje centrado iguala título y espaciado.
3. Alcance: toda la app.
4. Se incorporan las correcciones de la revisión de QA y de la auditoría de React.

## Dudas abiertas
Ninguna.
