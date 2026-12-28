# 007 — Perfil · Spec

**Estado:** terminada el 2026-12-23 (aprobada el 2026-12-22) · **Fecha:** 2026-12-22 · **Alcance:** frontend (datos simulados)

Pantalla Perfil para ambos roles: los datos propios y, para el administrador, la configuración de su agrupación activa.

## Objetivo
Que cada persona mantenga sus datos al día y que el administrador deje lista la configuración que necesitan el alta de eventos y la cotización.

## Historias
- Como administrador o músico, quiero cambiar mi nombre, teléfono e instrumentos para que mis datos estén al día.
- Como músico, quiero cambiar o quitar mi estado.
- Como administrador, quiero definir el nombre, los formatos, el cobro y mi cuota para poder dar de alta eventos.
- Como administrador, quiero ajustar los mensajes de WhatsApp a mi forma de escribir.
- Como administrador, quiero poner el logotipo, la vigencia y las condiciones de mis cotizaciones.

## Criterios de aceptación
**Ambos roles**
- [x] CA-1 Cuando entro a Perfil, entonces veo mis datos actuales: nombre, teléfono e instrumentos.
- [x] CA-2 Cuando elijo instrumentos, entonces puedo marcar varios del catálogo (máximo 10), agregar uno que no exista y el primero queda como principal. El músico necesita al menos uno; para el administrador son opcionales.
- [x] CA-3 Cuando soy músico, entonces puedo elegir, cambiar o quitar mi estado.
- [x] CA-4 Cuando soy músico, entonces no veo ninguna sección de configuración de la agrupación.

**Guardado**
- [x] CA-5 Cuando cambio algo, entonces esa sección se guarda sola, sin botón, y muestra "Guardado".
- [x] CA-6 Cuando falta un dato obligatorio o no es válido (nombre, teléfono de 10 dígitos, nombre de la agrupación, al menos un formato, montos, plantillas de WhatsApp vacías, vigencia), entonces la sección lo indica y no guarda; las demás siguen guardando.
- [x] CA-7 Cuando el guardado falla, entonces veo un aviso en español, se conserva lo escrito y puedo reintentar.
- [x] CA-8 Cuando salgo de Perfil y vuelvo, entonces veo lo último guardado (al navegar sin recargar la página).

**Agrupación y formatos (administrador)**
- [x] CA-9 Cuando veo mis agrupaciones, entonces aparecen las que administro con sus formatos, la activa marcada, y al abrir otra toda la configuración mostrada es la de esa.
- [x] CA-10 Cuando quiero crear otra agrupación, entonces hay un acceso a Cambiar de agrupación.
- [x] CA-11 Cuando marco formatos (norteño, banda, versátil, salsa, otro), entonces puedo elegir uno o varios, nunca ninguno. Al desmarcar uno, su alineación se conserva para cuando se vuelva a marcar.
- [x] CA-12 Cuando cambio el nombre o el estado de la agrupación y ya existe otra con ese nombre en ese estado, entonces veo un aviso ámbar y aun así se guarda. El estado es opcional.

**Cobro y administración (administrador)**
- [x] CA-13 Cuando elijo cobrar por hora o por evento, entonces veo solo sus campos (precio por hora, o precio y horas incluidas, con medias horas) y no se pierde lo capturado en la otra forma.
- [x] CA-14 Cuando no escribo precio de hora extra, entonces toma el de la hora normal y lo sigue si cambia; si escribo otro, se respeta, y al borrarlo vuelve al automático. Por evento, la hora normal es el precio entre las horas incluidas, redondeado al peso.
- [x] CA-15 Cuando escribo la cuota por administrar, entonces acepta 0; los precios y las horas deben ser mayores que 0. Los montos se capturan en pesos enteros.
- [x] CA-16 Cuando la configuración pasa de incompleta a completa (formato, precio de cobro, con sus horas si es por evento; desde el 2026-12-28 la cuota es opcional y empieza en 0), entonces veo "Listo. Ya puedes dar de alta un evento".
- [x] CA-17 Cuando quiero ver músicos y sueldos, entonces hay un acceso a Músicos.

**Mensajes de WhatsApp (administrador)**
- [x] CA-18 Cuando edito la plantilla del grupo o la de invitación, entonces veo la vista previa con datos de ejemplo.
- [x] CA-19 Cuando toco una variable (tipo, fecha, lugar, llegada, inicio, horas, ropa, músicos, nombre), entonces se inserta donde está el cursor.
- [x] CA-20 Cuando toco "Restablecer mensajes", entonces confirmo en una ventana y vuelven los textos originales. Ningún texto original ni variable lleva precio ni pagos, y la sección dice "Sin precios ni pagos"; lo que la persona escriba no se revisa.

**Logotipo y cotización (administrador)**
- [x] CA-21 Cuando subo un logotipo PNG o JPG de hasta 2 MB, entonces lo veo completo, sin recorte, y puedo cambiarlo o quitarlo.
- [x] CA-22 Cuando el archivo es de otro formato o pesa más, entonces veo el motivo y se conserva el anterior.
- [x] CA-23 Cuando no he cambiado nada, entonces la vigencia es 7 días y las condiciones traen el texto sugerido (2.12); puedo editar ambos. La vigencia es un entero de 1 o más. Las condiciones admiten hasta 600 caracteres y pueden quedar vacías.

**Calidad**
- [x] CA-24 Cuando uso el celular, entonces hay accesos rápidos a cada sección del administrador.
- [x] CA-25 A 390 px no hay desplazamiento horizontal, lo tocable mide al menos 44 px y todo se puede usar con teclado.
- [x] CA-26 Cuando hay datos simulados, entonces cada agrupación tiene su propia configuración.

## Reglas que aplica
- 2.9 Perfil, 2.2 (instrumentos, teléfono, estado y nombre repetido), 1.1 (rol por agrupación), 1.3 (cobro y hora extra), 1.6 (WhatsApp), 2.12 (vigencia y condiciones), sección 4.
- `docs/cotizacion.md`, secciones 6 y 10.
- Prototipo: `#perfil` (sin logotipo ni cotización).

## Fuera de alcance
- Crear agrupaciones (pantalla Cambiar de agrupación) y pantalla Músicos, incluida la alineación de cada formato.
- Cambiar correo o contraseña, recuperar la contraseña, salir de una agrupación o desactivarla.
- Generar la cotización o su vista previa.
- Que el alta de eventos exija la configuración completa (va con el alta).
- Guardado real en servidor y almacenamiento real del logotipo.
- Que el nombre o el estado nuevos de la agrupación se vean fuera de Perfil (menú, Inicio y Agenda) mientras los datos sean simulados.

## Dudas abiertas
Ninguna.
