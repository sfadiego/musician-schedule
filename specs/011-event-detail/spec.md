# 011 — Detalle del evento · Spec

**Estado:** terminado el 2026-12-30 · **Fecha:** 2026-12-30 · **Alcance:** frontend

Qué y por qué. Sin tecnología.

## Objetivo
Que al continuar desde el alta se vea el evento creado, y que desde ahí el administrador lo revise, lo publique, lo envíe al grupo y lo corrija por sección. Hoy "Continuar" regresa a la Agenda y la pantalla del detalle dice "Pendiente". Todo sigue con datos simulados.

## Historias
- Como administrador, quiero ver el evento que acabo de crear para revisarlo antes de publicarlo.
- Como administrador, quiero publicarlo y mandar el detalle al grupo por WhatsApp.
- Como administrador, quiero corregir los datos, el cobro o los músicos sin capturar todo de nuevo.
- Como administrador, quiero registrar si ya pagaron el anticipo.

## Criterios de aceptación

**Entrada**
- [x] CA-1 Cuando toco "Continuar" en el alta, entonces se abre el detalle de ese evento, no la Agenda. "Guardar borrador" sigue igual.
- [x] CA-2 Desde Agenda e Inicio, tocar un evento abre su detalle; si es de otra agrupación que administro, la abre antes. En un borrador, la ventana de siempre ("Continuar" y "Eliminar") suma "Ver detalle".
- [x] CA-3 Un evento que no existe muestra un aviso con acceso a la Agenda. Un músico no puede abrir el detalle del administrador.

**Ver**
- [x] CA-4 Arriba se ven el tipo, el cliente, la agrupación y el estado (borrador, apartado, confirmado, por finalizar, realizado, cancelado).
- [x] CA-5 Datos: cliente, tipo, fecha, lugar, llegada e inicio, ropa, formato y "Factura: Requiere" si aplica.
- [x] CA-6 Cobro al cliente: contratado con sus horas, total, anticipo (pagado o pendiente) y saldo por cobrar. Un cancelado no muestra saldo ni reparto.
- [x] CA-7 Músicos: nombre, instrumento con el que toca, horas y total a pagar, quién no está registrado, a quién cubre un suplente y el total de sueldos, con las horas del evento. Sin casillas de pago.
- [x] CA-8 Reparto (solo interno): total, sueldos, cuota por administrar, logística, otros gastos y lo que va a la caja; en negativo se avisa.
- [x] CA-9 Si quedan puestos sin cubrir, se advierte cuáles.
- [x] CA-23 Si choca, se dice con qué evento, de qué agrupación, a qué hora y por cuáles músicos.
- [x] CA-24 Un evento por finalizar lo dice arriba.

**Publicar y enviar**
- [x] CA-10 Un borrador dice qué le falta y "Publicar" está deshabilitado hasta que no falte nada. Si la fecha ya pasó, lo dice así.
- [x] CA-11 Al publicar, queda confirmado si el anticipo está pagado y apartado si no, se quita de borrador en Agenda e Inicio y se ofrece enviar el detalle al grupo.
- [x] CA-12 "Enviar por WhatsApp" abre el mensaje de la agrupación con los datos del evento, sin precio ni pagos. Solo en eventos publicados.
- [x] CA-13 Un evento apartado de un cliente de confianza se puede confirmar a mano.

**Anticipo**
- [x] CA-14 En un evento publicado puedo marcar el anticipo pendiente, pagado o no necesario (solo con cliente de confianza), con los efectos de la regla 1.4 sobre el saldo y el estado.

**Editar**
- [x] CA-15 Datos, Cobro al cliente y Músicos tienen su "Editar", en borrador y en publicado, con Guardar y Cancelar. Datos y Cobro abren una ventana sobre el detalle, con sus formularios plegables; Músicos ocupa la pantalla, dice de qué evento es y deja los botones a la vista. Se edita una sección a la vez.
- [x] CA-16 Se valida igual que en el alta, con el error junto a su campo.
- [x] CA-17 Músicos se edita con la misma tarjeta del alta (puestos, buscador, planta, suplentes y agregar).
- [x] CA-18 Un evento publicado solo se guarda si conserva todo lo que se pide para publicar (cliente, lugar, horario, precio, anticipo válido y al menos un músico).
- [x] CA-19 Un evento por finalizar, realizado o cancelado no se edita.
- [x] CA-20 Salir, o cerrar la ventana, con una edición sin guardar pide confirmación.

**Datos de prueba**
- [x] CA-21 Los eventos de ejemplo de Agenda e Inicio tienen detalle completo y cubren los distintos estados, con datos inventados.

**Calidad**
- [x] CA-22 Funciona en celular y computadora y con teclado.

## Reglas que aplica
`docs/reglas-de-negocio.md`: 1.2, 1.3, 1.4, 1.5, 1.6, 2.6 ("Flujo") y 2.7. Prototipo: `#evento-N`.

Cambia lo que dejó la spec 009: CA-25.

## Fuera de alcance
- Cotización, contrato, finalizar, horas extra (y mostrarlas en el cobro) y pagos a músicos.
- Cancelar y borrar el evento desde el detalle.
- La hoja del evento del músico y su asistencia; la campana.
- Enviar avisos reales a los músicos.
- Servidor y base de datos: los cambios se pierden al reiniciar.

## Decisiones (2026-12-30)
- Entran ver, publicar, enviar por WhatsApp y editar por sección.
- Los eventos de ejemplo se completan con datos ficticios.

## Dudas abiertas
Ninguna. Resuelto el 2026-12-30:
- Al guardar un evento publicado se dice "Cambios guardados" y se ofrece reenviar el detalle por WhatsApp; aún no hay avisos a los músicos.
- Logística y otros gastos se editan en "Cobro al cliente", marcados como internos.
- Después del cierre, a petición de quien desarrolla: el anticipo se cambia en una etiqueta con menú; los nombres de dato van en negritas; las tarjetas miden lo mismo por fila; la edición de Datos y Cobro pasa a ventana y Músicos a pantalla completa.
- 2026-12-31, a petición de quien desarrolla: la tarjeta de Músicos muestra los primeros 5 y "Ver más" abre una ventana con la lista completa (solo consulta); se sigue editando desde la tarjeta.
