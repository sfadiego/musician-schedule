# 009 — Alta de evento · Spec

**Estado:** terminado el 2026-12-29 (aprobado el 2026-12-28) · **Fecha:** 2026-12-28 · **Alcance:** frontend

## Objetivo
Que el administrador dé de alta un evento de la agrupación abierta: cliente, fecha, lugar, horario, ropa, cobro, desglose interno y músicos. Hoy la pantalla "Nuevo evento" dice "Pendiente". Todo funciona con datos simulados.

## Historias
- Como administrador, quiero guardar un borrador solo con la fecha para anotar un evento que aún no está cerrado.
- Como administrador, quiero ver qué falta para poder publicar.
- Como administrador, quiero que el precio, el anticipo y el desglose se calculen solos y poder ajustarlos.
- Como administrador, quiero asignar a los de planta y cubrir los huecos con suplentes.
- Como administrador, quiero saber si un músico ya está ocupado a esa hora.

## Criterios de aceptación

**Entrada y estructura**
- [x] CA-1 Cuando falta configuración (formato, precio de cobro, sueldo de algún músico o quién es de planta; la cuota por administrar es opcional y empieza en 0), entonces se ve la lista de pasos pendientes con acceso a Perfil, en lugar del formulario.
- [x] CA-2 Cuando entro desde un día del calendario, entonces la fecha ya viene puesta.
- [x] CA-3 Cuando entro a continuar un borrador, entonces el formulario muestra lo que se había guardado.
- CA-4 Retirado el 2026-12-28 a petición de quien desarrolla: no hay menú de secciones, para que el formulario tenga más ancho.
- [x] CA-5 Siempre a la vista (en celular solo el avance y los botones; lo que falta y el conteo de músicos se desplazan): barra de progreso con lo que falta, "Guardar borrador" y "Continuar". Faltan para continuar: cliente, fecha, lugar, horario, horas, precio final, anticipo válido y al menos un músico. El tipo y la ropa no cuentan.

**Cliente**
- [x] CA-6 Cuando escribo un nombre, entonces se sugieren los clientes de la agrupación; si no existe, lo agrego en una ventana con nombre y teléfono, y nace sin confianza.
- [x] CA-7 Puedo marcar o quitar "Cliente de confianza" y "Requiere factura".

**Fecha, lugar y horario**
- [x] CA-8 Se capturan fecha, hora de llegada, hora de inicio y lugar. No se admite una fecha pasada.
- [x] CA-9 El tipo de evento es opcional y se elige en una lista con buscador; "Otro" siempre aparece y lo que no está se puede agregar, y queda en la lista de la agrupación (hasta recargar). Si queda vacío, el evento se llama "Evento".
- [x] CA-10 Con varios formatos, elijo con cuál toca el evento.
- [x] CA-11 El evento puede cruzar la medianoche, también entre la llegada y el inicio (23:00 y 00:00): la fecha es la de llegada. Entre llegada e inicio hay a lo más 6 horas; si no, se marca error.

**Cobro**
- [x] CA-12 Cobrando por hora, el precio final es horas × precio por hora; por evento, el precio configurado con sus horas incluidas. En ambos puedo ajustarlo a mano.
- [x] CA-13 El anticipo es el 20 % del precio contratado y es editable; con cliente de confianza es 0 y opcional. No puede ser mayor al precio, y debe ser mayor a 0 sin confianza.
- [x] CA-14 "Ya pagó el anticipo" solo se habilita con anticipo mayor a 0. Marcado, el anticipo queda pagado (al publicar, el evento será confirmado); sin marcar, pendiente (apartado).

**Desglose (solo interno)**
- [x] CA-15 Se ve el precio final menos sueldos de los músicos marcados, cuota por administrar, logística y otros gastos, y lo que va a la caja. Si queda negativo, se avisa.
- [x] CA-16 El sueldo de cada músico es por hora × horas, o su monto fijo por evento, y queda fijo en el evento.

**Músicos**
- [x] CA-17 Puedo buscar por nombre o instrumento, marcar y desmarcar, y "Asignar músicos de planta" los marca a todos, menos a quien ya esté ocupado o ya no quepa en sus puestos.
- [x] CA-18 Cuando un músico de planta no está marcado, entonces puedo elegir su suplente en una ventana (primero los del mismo instrumento), quitarlo o dar de alta uno nuevo, que queda cubriendo el puesto.
- [x] CA-19 "Agregar músico" pide nombre, teléfono, instrumento y sueldo por hora.
- [x] CA-20 Puedo cambiar el número de puestos solo para este evento; el precio no cambia solo.
- [x] CA-21 Se advierte quién de planta falta y qué puestos quedan vacantes, sin impedir continuar.
- [x] CA-29 Cuando hay menos músicos marcados de los que lleva el formato, o quito puestos de su alineación, entonces se advierte en la sección de músicos (y arriba, el conteo), sin impedir continuar.
- [x] CA-30 Arriba del formulario se ve con qué agrupación se está creando el evento.
- [x] CA-31 Con los puestos de un instrumento llenos no puedo marcar otro (ni por planta, suplente o músico nuevo); si ya sobran, se advierte. Sin puestos definidos no hay límite.
- [x] CA-22 Un músico está ocupado si otro evento suyo, de cualquier agrupación, se encima con este, contando desde la hora de llegada hasta el inicio más las horas contratadas. Se avisa sin impedir marcarlo, y de otra agrupación no se muestran detalles.
- [x] CA-23 En quien no está registrado puedo abrir la invitación por WhatsApp, con el mensaje de la agrupación, sin precios ni pagos.

**Guardar**
- [x] CA-24 "Guardar borrador" solo exige la fecha. El borrador aparece en la Agenda en ese día.
- [x] CA-28 Si salgo con cambios sin guardar (al cerrar, recargar o tocar un enlace de la app), entonces se me pregunta antes de perderlos. El botón Atrás del navegador no avisa.
- [x] CA-25 "Continuar" se habilita cuando no falta nada, crea el borrador y me lo confirma en la Agenda, en ese mes.
- [x] CA-26 Al ser datos simulados, los eventos creados se pierden al reiniciar el servidor; los clientes y músicos nuevos, al recargar.

**Calidad**
- [x] CA-27 Funciona en celular y computadora y con teclado; los errores se anuncian y se ven junto a su campo.

## Reglas que aplica
`docs/reglas-de-negocio.md`: 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 2.6 y 2.11. Prototipo: `#nuevo`.

## Fuera de alcance
- Detalle del evento, publicar, avisar a los músicos y enviar al grupo por WhatsApp.
- Cotización, contrato, horas extra, finalizar y cancelar.
- Eliminar borradores (ya existe en la Agenda).
- Pantalla Músicos, campana de avisos y sin conexión.
- Servidor y base de datos.

## Decisiones (2026-12-28)
- Solo el alta; el detalle va en la spec siguiente.
- Un evento ocupa desde la llegada hasta el fin de las horas contratadas, sin traslado.
- Confirmadas: borrador hasta publicar, planta sin ocupados, anticipo sobre el precio contratado y sueldo fijo en el evento.
- El tipo de evento es opcional; vacío se usa "Evento". Sugiere Boda, XV años, Evento de empresa y Fiesta, y admite texto libre.
- El traslado o comisión por músico no se captura en el alta; el vehículo del grupo va en logística.
- Después de "Continuar" se va a la Agenda, en el mes del evento.

## Dudas abiertas
Ninguna.
