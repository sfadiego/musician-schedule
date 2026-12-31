# Reglas de negocio por pantalla

Documento de referencia de la fase 1 de **Ensamble** (nombre provisional). Cada pantalla del prototipo (`prototipo.html`) tiene su sección con lo que muestra, lo que permite y las reglas que aplica. Las reglas que valen para varias pantallas están en la sección 1.

**Marcas de estado**

| Marca | Significado |
|---|---|
| **[C]** | Confirmada: decidida con quien desarrolla. Si todavía no está en el prototipo, se anota con **[Falta]** (o la sección entera lo indica, como 2.12). |
| **[P]** | Propuesta: se asumió para avanzar, falta confirmarla. |
| **[?]** | Pregunta abierta. |
| **[Falta]** | Sin pantalla todavía. |

Cuando cambie una regla, se actualiza aquí y se anota la fecha si fue una decisión relevante. `CLAUDE.md` solo guarda el contexto y los enlaces.

---

## 0. Glosario

- **Agrupación:** el grupo musical (p. ej. "Grupo versátil", "Banda La Estrella"). Una cuenta puede administrar varias.
- **Formato:** tipo de agrupación (norteño, banda, versátil, salsa, otro). Define cuántos elementos hay por instrumento. Una agrupación puede tener varios formatos.
- **Alineación:** puestos por instrumento y cantidad (p. ej. 3 trompetas) de un formato.
- **Músico de planta:** músico fijo de la agrupación. **Suplente:** músico que cubre un puesto cuando el de planta no toca. **Reemplazo:** el suplente que propone un músico que no puede asistir.
- **Campana (notificaciones):** botón con número que despliega un panel flotante con los avisos, sin empujar el contenido (ver sección 4).
- **Administrador (admin, encargado):** quien organiza la agrupación. Puede ser también músico.
- **Cuota por administrar:** monto por evento que recibe el admin por organizar (en el código `cuotaAdmin`; antes "extra por administrar"). Es distinto de su sueldo como músico.
- **Anticipo:** pago adelantado del cliente para apartar la fecha. 20 % por defecto, editable.
- **Cliente de confianza:** cliente verificado al que se le aparta sin anticipo.
- **Caja:** fondo común de la agrupación con lo que sobra de cada evento.
- **Logística:** costo de traslado del grupo; va incluido en el precio final.
- **Cotización:** documento de solo lectura para el cliente con el total y las condiciones; se envía antes de apartar la fecha (ver 2.12).
- **Borrador / publicado:** un evento es borrador hasta que el admin lo publica.

---

## 1. Reglas transversales

### 1.1 Roles y agrupaciones
- **[C]** El rol es por grupo: una misma persona puede administrar en uno y tocar en otro, o administrar y tocar en el mismo.
- **[C]** Una persona puede administrar varias agrupaciones. Cada una tiene sus propios formatos, planta, tarifas, mensajes y eventos.
- **[C]** (2026-12-14) Un músico es **una sola persona** (una cuenta), pero su **ficha** (sueldo, traslado, si es de planta) es **de cada agrupación**. Los **clientes** y su "confianza" también son de cada agrupación.
- **[C]** Quien es admin y músico en un grupo y no toca en un evento de su propia agrupación no figura en ese evento (conserva su cuota por administrar).
- **[C]** El admin que toca tiene sueldo por hora y puede sumar la cuota por administrar.
- **[P]** Crear una agrupación siempre crea una nueva y vacía. A una existente se entra por un **enlace de invitación** (ver 2.1b), o por una **solicitud para unirse** que el admin aprueba (ver 2.2 y 2.8); el rol lo asigna la agrupación.
- **[C]** Una agrupación puede tener más de un administrador. Todos pueden todo (precios, caja, pagos, devoluciones y repartos) excepto eliminar o transferir la agrupación, que queda para quien la creó.
- **[C]** Tanto el admin como el músico pueden **salir de una agrupación**. Si quedan pagos pendientes, se conserva el **historial** (2026-12-14). El **único administrador** no puede salir sin más: debe nombrar a otro o desactivar la agrupación. **[?]** Si quien la creó sale habiendo otros administradores, ¿quién hereda el permiso de desactivarla?
- **[C]** "Borrar" una agrupación solo la **desactiva**: no se borra información (2026-12-14).
- **[P]** Identidad: la cuenta es la de **Google** con la que se entra; el teléfono es un dato de contacto y **no se verifica**; cada agrupación tiene un id interno; el nombre es lo que se ve y **no se bloquea** por coincidir con el de otra persona, solo avisa; sí se bloquea si repite una agrupación que uno mismo administra (ver 2.2). La invitación a un músico lleva el nombre del grupo y de quien administra (p. ej. "Los Gallos, de Diego"). Aceptado por el momento.

### 1.2 Estados
- **[C]** Tres estados separados (2026-12-11):
  - Evento: cotizado, apartado, confirmado, por finalizar, realizado, cancelado.
  - Cobro al cliente: anticipo pendiente / pagado / no necesario, y liquidado (ver 1.4).
  - Pago a cada músico: pendiente, pagado.
- **[C]** Apartado → confirmado: el evento pasa a **confirmado** cuando se recibe el anticipo. Si el cliente es de confianza y aparta sin anticipo, el admin lo confirma a mano.
- **[C]** Confirmado → por finalizar → realizado (2026-12-14): al pasar la fecha, un evento confirmado queda **"por finalizar"** y la campana avisa al admin. Al **finalizarlo** (ver 2.7b) pasa a **realizado**. El admin también puede finalizarlo el mismo día del evento, solo desde confirmado; antes de ese día no. Un apartado o cotizado cuya fecha pasa no cambia solo: el admin decide si lo confirma o lo cancela. Un evento por finalizar o realizado bloquea datos, cobro y músicos; el admin solo puede registrar horas extra, pagos a músicos y la liquidación del cliente.
- **[C]** (2026-12-28) El evento es borrador hasta publicarse; los cambios posteriores se avisan a los músicos.
- **[C]** "Guardar borrador" solo exige la **fecha** (2026-12-12). Deja un elemento en el calendario de la Agenda, en esa fecha, con estado "Borrador", desde el que el admin puede **continuar** o **eliminar** el evento.
- **[C]** Asistencia del músico: pendiente, confirmado, no puede (avisa al admin). Si además propuso a alguien, se muestra como **reemplazo pendiente** hasta que el admin lo apruebe.
- **[C]** El músico tiene **24 horas para confirmar** (2026-12-14). **[P]** Se cuentan desde que se le publica el evento (o desde que se reinicia la confirmación). Al vencer **solo se avisa al admin** en la campana: sigue como "por confirmar" y el músico aún puede responder. **[Falta]** en el prototipo.
- **[C]** Si un evento publicado cambia, **la confirmación se reinicia** y los músicos vuelven a responder (2026-12-14). **[P]** Aplica a cambios de fecha, horario o lugar; no a ropa ni a datos de cobro. **[Falta]** en el prototipo.
- **[C]** Borrador = privado, solo lo ve el administrador. Cotizado = ya se envió la cotización al cliente (antes de apartar). Apartado y confirmado se publican a los músicos.

### 1.3 Dinero
- **[C]** Cobro al cliente **por hora** (precio final = horas × precio por hora) o **por evento** (un precio con las horas que incluye, p. ej. $10,000 por 4 h). Se elige en la configuración. En ambos casos el total se puede ajustar a mano.
- **[C]** El evento tiene horas contratadas y horas extra; las extra se agregan después (p. ej. 3 contratadas + 2 en la fiesta).
- **[C]** La hora extra (precio al cliente y pago al músico) es variable: no es obligatoria y toma el valor de la hora normal salvo que se escriba otro. Puede variar, p. ej. según la hora en que cae; el admin decide.
- **[C]** (2026-12-22) Cobrando por evento, la hora normal es el precio del evento entre sus horas incluidas, redondeado al peso. Los montos de la configuración se capturan en pesos enteros.
- **[C]** Se permiten medias horas con precio propio (no tiene que ser la mitad). No tiene precio en la configuración: se captura al agregarla al evento.
- **[C]** Las horas extra las registra el admin en el evento, el día del evento. Cada extra es un renglón: duración (media o una hora), precio al cliente y pago por músico; se sugiere la tarifa normal y todo es editable. Suman al cobro y al pago de cada músico presente; el admin puede quitar a quien no se quedó.
- **[P]** El precio de la hora extra al cliente queda en la cotización y el contrato.
- **[C]** Cada músico, en su ficha, cobra por hora tocada o por un monto fijo por evento. Se paga una vez por evento; la fecha de pago (mismo día, día siguiente, una semana) se fija en cada evento según el cliente. Con monto fijo, las horas extra se le suman aparte con su pago por hora extra. En el prototipo solo está el cálculo por hora.
- **[C]** Sin adelantos ni préstamos a músicos por ahora.
- **[C]** Un músico puede recibir un monto adicional por evento por transporte, gasolina o comisión. **[P]** Es un concepto aparte, con descripción; el músico lo ve en su desglose.
- **[C]** Dos casos de transporte (2026-12-12):
  - **Vehículo del grupo** (lleva a todos o a varios): es un gasto del evento y va en la **logística** del desglose; no tiene ficha propia.
  - **Auto particular** de un músico que mueve a otros: es el **traslado** de ese músico, un monto por evento que se suma a su pago.
- **[C]** El cliente ve un precio final; no se le cobra el transporte como concepto aparte. Internamente se separa el costo de la música de la logística.
- **[P]** Horas por músico ajustables, por si alguien no se queda a las extra (ver horas extra arriba).
- **[C]** (2026-12-28) La tarifa pactada se guarda en cada evento (no cambia si luego cambia la configuración).
- **[C]** El cliente no paga en partes (abonos son fase 2): si dio anticipo, el resto va en un solo pago.
- **[C]** Los pagos se hacen **en efectivo o fuera de la app**, normalmente después del evento; la app no mueve dinero. El admin solo **marca como pagado** (2026-12-14).

**Fórmulas del prototipo**

| Concepto | Cálculo |
|---|---|
| Sueldo del músico | sueldo por hora × horas (+ extras) |
| Pago al músico | sueldo + traslado/comisión |
| Total del evento | precio contratado + extras |
| Saldo por cobrar | total − anticipo **pagado** − liquidado |
| A la caja | total − sueldos − cuota por administrar − logística (incluye los traslados) − otros gastos |

### 1.4 Anticipos y cancelación
- **[C]** Una fecha se aparta sin anticipo solo si el cliente es de confianza.
- **[C]** Si el cliente es de confianza el anticipo queda en 0 y es opcional; si no, se calcula el 20 % y se llena en el campo.
- **[C]** (2026-12-28) El 20 % se calcula sobre el precio contratado (sin horas extra, que se cobran el día del evento).
- **[C]** El anticipo de un evento tiene tres estados, que el admin cambia desde el detalle del evento (sección Cobro al cliente): **pendiente** (se pactó un monto y aún no paga), **pagado** y **no necesario**.
  - *Pagado:* el monto se descuenta del saldo por cobrar y, si el evento estaba apartado, pasa a **confirmado**. Si no había monto pactado, se sugiere el 20 %.
  - *Pendiente:* no se descuenta del saldo. Si el cliente no es de confianza y el evento no está confirmado, la campana del administrador muestra un aviso con enlace al evento.
  - *No necesario:* solo para clientes de confianza; deja el anticipo en 0.
  - Al editar el cobro: monto 0 pasa a "no necesario"; un monto mayor a 0 desde "no necesario" pasa a "pendiente".
- **[C]** Un cliente de confianza puede apartar sin anticipo y **sin fecha límite**; el admin le da seguimiento.
- **[C]** Cancelación por el cliente. El admin elige una de dos opciones (2026-12-11):
  1. **No devolver:** el anticipo queda para la agrupación (entra a la caja).
  2. **Devolver:** devolución total o parcial del anticipo.
  En ambos casos el evento pasa a "cancelado", los músicos reciben aviso y no cobran. El admin tampoco cobra su cuota por administrar, que solo se paga en eventos realizados. Se puede anotar una observación (p. ej. sobre los músicos).
- **[C]** (2026-12-14) El admin puede **cancelar** o **borrar** un evento desde su detalle, siempre con una ventana de confirmación.
  - **[C]** (2026-12-30) *Cancelar:* eventos publicados que no estén realizados, incluido uno por finalizar. Queda en el historial como "cancelado" (gris, tachado en el calendario), ya no cuenta en próximos, por cobrar, avisos ni choques, y el músico lo ve sin botones de respuesta ni pago. Con anticipo recibido se elige no devolver o devolver (total o parcial); se guarda el monto devuelto y una observación opcional, y el detalle muestra cuánto se devolvió y cuánto quedó para la agrupación.
  - **[C]** (2026-12-30) *Borrar:* solo eventos **sin dinero registrado** (ni anticipo pagado, ni liquidación, ni pagos a músicos) y no realizados. Desaparece y no se recupera. Con dinero registrado solo se puede cancelar.
- **[C]** (2026-12-30) Si el anticipo de un cliente sin confianza vuelve a "pendiente", el evento confirmado regresa a **apartado**.
- **[C]** Cambio de fecha: el anticipo pasa a la nueva fecha. Si la agrupación está ocupada se busca otra fecha u horario; si no se puede, se cancela y se analiza devolución total o parcial.

### 1.5 Choques de horario
- **[C]** Se avisa cuando dos eventos en los que toca la misma persona se enciman, también entre agrupaciones distintas: en la campana (administrador: Inicio y Agenda; músico: Mis eventos), con borde rojo en las tarjetas y en la hoja o ventana del evento antes de confirmar.
- **[C]** La app avisa pero no impide: al confirmar uno de dos eventos encimados, el otro queda como "no puedo" y se avisa a su administrador.
- **[C]** (2026-12-28) Un evento ocupa desde la **hora de llegada** hasta el inicio más las horas contratadas, sin contar traslado.
- **[P]** Otro grupo solo ve "ocupado en ese horario", sin detalles.

### 1.6 WhatsApp
- **[C]** El mensaje nunca lleva precio al cliente ni pagos.
- **[C]** Dos mensajes por agrupación, editables en Perfil: el del grupo/detalle del evento y la invitación a un músico. Variables: `{tipo}`, `{fecha}`, `{lugar}`, `{llegada}`, `{inicio}`, `{horas}`, `{ropa}`, `{musicos}`, `{nombre}`.
- **[C]** El envío al grupo se hace al publicar, desde el detalle guardado. En el alta solo hay invitación individual por músico.
- **[C]** En la app el mensaje llevará un link al detalle.
- Los enlaces `wa.me` del prototipo no llevan número.

### 1.7 Otros
- **[C]** Funciona sin conexión y sincroniza las acciones al volver internet. **[P]** Se completa en la última etapa de construcción.
- **[C]** Reclamo de pago: se registra y se habla por teléfono o chat externo.
- **[C]** Si un músico confirmado ya no puede: lugar vacante y aviso al admin.
- **[C]** Un músico sin registro se etiqueta y se asigna a la cuenta del admin; cuando entre con su enlace de invitación, su cuenta se vincula a esa ficha y conserva eventos y pagos.
- **[C]** Un puesto vacante o un músico de planta sin marcar no impide publicar, pero muestra advertencia.

---

## 2. Pantallas

### 2.1 Inicio de sesión (`#login`)
- **[C]** (2026-12-16) Si falla entrar, crear la cuenta o enviar una solicitud, se avisa en la misma pantalla, se conserva lo escrito y se puede reintentar. Si falla una búsqueda, se puede continuar.
- **[C]** Inicio de sesión y registro muestran el nombre de la app junto al logotipo; las opciones de rol llevan una flecha gris.
- **[C]** Se entra con la **cuenta de Google** (2026-12-14), porque no tiene costo y no envía mensajes. Sustituye a teléfono y código. En el prototipo el botón **Continuar con Google** es simulado.
- **[P]** Más adelante se puede agregar el código por correo, cuando haya un dominio propio. WhatsApp y SMS quedan descartados por cobrar por mensaje.
- **[C]** (2026-12-14) También se puede entrar con **correo y contraseña**, debajo del botón de Google. El teléfono no sirve para entrar. El prototipo todavía acepta teléfono; la app web ya no (spec 001).
- **[C]** (2026-12-15) Mientras no haya backend, el inicio de sesión de la app web trae un **selector simulado de rol** (administrador o músico) para ver cada vista con datos de ejemplo. Se quita al conectar las cuentas reales.
- **[?]** Cómo recuperar la contraseña: enviar el correo necesita un dominio propio. **[?]** Si la invitación también permite contraseña (hoy solo Google).
- Enlace a registro.

### 2.1b Enlace de invitación
- **[C]** (2026-12-14) Un músico que el admin ya agregó se vincula con un **enlace de invitación**: el admin lo manda desde su propio WhatsApp, el músico lo abre, entra con Google y su cuenta queda ligada a su ficha. (2026-12-15) El enlace también lo puede mandar **otro músico o el administrador por WhatsApp**: al abrirlo, la persona llega al **registro** (o al **inicio de sesión** si ya tiene cuenta). En el inicio de sesión no hay enlace a la invitación: solo se entra por el enlace recibido. En el prototipo hay una pantalla de ejemplo (`#invitacion`, enlazada desde el inicio de sesión). **[Falta]** Generar el enlace e incluirlo en el mensaje de WhatsApp.
- **[P]** El enlace es de un solo uso y vence a los 7 días; el admin puede generar otro. No comprueba el número de teléfono.
- **[P]** Lo mismo sirve para invitar a otro administrador.

### 2.2 Registro (`#registro`)
- **[C]** Primero se elige el rol (músico o administrador) y aparece el formulario completo. Se puede usar **Continuar con Google** (llena el nombre y ya no pide contraseña) o crear la cuenta con **correo y contraseña** de al menos 8 caracteres (en el prototipo el correo aún es opcional; la app web ya lo exige). En ambos casos se capturan los datos de siempre (teléfono, instrumentos, estado y agrupación).
- **[C]** (2026-12-15) El **teléfono es obligatorio** (10 dígitos) en el registro de ambos roles; es solo dato de contacto y no sirve para entrar.
- **[C]** Músico, en este orden: nombre, teléfono, **instrumentos** (al menos uno), **estado** (opcional) y **agrupación** (opcional, con búsqueda).
- **[C]** Búsqueda de agrupación (2026-12-12): se escribe el nombre y la lista muestra nombre y estado; el estado elegido filtra los resultados. Al elegir una se crea una **solicitud para unirse** que el administrador aprueba o rechaza (ver 2.8). La búsqueda nunca muestra músicos, eventos ni pagos de la agrupación.
- **[C]** Si la agrupación no existe: aviso compacto "No la encontramos. Puedes seguir sin agrupación" con dos salidas: **seguir sin agrupación** (el registro continúa; cuando un admin lo agregue, le manda su enlace de invitación) e **invitar a mi administrador** (mensaje de WhatsApp sin número con la invitación a la app). **[C]** (2026-12-15) Un músico **sí puede crear una agrupación** (antes se le pedía cambiar de rol), porque los roles son por agrupación. **[P]** Al crearla queda como administrador de esa agrupación y sigue siendo músico en las demás.
- **[C]** (2026-12-15) Un músico **sin agrupación** ve en sus eventos un aviso: "Espera a que un administrador te agregue", con dos salidas: **unirme a una agrupación** (búsqueda y solicitud) o **crear una agrupación**.
- **[C]** Si el administrador ya agregó al músico, no necesita buscar ni solicitar: entra con su enlace de invitación (ver 2.1b). El teléfono por sí solo no vincula cuentas.
- **[C]** Administrador: nombre, teléfono, nombre de su agrupación y **estado** (de la república) donde trabaja, que es **opcional**. Marca "Toco un instrumento" para mostrar el selector; los instrumentos son opcionales.
- **[C]** Los instrumentos se eligen de un catálogo con búsqueda (muestra coincidencias al escribir); si no existe, se agrega. El mismo catálogo se usa al agregar un músico.
- **[C]** (2026-12-15) Una persona puede tocar **varios instrumentos**: se marcan en un selector múltiple y el **primero es el principal**. **[C]** (2026-12-22) En Perfil también se eligen varios. **[C]** (2026-12-29) En el alta de evento, incluido "Músico nuevo" y los suplentes, también se usan varios: al marcarlo toca su principal si hay puesto libre y si no otro suyo con lugar (se puede cambiar en ese evento); en cada puesto ocupa un solo instrumento. El sueldo sigue siendo uno por agrupación. **[P]** En la pantalla Músicos y en las solicitudes todavía se usa uno solo.
- Se puede cambiar el rol antes de enviar.
- **[C]** El nombre de la agrupación **no se bloquea** por coincidir con el de otra persona (2026-12-12): puede haber grupos con el mismo nombre. Si se eligió estado y ya existe una agrupación con ese nombre **en el mismo estado**, solo se muestra un aviso (ámbar) y se puede continuar; sin estado no hay aviso. Misma regla al cambiar el nombre o el estado en Perfil y al crear otra agrupación. El prototipo ya lo hace (datos de ejemplo: "Grupo versátil" en Colima).
- **[C]** (2026-12-23) **Excepción:** al crear o renombrar **no se puede repetir el nombre de una agrupación que la persona ya administra**, sea cual sea el estado. Al comparar nombres no cuentan mayúsculas, acentos ni espacios de más.

### 2.3 Cambiar de agrupación (`#grupos`)
- **[C]** Página propia, se abre desde el nombre del grupo arriba.
- Lista las agrupaciones de la persona con su rol (administrador o músico), su formato y el próximo evento.
- Al abrir una que se administra, se cambian la configuración, la planta y los eventos a los de esa agrupación.
- **[C]** Al crear una agrupación se elige también el formato.

### 2.4 Inicio (`#inicio`, solo administrador)
- Muestra cuatro indicadores: eventos próximos, total por cobrar (descuenta solo anticipos pagados), dinero en caja y eventos con anticipo pendiente (en ámbar). Debajo, los próximos eventos a todo el ancho: los tres primeros y, si hay más, "Cargar más" (ver abajo).
- **[C]** (2026-12-16) La **campana** va en el menú lateral, junto al logo y sobre el nombre de la agrupación (en celular, arriba a la derecha), en todas las pantallas y para ambos roles. El botón **Nuevo evento** va en el encabezado de la sección **Próximos eventos**. El menú lateral no tiene "Nuevo"; el inferior del celular sí. No hay avisos sueltos en la pantalla. Las tarjetas de evento en choque llevan, además del borde rojo, la etiqueta **"Choque"**. **[Falta]** en el prototipo.
- **[C]** Avisos de la campana (2026-12-13): choques de horario; solicitudes para unirse (con enlace a Músicos); cliente que **no es de confianza** con el anticipo **pendiente** mientras el evento no esté confirmado (con enlace al evento); puestos faltantes por evento; músicos que no pueden y dejan vacante. Un cliente de confianza sin anticipo no genera aviso. El número cuenta todos los avisos y es rojo si hay algún choque; sin avisos dice "Nada pendiente".
- **[Falta]** El monto de caja es un dato de ejemplo (atenuado); depende de la pantalla de caja.
- **[C]** (2026-12-21) **Cargar más:** "Próximos eventos" muestra los tres primeros y, si hay más, un botón "Cargar más (N restantes)" que agrega tres en tres hasta agotarlos (sin scroll infinito: la persona decide cuándo cargar). El indicador "eventos próximos" cuenta todos los próximos, también los que aún no se cargaron. Spec 006.

### 2.5 Agenda (`#agenda`, administrador)
- **[C]** Vista de calendario mensual y vista de lista; se alternan con un botón.
- **[C]** Junta los eventos de todas las agrupaciones que administra, indicando de cuál es cada uno, con filtro por grupo. Abrir un evento cambia a su agrupación.
- **[C]** (2026-12-16) La **campana** es la del menú (ver 2.4); "Nuevo evento" va en el encabezado de la pantalla. Las tarjetas en choque llevan borde rojo.
- **[C]** Al tocar un día futuro del calendario se abre el alta con esa fecha; el botón "Nuevo evento" está arriba.
- **[C]** (2026-12-21) **Cargar más en la lista del mes:** la lista "Eventos del mes" muestra los primeros 10 y, si hay más, "Cargar más (N restantes)" agrega 10 en 10. El calendario siempre muestra todos los eventos del mes. Cambiar de mes, de estado, de agrupación o de vista vuelve al primer bloque; abrir o cerrar un día no. La lista de un día no se recorta. Al volver con "Atrás" la lista vuelve al primer bloque (lo cargado no se recuerda). Spec 006.
- Código de color: ver sección 4.
- **[C]** La vista inicial es la **lista** en celular y el **calendario** en computadora. En la vista de calendario en celular, primero van los eventos del mes y el calendario va plegado; en computadora el calendario va arriba.
- Cada tarjeta muestra fecha, tipo, hora, lugar, agrupación y estados (confirmado/apartado, con/sin anticipo, borrador).
- **[C]** Los borradores aparecen en el calendario y en la lista, en su fecha, con estado "Borrador"; al abrirlos se puede continuar o eliminar el evento.
- **[C]** (2026-12-18, spec 004) **Historial:** la Agenda no tiene un modo "pasados"; se navega por meses sin límite y los eventos realizados y cancelados aparecen en su fecha. Un solo filtro por **estado** (borrador, cotizado, apartado, confirmado, por finalizar, realizado, cancelado) y, solo con dos agrupaciones o más, otro por **agrupación**. Los filtros y el mes se conservan al cambiar de vista.
- **[C]** (2026-12-18) **Color** de un evento, por prioridad: rojo si choca (con la etiqueta "Choque"), ámbar si falta el anticipo, verde si está confirmado y gris el resto. El cancelado va siempre gris y tachado. **[P]** Un evento de otra agrupación va gris salvo que choque.
- **[C]** (2026-12-18) Un evento que termina otro día aparece en su día de inicio con "hasta HH:MM". Cada evento se coloca en el día y la hora de la zona de su agrupación.
- **[C]** (2026-12-18) Al tocar un día vacío de hoy o posterior se abre el alta con esa fecha; al tocar un día con eventos se ve la lista de ese día, con "Nuevo evento" si es de hoy o posterior. En celular, el calendario va plegado debajo de la lista del mes y cada día con eventos lleva un punto.
- **[C]** (2026-12-18) Al tocar un **borrador** se abre una ventana con "Continuar" y "Eliminar" (con confirmación). Al tocar un evento de **otra agrupación** se cambia la agrupación activa y se abre su detalle. **[Falta]** "Eliminar" borrador y el cambio real de agrupación dependen del servidor; hoy están simulados.
- **[P]** (2026-12-18) "Por finalizar" se calcula cuando ya pasó la **hora de fin** del evento confirmado (la regla 1.2 habla de la fecha).

### 2.6 Alta de evento (`#nuevo`)
**Requisitos previos**
- **[C]** (2026-12-30) Quien administra más de una agrupación puede cambiarla en el alta, arriba. El evento empieza de nuevo (clientes, precios y músicos son de cada agrupación); con cambios sin guardar pregunta antes. Un borrador ya guardado que se continúa no cambia de agrupación. **[Falta]** en el prototipo.
- **[C]** Antes de dar de alta eventos hay que guardar la configuración (Perfil): formato de la agrupación y precio de cobro, además del sueldo de cada músico y quién es de planta. **[C]** (2026-12-28) La cuota por administrar es **opcional** y empieza en 0. Si falta algo, la pantalla muestra la lista de pasos pendientes con acceso a Perfil.

**Estructura**
- **[C]** Menú lateral izquierdo (fuera de la rejilla) con anclas a las secciones: Cliente, Fecha/lugar/horario, Ropa, Cobro, Desglose, Músicos. Marca la sección actual y las completas (Ropa con texto; Desglose cuando el precio final es válido).
- **[C]** Arriba, junto a la barra de progreso: "Guardar borrador" y "Continuar".
- **[C]** Rejilla de 12 columnas en dos columnas sin huecos.

**Barra de progreso**
- **[C]** Dice qué falta para publicar: cliente, fecha, lugar, horario, horas, precio final, anticipo válido y al menos un músico. "Continuar" se habilita al 100 %. "Guardar borrador" no lo exige: pide solo la fecha (ver 1.2).

**Cliente**
- **[C]** Al escribir se muestran sugerencias. Si no existe, se agrega desde una ventana con nombre y teléfono. Un cliente nuevo no es de confianza hasta que se marque.
- **[C]** Casilla "Cliente de confianza (verificado)": la marca el admin a su criterio y puede quitarla cuando quiera; quitarla no cambia eventos ya apartados.
- **[C]** Casilla "Requiere factura" (solo un recordatorio para el admin), en el alta y en la edición de Datos; el detalle muestra "Factura: Requiere". La app no calcula IVA ni timbra: los precios son finales.

**Fecha, lugar y horario**
- Fecha, tipo de evento, hora de llegada, hora de inicio y lugar. **[C]** El evento incluye hora de llegada.
- **[C]** (2026-12-28) El tipo de evento es opcional; vacío, el evento se llama "Evento". **[Falta]** en el prototipo.
- **[C]** (2026-12-28) El tipo se elige de una lista (Boda, XV años, Evento de empresa y Fiesta); "Otro" siempre aparece. Lo que no está se agrega y queda en la lista de la agrupación. **[Falta]** en el prototipo.
- **[C]** (2026-12-28) La llegada puede ser antes de medianoche y el inicio después: la fecha del evento es la de llegada. Entre llegada e inicio hay a lo más **6 horas**. **[Falta]** en el prototipo.
- **[C]** (2026-12-28) Salir del alta con cambios sin guardar pide confirmación. **[Falta]** en el prototipo.
- **[C]** Si la agrupación tiene varios formatos, el evento elige con cuál toca.

**Ropa**
- **[C]** Campo de texto de varias líneas (pantalón, camisa, zapatos, saco, etc.).

**Cobro**
- Horas contratadas, precio final y anticipo. Por hora: se calcula (horas × precio por hora) y se puede ajustar; por evento: precio con sus horas incluidas.
- **[C]** Casilla "Ya pagó el anticipo" (habilitada solo si el anticipo es mayor a 0): crea el evento con el anticipo **pagado** y confirmado; si no se marca, queda **pendiente** y apartado.
- **[C]** Anticipo: 20 % por defecto, editable; 0 y opcional si el cliente es de confianza. Debe ser válido: no mayor al precio, y mayor a 0 si el cliente no es de confianza.

**Desglose (solo interno)**
- **[C]** Precio final (por las horas contratadas) menos sueldos de los músicos asignados, cuota por administrar, logística y otros gastos. Lo que queda va a la caja.
- **[C]** La logística va incluida en el precio final; el cliente no la ve.

**Músicos**
- **[C]** Buscador por nombre o instrumento y botón "Agregar músico" (ventana).
- **[C]** Casilla "Asignar músicos de planta": marca a los fijos. **[C]** (2026-12-28) No incluye a quien ya está ocupado en ese horario.
- **[C]** Si un músico de planta no está marcado, solo se le muestra el botón "Elegir suplente de {instrumento}", que abre una ventana de búsqueda. Si el suplente no existe, se agrega ahí mismo (nombre, teléfono, instrumento, sueldo por hora) y queda cubriendo el puesto.
- **[C]** Icono de WhatsApp en la fila de quien no está registrado, para invitarlo con el detalle del evento (sin precio ni pagos). Es opcional.
- **[C]** (2026-12-29) Lo que falta se muestra en "Puestos de este evento", no en un aviso con nombres: cuánto va de cada puesto, cuántos faltan o sobran y la barra de avance. No impide continuar. **[Falta]** en el prototipo.
- **[C]** (2026-12-29) El conteo de músicos del encabezado y el de cada puesto usan los **puestos del evento**, no los del formato. Si se quitaron puestos del formato solo para ese evento, se indica cuáles. **[Falta]** en el prototipo.
- **[C]** (2026-12-29) No se pueden marcar más músicos de un instrumento que sus puestos en el evento; para agregar uno más se aumenta el puesto. Aplica también a "Asignar músicos de planta", a los suplentes (ocupan el puesto de quien cubren) y al músico nuevo. Si ya sobran (se quitaron puestos o se cambió el formato), se advierte. Sin puestos definidos (formato "Otro") no hay límite. **[Falta]** en el prototipo.
- **[C]** (2026-12-29) Se ocultan los músicos que no tocan ningún instrumento con puestos en el evento, salvo los de planta y los ya marcados; el buscador no los muestra y se indica cuántos hay. (2026-12-30) Un músico de planta sin puesto se ve pero no se asigna solo; al marcarlo a mano se agrega su puesto, que se retira al desmarcarlo si no es del formato. Sin puestos definidos se ven todos. **[Falta]** en el prototipo.
- **[C]** (2026-12-29) La ficha del músico muestra un badge por instrumento; el que toca en el evento va resaltado y tocar otro con lugar lo cambia.
- **[C]** El formato define una alineación fija. El evento copia la alineación base y el admin puede ajustar el número de puestos solo para ese evento; el precio no se recalcula solo y se captura a mano.

**Flujo**
- **[C]** "Continuar" crea el borrador y lleva al detalle del evento (2.7); ahí se revisa y se publica.

### 2.7 Detalle del evento (`#evento-N`, administrador)
- **[C]** Muestra Datos, Cobro al cliente (contratado, extras, total, anticipo, saldo) con el selector de estado del anticipo (pendiente, pagado, no necesario; ver 1.4), Músicos y Reparto (solo administrador).
- **[C]** Músicos en tabla: músico, horas y total a pagar. Sin casillas de pago. El tiempo extra no se captura aquí: se define el día del evento.
- **[C]** Reparto: total del evento, sueldos, cuota por administrar, logística, otros gastos y lo que va a la caja.
- **[C]** Editar por sección (Datos, Cobro al cliente, Músicos) con el botón Editar de cada una, en borrador y en publicado. La edición de músicos usa la misma tarjeta del alta (buscador, planta, suplentes, agregar). Al guardar en un evento publicado se avisa a los músicos.
- **[C]** Si el evento publicado se queda sin músicos, no se guarda.
- **[C]** Borrador: muestra qué le falta y no se puede publicar si está incompleto. Al publicar aparece el aviso y el botón para enviar el detalle por WhatsApp al grupo.
- **[C]** Botones: enviar por WhatsApp, **Cotización** (ver 2.12) y descargar contrato (este último **[Falta]**, sin función).
- Salir de la pantalla descarta una edición sin guardar.
- **[C]** (2026-12-30) Si choca, el detalle dice con qué evento, de qué agrupación, a qué hora y por cuáles músicos. Un evento por finalizar lo dice arriba.
- **[C]** (2026-12-30) En un evento cancelado no se muestran el saldo por cobrar ni el reparto.
- **[C]** (2026-12-30) Si la fecha de un borrador ya pasó, el aviso lo dice así en lugar de "Falta: Fecha".
- **[C]** Si hay puestos vacantes se muestran como advertencia.
- **[C]** (2026-12-30) Un evento publicado solo se guarda si conserva todo lo que se pide para publicar. **[Falta]** en el prototipo.

### 2.7b Finalizar evento (`#finalizar-N`, solo administrador)
- **[C]** Al terminar el evento hay una página para **finalizarlo**, donde el admin confirma el pago a cada músico (2026-12-14).
- **[C]** Se llega desde la campana ("está por finalizar") y desde el detalle del evento (**Finalizar evento**; una vez realizado, **Ver pagos**). Solo para eventos confirmados, y solo **el día del evento o después** (antes no aparece el botón).
- **[C]** Un evento confirmado cuya fecha ya pasó queda **"por finalizar"**; al finalizarlo pasa a **realizado** (ver 1.2). Desde entonces el detalle no se edita.
- **[P]** La página reúne:
  - **Horas extra:** duración, precio al cliente, pago por músico (en blanco: la tarifa de cada quien) y quiénes se quedaron; cada renglón se puede quitar.
  - **Cobro al cliente:** total, anticipo y saldo, con un botón para marcar que el cliente pagó el saldo completo (se puede deshacer).
  - **Pago a músicos:** casilla por músico, "Marcar todos" y lo que falta por pagar.
  - **A la caja** y el botón **Finalizar evento**, que confirma en una ventana y muestra las deudas.
- **[C]** Se puede finalizar aunque el cliente no haya liquidado o falte pagar a algún músico: queda como **deuda**, visible, y se marca después. **[P]** La campana avisa de los pagos pendientes de eventos realizados y "por cobrar" incluye esos saldos.
- **[P]** Si después se agregan horas extra, lo ya pagado se respeta y la diferencia vuelve a aparecer como pendiente.

### 2.8 Músicos (`#musicos`, administrador)
- **[C]** Rejilla de 12 columnas. Arriba: "Agregar músico" y "Agregar instrumento", ambos en ventana.
- **[C]** Une la lista y la alineación: se asignan músicos a cada puesto, con "Vacante" donde falta alguien; aparte van los suplentes. Muestra el avance (p. ej. "12 de 16").
- **[C]** El formato (Perfil) define cuántos elementos hay por instrumento. Los lugares por instrumento se pueden aumentar o quitar. Un instrumento se puede quitar de la alineación (si tenía músicos de planta, pasan a suplentes, con confirmación).
- **[P]** Cada formato guarda una alineación base (puestos por instrumento y cantidad, p. ej. 3 trompetas). Un puesto vacante no impide publicar, pero muestra advertencia.
- **[C]** Si uno de planta cancela o el admin sabe que no podrá, asigna a otro o deja el lugar vacante.
- **[C]** Al tocar un músico se abre su detalle: sueldo por hora, hora extra, **traslado por evento** (monto opcional con una nota, p. ej. "su auto, lleva a Ana y Luis") y si es de planta. La hora extra toma el valor del sueldo salvo que se escriba otro. **[Falta]** El traslado en la ficha no está en el prototipo.
- **[C]** El traslado de la ficha se sugiere al asignar al músico a un evento y se puede editar en ese evento. Si el músico no usa su auto ese día, se pone en 0.
- **[C]** Se puede eliminar un músico (con confirmación). En eventos próximos su lugar queda vacante; los eventos pasados conservan quién tocó y su pago.
- **[C]** Icono de WhatsApp en quien no está registrado, para mandarle su enlace de invitación.
- Sin formato elegido la pantalla pide primero elegirlo en Perfil.
- **[C]** "Asignar músicos de planta" en el alta asigna a los fijos disponibles.
- **[C]** **Solicitudes para unirse** (arriba, solo si hay pendientes): nombre, instrumento, estado y teléfono del músico. **Aprobar** (botón principal) exige escribir su **sueldo por hora** (lo fija el admin) y lo agrega a la lista como suplente registrado; **Rechazar** (texto discreto) la cierra sin motivo. La campana avisa con un enlace cuando hay solicitudes pendientes.

### 2.9 Perfil (`#perfil`)
*En la app web (`/profile`) está construido con datos simulados desde el 2026-12-23 (spec 007): todavía no hay servidor y lo guardado se pierde al recargar. Las marcas **[Falta]** de esta sección se refieren al prototipo.*

- **[C]** (2026-12-23) En la app web, el nombre, el estado y (2026-12-24) los formatos y el logotipo de la agrupación abierta se cambian en una ventana (botón **Editar** en la lista de agrupaciones) con **Guardar**, no en una sección con guardado automático. **Crear otra agrupación** también es una ventana, con nombre, estado, formato y (2026-12-27) logotipo opcional; la nueva queda abierta.
- **[C]** (2026-12-24) La lista muestra el logotipo de cada agrupación (o sus iniciales) y, bajo la abierta, el acceso a "Músicos y sueldos". Lo que es de la agrupación abierta va bajo el título "Ajustes de <nombre>", aparte de los datos propios (que van bajo "Tu cuenta"). El cobro al cliente y la cuota por administrar comparten la tarjeta "Cobro y cuota", y cada uno se guarda por su cuenta.

**Ambos roles**
- **[C]** Datos propios: nombre, teléfono e instrumentos. (2026-12-22) Se pueden elegir varios y el primero es el principal, como en el registro (ver 2.2). **[Falta]** en el prototipo.
- **[C]** (2026-12-22) El músico puede cambiar o quitar aquí el estado que puso al registrarse. **[Falta]** en el prototipo.

**Administrador**
- **[C]** Sin botón de guardar: cada sección (datos, agrupaciones y formatos, cobro, administración, mensaje de WhatsApp) se guarda sola al detectar cambios y muestra "Guardado". Si falta un dato lo indica y no guarda esa sección.
- **Agrupaciones que administra:** se ven todas, se abre una y se crea otra nueva (con su formato).
- **Formatos:** se marcan uno o varios (norteño, banda, versátil, salsa, otro), al menos uno. Cada formato tiene su alineación.
- **[C]** (2026-12-22) Desmarcar un formato conserva su alineación para cuando se vuelva a marcar.
- **Cobro al cliente:** por hora o por evento; precio por hora (o precio y horas del paquete); precio de la hora extra (opcional, toma el normal).
- **Agrupación:** nombre y estado (opcional), con el aviso de nombre repetido en el mismo estado (ver 2.2).
- **Administración:** cuota por administrar por evento (puede ser 0).
- **Mensaje de WhatsApp:** dos plantillas con variables, vista previa y "Restablecer mensajes". Se guarda por agrupación.
- **[C]** (2026-12-28) Se ve una plantilla a la vez (**Al grupo** o **A un músico**) y el campo se muestra con **Editar texto**. La vista previa se puede copiar. El botón es **Probar en WhatsApp**, porque en Perfil el evento es de ejemplo; el envío real va en el detalle del evento. Sin texto no se puede enviar, copiar ni esconder el campo. **[Falta]** en el prototipo.
- **[C]** (2026-12-22) Las plantillas no pueden quedar vacías. La pantalla dice "Sin precios ni pagos"; lo que la persona escriba no se revisa.
- **Logotipo:** **[C]** la agrupación tiene logotipo (imagen), que se ve en la cotización. Se configura en Perfil. (2026-12-22) PNG o JPG de hasta 2 MB, sin recorte. **[Falta]** en el prototipo.
- **Cotización:** **[C]** vigencia en días (por defecto 7) y bloque de condiciones (texto corto, editable). Se guardan por agrupación. **[Falta]** en el prototipo.
- **[C]** (2026-12-22) Las condiciones admiten hasta 600 caracteres y pueden quedar vacías.
- Acceso a "Músicos y sueldos".
- La configuración está completa cuando hay formato y precio de cobro; la cuota por administrar es opcional (2026-12-28).
- En celular hay accesos rápidos a cada sección.

### 2.10 Mis eventos y hoja del evento del músico (`#mis`, `#evento-N`)
- **[C]** La **campana de notificaciones** va en el menú (2026-12-16, ver 2.4). Solo en la vista de **calendario** hay además una tarjeta compacta **Tu próximo evento** (en la lista no, para no repetirlo); si falta responderlo, abre la ventana de decisión. La campana despliega un panel **flotante** con desplazamiento propio (en celular sale desde abajo) con los **avisos de choque** arriba y la lista "Por confirmar", cuyos eventos llevan **Confirmo**, **No puedo** y **Proponer reemplazo** (si chocan, solo la etiqueta "Choque"). El número cuenta **solo los pendientes** y es rojo si hay algún choque. El panel sigue abierto al confirmar y se cierra al tocar fuera o con Escape. Sin pendientes dice "Nada pendiente".
- **[C]** Las tarjetas del músico muestran solo el estado como etiqueta, **sin botones**: "Confirmado" (verde), "Responder ›" (ámbar), "No puedes" (gris) o "Reemplazo pendiente" (ámbar). Un evento sin responder, al tocarlo **en la tarjeta o en el calendario**, abre una **ventana de decisión** con el texto "Evento el {fecha} a las {hora} en {lugar}, {horas} h.", debajo la agrupación y tu pago, y los botones **Confirmo**, **No puedo**, **Proponer reemplazo**, "Ver detalles" (hoja del evento) y Cerrar; si choca con otro lo avisa y el primer botón pasa a "Confirmo este y dejo el otro". Los ya respondidos abren la hoja del evento. Al elegir **Calendario**, este se muestra desplegado arriba de la lista del mes, también en celular.
- **[C]** La vista inicial es la **lista** en celular y el **calendario** en computadora. En esta pantalla no se muestra el selector de agrupación del encabezado: los filtros por agrupación ya cubren esa función.
- **[C]** Calendario y lista con los eventos publicados en los que toca, de todas sus agrupaciones, con filtro por grupo. Los choques van en la campana. Sin datos de cobro al cliente.
- **[C]** La hoja muestra tipo, fecha, lugar, llegada/inicio, duración, ropa y **su** pago. **[P]** No ve el pago de otros, ni el precio al cliente ni la ganancia.
- **[C]** Asistencia: **Confirmo**, **No puedo** o **Proponer reemplazo**. Se puede cambiar la respuesta desde la hoja del evento.
- **[C]** Si se encima con otro evento, la hoja avisa antes de confirmar. **[C]** Al confirmar uno, en el otro queda como "no puedo" y se avisa a su administrador.
- **[C]** **No puedo** (2026-12-13): solo registra que no asiste; no abre ninguna ventana ni propone a nadie. **Proponer reemplazo** es un botón aparte que abre la búsqueda (músico registrado o alguien nuevo); al enviar la propuesta queda también como "no puedo" y pendiente de aprobación. Cancelar la ventana no cambia la respuesta. Después de "No puedo" todavía puede proponer reemplazo desde la hoja del evento.
- **[C]** Al aprobar al suplente (2026-12-11): ocupa el puesto con **su propio sueldo** y el músico original no cobra. Si el suplente es nuevo, se le manda su enlace de invitación. Si el admin rechaza, el lugar queda vacante.
- **[C]** El admin **no tiene plazo** para aprobar un reemplazo; la propuesta **caduca cuando pasa la fecha del evento** (2026-12-14).
- **[Falta]** Pantalla donde el administrador ve y aprueba o rechaza la propuesta de suplente.

- **[C]** **Músico sin agrupación** (recién registrado o con solicitudes sin aprobar): Mis eventos muestra una sola tarjeta mínima: "Sin agrupación", sus **solicitudes** (nombre, estado y etiqueta: esperando aprobación, aprobada o no aceptada) y la búsqueda en una fila (estado y nombre) con el botón Solicitar unirme. El **estado** y la **agrupación** elegidos en el registro ya aparecen: el estado preseleccionado y la agrupación como solicitud enviada. No se puede repetir una solicitud pendiente a la misma agrupación. No muestra el selector de agrupación del encabezado y solo ve Mis eventos y Perfil. Al aprobarlo aparece su vista normal. Puede pertenecer a varias agrupaciones.

### 2.11 Ventanas (modales)
| Ventana | Dónde | Regla |
|---|---|---|
| Agregar músico | Alta, detalle, Músicos | Nombre, teléfono, instrumento (catálogo con búsqueda), sueldo por hora. Opcional: mandar por WhatsApp su enlace de invitación. |
| Elegir suplente | Alta, detalle | Busca entre músicos que no estén marcados (primero los del mismo instrumento); permite agregar uno nuevo y quitar el suplente. |
| Agregar instrumento | Músicos | Se suma al catálogo compartido. |
| Cliente nuevo | Alta | Nombre y teléfono; nace sin confianza. |
| Decisión de asistencia | Mis eventos (tarjeta, calendario, próximo evento) | "Evento el {fecha} a las {hora} en {lugar}, {horas} h."; Confirmo, No puedo, Proponer reemplazo. Ver 2.10. |
| Proponer reemplazo | Campana, ventana de decisión, hoja del músico | Busca entre músicos registrados o propone a alguien nuevo; queda pendiente de aprobación. Cancelar no cambia la respuesta. |

### 2.12 Cotización (sección del detalle del evento)
*Diseñada el 2026-12-11; todavía sin construir en el prototipo. En el prototipo no se genera ningún PDF ni enlace real (el botón de descarga se simula, como el contrato). La especificación detallada para la versión final está en `docs/cotizacion.md`.*

**Qué es**
- **[C]** Documento de solo lectura para el cliente, que el admin envía antes de que aparte la fecha. El cliente **no acepta nada en la app**: el acuerdo y el anticipo ocurren fuera y el admin registra el anticipo en el detalle del evento.
- **[C]** Vive en el detalle del evento, con un botón **Cotización** junto a "Enviar por WhatsApp" y "Descargar contrato". No es una pantalla del menú.
- **[C]** Para cotizar primero se crea el evento como borrador. El botón se habilita con los datos mínimos: **cliente, fecha y precio**.
- **[C]** Se puede cotizar un evento **sin músicos asignados**: se cotiza antes de organizar la alineación.

**Contenido**
- **[C]** Logotipo y nombre de la agrupación, fecha de emisión y vigencia (ver abajo).
- **[C]** (2026-12-27) La cotización toma el logotipo de la agrupación (se sube al crearla o editarla). En la cotización no se suben imágenes. Sin logotipo sale solo el nombre.
- **[C]** Evento: cliente, tipo, fecha, lugar, horario y formato (p. ej. "Banda · 16 elementos").
- **[C]** Precio: horas contratadas, **precio total** y, aparte, el **precio de la hora extra**.
- **[C]** Anticipo: monto (20 % por defecto, el pactado en el evento) y saldo, que se paga en una sola exhibición.
- **[C]** Condiciones: bloque corto de texto, fijo por agrupación y editable en Perfil. Texto sugerido (2026-12-22): en caso de cancelación, la devolución del anticipo se acuerda con el administrador; el saldo se paga en una sola exhibición; las horas extra se cobran al precio indicado.
- **[C]** Contacto del administrador.
- **[C]** No incluye: músicos por nombre, sueldos, cuota por administrar, logística, caja ni ropa. Tampoco valida ni cobra IVA (ver 1.4).

**Vigencia y versiones**
- **[C]** La cotización tiene vigencia en días; por defecto 7, editable por agrupación en Perfil.
- **[P]** Pasada la vigencia se marca como "vencida" en el evento; no cambia su estado ni genera aviso.
- **[C]** Si el precio cambia después de descargarla, se genera una **versión nueva**. Se guarda el historial solo como lista de fechas y montos; el PDF ya descargado no se modifica.

**Entrega**
- **[C]** La cotización **solo se descarga** (PDF en la versión final). La app no la envía: el admin decide a dónde y a quién mandarla, fuera de la app.
- **[C]** El admin ve una **vista previa** idéntica antes de descargar.

**Estados**
- **[C]** Al descargarla, el evento pasa a **cotizado** (gris). Si el cliente acepta, el admin registra el anticipo y el evento pasa a **confirmado** (ver 1.2). Si no responde, sigue cotizado y no se publica a los músicos.

---

## 3. Pantallas que faltan en la fase 1

1. **Cotización** (solo descarga): reglas definidas en 2.12, falta construirla en el prototipo. Los recordatorios de cobro están en el punto 5.
2. ~~Vista del cliente~~ **[C]** Descartada (2026-12-12): la cotización solo se descarga, el cliente no entra a la app.
3. **Contrato**: **[C]** plantilla con los datos del evento, descargable en PDF (2026-12-11). El admin se lo envía al cliente para que lo revise; el contrato se imprime y se firma fuera de la app, al llegar a un acuerdo y recibir el anticipo. **[P]** El admin puede marcar "contrato firmado" en el evento.
4. **Cambio de fecha** (ver 1.4). La cancelación ya está construida.
5. **Cobros**: registrar anticipo y liquidación. **[C]** Los recordatorios de cobro le llegan al admin (en la campana) y él los envía al cliente por WhatsApp (la app deja listo el mensaje y no envía nada sola).
6. ~~Finalizar evento y pagos a músicos~~ Construido (ver 2.7b). Los cobros de anticipo y liquidación se marcan en 2.7 y 2.7b.
7. **Mis pagos** del músico: su desglose, incluido traslado o comisión.
8. **Caja**: **[C]** registro de entradas y salidas. Cada evento suma su sobrante cuando se liquida; el reparto es un movimiento manual del admin con concepto, y avisa a los músicos. Avisa al repartir si hay anticipos de eventos aún no realizados. **[C]** El saldo **solo lo ve el administrador** (2026-12-14).
9. **Aprobación de reemplazos** propuestos por músicos (ver 2.10).
10. **Hoja compartida del evento por link**: **[P]** el admin puede compartirla (sin pagos) y marcar la confirmación a mano.

---

## 4. Estilo que afecta reglas de pantalla

- Minimalista: sin textos de ayuda largos, iconos discretos.
- Un solo significado por color: **verde** confirmado; **ámbar** falta algo (p. ej. sin anticipo); **rojo** choque o error; **gris** neutro (apartado, borrador, otra agrupación).
- La fecha de las tarjetas omite el año si es el actual.
- Menú lateral en computadora e inferior en celular. Perfil va abajo en el lateral, con "Cerrar sesión" debajo (en celular, "Salir" al final del inferior).
- **[C]** Los avisos nunca se apilan sueltos en una pantalla: van en la **campana** (panel flotante con desplazamiento; en celular sale desde abajo; se cierra al tocar fuera o con Escape). El globo es rojo si hay choque y ámbar si no. En el músico cuenta solo pendientes; en el admin, todos los avisos.
- **[C]** Las decisiones sobre un evento se toman en una ventana; las tarjetas no llevan botones.
- El selector de rol del encabezado es un control del prototipo, no del producto.

---

## 5. Preguntas abiertas

- **[?]** ¿El nombre "Ensamble" para la **app** está libre? No se ha revisado; es un tema de marca y no bloquea nada. *(El nombre de la **agrupación** se da al registrarse, se edita en Perfil y no se bloquea: ver 2.2.)*

**Resueltas después de la revisión QA (2026-12-11)**
- **[C]** "Terminar el evento": al pasar la fecha queda "por finalizar", y pasa a realizado cuando el admin lo finaliza (ver 1.2). No depende de la hora de inicio ni de las horas contratadas.

## 6. Orden de construcción propuesto

1. Agenda, músicos y hoja del evento.
2. Cotización, anticipo y contrato.
3. Pagos y caja.
4. Funcionamiento completo sin conexión.

Fuera de la fase 1: repertorio y setlists, partituras, catálogo de grupos, abonos del cliente.
