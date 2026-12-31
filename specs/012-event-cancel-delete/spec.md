# 012 — Cancelar y borrar evento · Spec

**Estado:** terminado el 2026-12-31 · **Fecha:** 2026-12-30 · **Alcance:** frontend

Qué y por qué. Sin tecnología.

## Objetivo
Que el administrador pueda quitar de sus planes un evento que no se hará (cancelar) o uno capturado por error (borrar), desde el detalle. Hoy un evento publicado no se puede quitar de ninguna forma. Un cambio de horario, lugar o ropa no es motivo para cancelar: se hace con "Editar" (spec 011) y el evento conserva su estado. Todo sigue con datos simulados.

## Historias
- Como administrador, quiero cancelar un evento y registrar qué pasó con el anticipo, para que quede en el historial.
- Como administrador, quiero borrar un evento capturado por error, para que no ensucie la agenda.

## Criterios de aceptación

**Cuándo se ofrece**
- [x] CA-1 El detalle ofrece "Cancelar evento" en un evento publicado que no esté realizado ni cancelado (cotizado, apartado, confirmado o por finalizar). Un borrador no se cancela.
- [x] CA-2 El detalle ofrece "Borrar evento" solo si el evento no está realizado y no tiene dinero registrado (ni anticipo pagado, ni liquidación, ni pagos a músicos), sea borrador, publicado o cancelado.
- [x] CA-3 Un evento realizado no ofrece ninguna de las dos.

**Cancelar**
- [x] CA-4 "Cancelar evento" pide confirmación en una ventana que dice qué evento es, admite una observación opcional y permite volver sin cambios.
- [x] CA-5 Si el anticipo está pagado, la ventana pide elegir "No devolver" (queda para la agrupación) o "Devolver", con el monto ya lleno con el total del anticipo.
- [x] CA-6 El monto a devolver debe ser mayor a 0 y no mayor al anticipo; si no, se dice junto al campo y no se cancela.
- [x] CA-7 Al cancelar, el evento queda "cancelado": en la Agenda va en gris y tachado en su fecha, sale de "Próximos eventos" y ya no cuenta en choques (sus músicos quedan libres a esa hora).
- [x] CA-8 El detalle de un cancelado no se edita y muestra, si los hay, cuánto se devolvió, cuánto quedó para la agrupación y la observación.
- [x] CA-9 Un cancelado con anticipo recibido no se puede borrar, aunque se haya devuelto todo.

- [x] CA-13 En un cancelado cuya fecha no ha pasado, el detalle ofrece "Avisar por WhatsApp" al grupo: un mensaje corto que dice qué evento se canceló, sin cliente ni montos.

**Borrar**
- [x] CA-10 "Borrar evento" pide confirmación en una ventana que dice qué evento es y que no se puede recuperar, y permite volver sin cambios.
- [x] CA-11 Al borrar, se abre la Agenda y el evento ya no aparece en Agenda, Inicio ni en los choques; su dirección muestra "No encontramos ese evento".

- [x] CA-14 "Eliminar" en la ventana de un borrador de la Agenda lo borra de la misma forma; ya no es simulado.

**Calidad**
- [x] CA-12 Funciona en celular y computadora y con teclado.

## Reglas que aplica
`docs/reglas-de-negocio.md`: 1.2, 1.4 ("Cancelación por el cliente" y "cancelar o borrar") y 2.7. Prototipo: detalle del evento, botones "Cancelar evento" y "Borrar evento".

## Fuera de alcance
- Que el administrador cobre o no su cuota y que los músicos no cobren: se verá con la caja y los pagos.
- Avisos reales a los músicos y la vista del músico.
- Cambio de fecha y reactivar un cancelado.
- Recalcular los indicadores de Inicio (por cobrar y caja), que son fijos de prueba.
- Servidor y base de datos: los cambios se pierden al reiniciar.

## Decisiones (2026-12-30)
- Un evento por finalizar se puede cancelar (el que al final no se hizo).
- De una devolución se guardan el monto y una observación opcional.
- Como aún no hay avisos a los músicos, se ofrece avisar al grupo por WhatsApp.

## Dudas abiertas
Ninguna.
