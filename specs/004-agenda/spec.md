# 004 — Agenda · Spec

**Estado:** terminada el 2026-12-18 (aprobada el 2026-12-17) · **Fecha:** 2026-12-17 · **Alcance:** frontend (datos simulados)

Pantalla Agenda del administrador: ver todos sus eventos, también los pasados, en calendario o en lista. La sincronización con Google Calendar es una etapa posterior; aquí solo se evita cerrarle el paso.

## Objetivo
Que el administrador vea de un vistazo qué tiene en cada día y mes, encuentre eventos ya realizados o cancelados, y abra o cree un evento desde ahí.

## Historias
- Como administrador, quiero ver mis eventos en un calendario mensual para saber qué días tengo ocupados.
- Como administrador, quiero verlos también en lista para revisarlos con sus datos.
- Como administrador, quiero consultar los eventos pasados (realizados y cancelados) para tener el historial de lo que hice.
- Como administrador, quiero filtrar por agrupación y por estado para encontrar un evento rápido.
- Como administrador, quiero crear un evento desde un día futuro del calendario con esa fecha ya puesta.

## Criterios de aceptación
**Vistas**
- [x] CA-1 Cuando entro a Agenda, entonces veo el **calendario** en computadora y la **lista** en celular, con un botón para alternar (2.5).
- [x] CA-2 Cuando navego entre meses (anterior, siguiente, "Hoy"), entonces el calendario y la lista muestran los eventos de ese mes, sin límite hacia atrás ni adelante, incluidos los realizados y cancelados.
- [x] CA-3 Cuando miro la lista, entonces los eventos van ordenados por fecha, agrupados por mes, con la misma tarjeta que Inicio.
- [x] CA-4 Cuando uso el calendario en celular, entonces los eventos del mes van primero en lista y el calendario va plegado debajo, con un punto por día que tiene eventos; en computadora el calendario va arriba (2.5).
- [x] CA-5 Cuando un día tiene eventos en computadora, entonces se ven en su casilla con hora y tipo; si no caben, dice "+N más".

**Estados y colores**
- [x] CA-6 Cuando un evento cumple varias condiciones, entonces el color sigue esta prioridad: rojo con la etiqueta "Choque"; ámbar si falta el anticipo; verde si está confirmado; gris para el resto (cotizado, apartado, borrador, por finalizar, realizado, cancelado y eventos de otra agrupación). Un evento cancelado va además tachado.
- [x] CA-7 Cuando un evento tiene hora de fin posterior a la medianoche, entonces aparece en su día de inicio con "hasta las HH:MM".

**Filtros e historial**
- [x] CA-8 Cuando entro, entonces se muestran todos los estados. Puedo filtrar por **estado** (incluidos realizado y cancelado) y por **agrupación**; calendario y lista muestran solo lo filtrado, y el filtro se conserva al cambiar de vista o de mes.
- [x] CA-9 Cuando administro dos agrupaciones o más, entonces cada tarjeta indica de cuál es el evento y el filtro por agrupación está disponible. Con una sola, la tarjeta no muestra la agrupación y no hay filtro de agrupación.
- [x] CA-10 Cuando hay datos simulados, entonces incluyen dos agrupaciones y eventos en todos los estados, también de meses pasados.

**Acciones**
- [x] CA-11 Cuando toco un día **vacío** de hoy o posterior, entonces se abre el alta de evento con esa fecha. Un día pasado vacío no abre nada.
- [x] CA-12 Cuando toco un día con eventos, entonces veo la lista de ese día, con un botón "Nuevo evento" con esa fecha si el día es de hoy o posterior.
- [x] CA-13 Cuando toco un evento, entonces abro su detalle; si es de otra agrupación, la agrupación activa cambia a la suya. Si es un borrador, puedo continuarlo o eliminarlo.

**Estados de la pantalla y calidad**
- [x] CA-14 Cuando no hay eventos en el filtro o mes elegido, entonces veo un mensaje claro y puedo crear uno; si la carga falla, el mensaje está en español y puedo reintentar.
- [x] CA-15 Cuando veo un evento, entonces su fecha y hora están en la zona horaria de su agrupación, y la cuadrícula lo coloca en el día según esa zona.
- [x] CA-16 A 390 px no hay desplazamiento horizontal y todo lo tocable mide al menos 44 px; con teclado se puede recorrer la pantalla y abrir un evento (si el calendario no lo permite, la lista lo cubre).
- [x] CA-17 Cuando una persona con rol de músico intenta entrar a Agenda, entonces vuelve a su pantalla de inicio.

## Reglas que aplica
- 2.5 Agenda, 1.2 Estados, 1.4 (cancelado: gris y tachado), 1.5 Choques, 1.1 (zona horaria y agrupaciones), 2.4 (campana y "Nuevo evento"), sección 4 (color y formato de fecha).
- Prototipo: `#agenda`.

## Fuera de alcance
- Sincronización con Google Calendar (spec propia, con backend y permisos de Google). Nota para el plan: cada evento deberá tener identidad estable y fecha de última modificación.
- Bitácora de cambios de cada evento (quién cambió qué y cuándo): va con el detalle del evento y el modelo de datos.
- Alta y detalle del evento (specs propias); Mis eventos del músico.
- Arrastrar eventos para cambiarlos de fecha.
- Vistas de semana y de día.

## Dudas abiertas
Ninguna.
