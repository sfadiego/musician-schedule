# Cotización: especificación para la versión final

Archivo de reglas pensado para usarse al construir la versión final. Resume y detalla la sección 2.12 de `docs/reglas-de-negocio.md`; si hay diferencias, manda ese documento.

**Alcance del prototipo:** no genera ningún PDF. El botón de descarga se simula, igual que el contrato. Generar el PDF es trabajo de la versión final.

Marcas: **[C]** confirmada, **[P]** propuesta.

---

## 1. Propósito
- **[C]** Documento de solo lectura que el administrador **descarga** y entrega al cliente, por el medio que prefiera, antes de que aparte la fecha. La app no lo envía.
- **[C]** El cliente no acepta nada dentro de la app. El acuerdo y el anticipo ocurren fuera; el admin registra el anticipo en el detalle del evento.
- **[C]** Es distinto del contrato (PDF aparte, que se firma fuera de la app).

## 2. Cuándo se puede generar
- **[C]** Desde el detalle del evento, con el botón **Cotización**.
- **[C]** Requisitos mínimos: **cliente, fecha y precio**. Mientras falte alguno, el botón queda deshabilitado e indica qué falta.
- **[C]** No exige músicos asignados.
- **[C]** El evento puede ser borrador: cotizar no lo publica a los músicos.

## 3. Datos que contiene
| Bloque | Campos | Origen |
|---|---|---|
| Emisión | logotipo y nombre de la agrupación, fecha de emisión, vigencia (fecha de vencimiento), número de versión | Perfil, fecha del sistema |
| Evento | cliente, tipo de evento, fecha, lugar, horario (inicio), formato (p. ej. "Banda · 16 elementos") | evento |
| Precio | horas contratadas, precio total, precio de la hora extra | evento y configuración |
| Anticipo | monto del anticipo, saldo | evento |
| Condiciones | texto corto | Perfil |
| Contacto | nombre y teléfono del administrador | cuenta |

**No debe incluir nunca:** músicos por nombre, sueldos, cuota por administrar, logística, otros gastos, caja, ropa ni desglose interno.

**[P]** La hora de llegada de los músicos no se muestra; solo el horario de inicio.

## 4. Cálculos
- **[C]** Total = precio contratado (por hora: horas × precio por hora, ajustable a mano; por evento: precio del paquete).
- **[C]** Anticipo: el monto pactado en el evento (20 % del precio contratado por defecto, sin horas extra).
- **[C]** Saldo = total − anticipo. El saldo se paga en una sola exhibición.
- **[C]** Las horas extra no suman al total de la cotización; solo se informa su precio por hora (se cobran el día del evento).
- **[C]** Los precios son finales: no se calcula IVA ni se timbra factura. Si el evento "requiere factura", la cotización no lo indica; es un recordatorio interno.
- La cotización muestra el precio guardado al enviarla; los cambios posteriores en la configuración no la alteran.

## 5. Vigencia
- **[C]** Se mide en días desde la emisión. Por defecto 7, editable por agrupación en Perfil.
- **[P]** Pasada la vigencia se marca como "vencida" en el evento. No cambia el estado del evento ni genera aviso.
- **[P]** Si el cliente responde después, el admin puede generar una versión nueva con nueva vigencia.

## 6. Condiciones
- **[C]** Bloque corto de texto, fijo por agrupación y editable en Perfil. No hay texto libre por cotización.
- **[C]** Texto sugerido:
  1. En caso de cancelación, la devolución del anticipo se acuerda con el administrador.
  2. El saldo se paga en una sola exhibición.
  3. Las horas extra se cobran al precio indicado.
- **[P]** Se guardan en la cotización al descargarla, para que un cambio en Perfil no modifique cotizaciones ya enviadas.

## 7. Versiones
- **[C]** Si el precio cambia después de descargarla, se genera una **versión nueva**.
- **[C]** El historial es una lista de **fecha y monto** por versión. El PDF ya descargado no se modifica.
- **[P]** La versión vigente es la última; las anteriores se muestran como "reemplazada".

## 8. Entrega
- **[C]** La cotización **solo se descarga** (PDF en la versión final). La app **no la envía**: el administrador sabe a dónde y a quién mandarla y lo hace fuera de la app.
- **[C]** No hay plantilla de WhatsApp, enlace público ni vista del cliente para la cotización.
- **[C]** El administrador ve una **vista previa** idéntica antes de descargar.

## 9. Estados y efectos
- **[C]** Al descargarla, el evento pasa a **cotizado** (etiqueta gris).
- **[C]** Si el cliente acepta, el admin registra el anticipo (estado del anticipo = pagado) y el evento pasa a **confirmado**.
- **[C]** Si no responde, sigue cotizado y **no se publica** a los músicos.
- **[C]** Una cotización descargada no impide editar el evento; si cambia el precio, se genera una versión nueva (ver 7).
- **[P]** Si el cliente no es de confianza y el anticipo sigue pendiente, aplican los avisos de Inicio de la sección 2.4 del documento de reglas.

## 10. Configuración en Perfil
| Campo | Valor por defecto | Nota |
|---|---|---|
| Logotipo de la agrupación | sin logotipo | imagen; se ve en la cotización (y puede servir en otros documentos) |
| Vigencia de la cotización | 7 días | por agrupación |
| Condiciones | texto sugerido de la sección 6 | por agrupación |

Se guardan solas, como el resto de Perfil, y muestran "Guardado".

## 11. Para la versión final
- Generación del PDF en servidor o en el dispositivo; debe verse igual que la vista previa.
- Guardar cada versión descargada (fecha, monto, condiciones y vigencia) como registro inmutable.
- Almacenamiento y recorte del logotipo; qué hacer si no hay logotipo (solo el nombre de la agrupación).
- Mismo diseño minimalista de la app: acento morado, Inter, sin textos de ayuda largos.

## 12. Preguntas abiertas
Ninguna.

**Resueltas**
- **[C]** (2026-12-22) El logotipo es PNG o JPG de hasta 2 MB; no se recorta, se muestra completo.
