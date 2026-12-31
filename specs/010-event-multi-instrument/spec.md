# 010 — Varios instrumentos por músico en el alta de evento · Spec

**Estado:** aprobado el 2026-12-29 · **Fecha:** 2026-12-29 · **Alcance:** frontend

Qué y por qué. Sin tecnología.

## Objetivo
Que en "Nuevo evento" un músico pueda ocupar un puesto de cualquiera de los instrumentos que toca, no solo del principal, y que solo se vean los músicos que sirven para los puestos del evento. Hoy cada músico tiene un instrumento y se ven todos, aunque el evento no los necesite. Todo sigue con datos simulados.

## Historias
- Como administrador, quiero registrar todos los instrumentos de un músico nuevo para poder asignarlo a distintos puestos.
- Como administrador, quiero ver solo a quienes pueden tocar en este evento para encontrarlos sin recorrer toda la lista.
- Como administrador, quiero cambiar con qué instrumento toca alguien en un evento.

## Criterios de aceptación

**Músico nuevo**
- [ ] CA-1 En "Músico nuevo" elijo uno o varios instrumentos con el mismo selector de Perfil: con búsqueda, permite agregar uno que no existe y el primero es el principal. Sin ninguno no se agrega.
- [ ] CA-2 Cuando abro la ventana desde "Elegir suplente", entonces ya viene el instrumento del puesto que se cubre.

**En qué instrumento toca**
- [ ] CA-3 Cuando marco a un músico, entonces toca su principal si tiene puesto libre; si no, el primero de sus instrumentos con puesto libre.
- [ ] CA-4 Cuando un músico marcado toca varios y hay puesto libre en otro, entonces toco su badge en la ficha para cambiar con cuál toca en este evento. No cambia su principal.
- [ ] CA-5 Al guardar el borrador y continuarlo, cada quien sigue con el instrumento elegido.
- [ ] CA-6 El sueldo no cambia según el instrumento.

**Puestos**
- [ ] CA-7 El cupo, los lugares vacantes y "Sobran" cuentan el instrumento con el que toca cada quien. Un músico queda como "Puesto completo" solo si no hay lugar en ninguno de sus instrumentos.
- [ ] CA-8 "Asignar músicos de planta" los asigna en el orden de la lista, cada uno según CA-3, sin ocupados y sin pasar el cupo.

**Qué músicos se ven**
- [ ] CA-9 Se ocultan los músicos que no son de planta y no tocan ningún instrumento con puestos en este evento. Al agregar un puesto aparecen; al quitarlo se vuelven a ocultar.
- [ ] CA-10 Los marcados siempre se ven, aunque su instrumento ya no tenga puesto.
- [ ] CA-11 El buscador no muestra ocultos. Una línea dice cuántos hay y por qué.
- [ ] CA-12 Sin puestos definidos (formato "Otro") se ven todos.
- [ ] CA-13 (2026-12-30) Los de planta siempre se ven. Sin puesto para sus instrumentos dicen "Sin puesto" y no se asignan con la planta; si marco uno a mano se agrega su puesto, y al desmarcarlo se retira si no es del formato.
- [ ] CA-14 Cuando agrego un músico nuevo que no queda marcado y queda oculto, entonces se avisa que se agregó y por qué no se ve.
- [ ] CA-15 La ficha muestra un badge por instrumento, con el que toca resaltado.
- [ ] CA-19 No hay aviso con nombres: "Puestos de este evento" muestra cuánto va de cada puesto, cuántos faltan o sobran, los quitados del formato y, si no falta nada, "Alineación completa". (Reemplaza CA-21 y CA-29 de la spec 009; maqueta aprobada el 2026-12-29.)

**Suplentes**
- [ ] CA-16 La ventana de suplente muestra a todos los que no son de planta ni están marcados, primero quienes tocan el instrumento del puesto, sea principal o no. El elegido ocupa ese puesto.

**Calidad**
- [ ] CA-17 A 390 y 1280 px no hay desplazamiento horizontal, lo tocable mide al menos 44 px y todo se usa con teclado.
- [ ] CA-18 Los datos de prueba incluyen músicos que tocan varios instrumentos.

**Ajustes de la revisión de diseño (2026-12-29)**
- [ ] CA-20 El conteo del encabezado y el de los puestos son el mismo, sobre los puestos del evento.
- [ ] CA-21 "Puestos de este evento" va arriba de la lista de músicos.
- [ ] CA-22 "Planta" va junto al nombre, no entre los badges de instrumento.

## Reglas que aplica
`docs/reglas-de-negocio.md`: 2.6 (Músicos) y la regla de varios instrumentos de 2.9. Prototipo: alta de evento (no tiene varios instrumentos en esta pantalla).

Cambia lo que dejó la spec 009: CA-17 a CA-19, CA-21 y CA-31.

## Fuera de alcance
- Pantalla Músicos, solicitudes para unirse y detalle del evento.
- Que los instrumentos elegidos en "Mis datos" actualicen la ficha del músico (se resolverá con el servidor).
- Sueldo distinto por instrumento.
- Guardado real y permisos (no hay servidor todavía).

## Dudas abiertas
Ninguna duda puede quedar abierta al aprobar.
Ninguna. Resuelto el 2026-12-29: para CA-14 basta el aviso.

## Cambios posteriores
- (2026-12-31) Junto al aviso de músicos ocultos, "Ver quiénes son" abre una ventana informativa con su nombre e instrumentos.
