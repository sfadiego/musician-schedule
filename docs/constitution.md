# Constitution de Ensamble

**Aprobada el 2026-12-14.** Versión 1.2 (2026-12-14: desarrollo guiado por especificaciones).

Son las reglas que no cambian de una pantalla a otra. El detalle de cada pantalla está en `reglas-de-negocio.md`. Si se contradicen, manda este documento; después las reglas de negocio; el prototipo es solo referencia visual y de flujo.

## 1. Alcance
- Administrar grupos musicales que tocan en eventos en México: agenda, músicos, cobros al cliente, pagos a músicos y documentos.
- Fuera de la fase 1: repertorio, partituras, catálogo de grupos, abonos del cliente, IVA y facturación.

## 2. Principios del producto
1. **La app avisa y el admin decide.** Choques, vacantes y plazos vencidos no bloquean. Solo se bloquea lo que dejaría datos inválidos.
2. **La app no mueve dinero.** Solo registra lo que se pagó fuera de ella.
3. **El dinero deja historial.** Un pago se registra como movimiento; se corrige con otro movimiento, no borrando. Nada con dinero registrado se elimina.
4. **Cada quien ve lo suyo.** El músico nunca recibe el precio al cliente, el pago de otros, el desglose ni la caja. El cliente solo recibe el precio final.
5. **El rol es por agrupación.** No existe un administrador global.
6. **Nada sale sin que alguien lo envíe.** La app prepara mensajes y documentos; el envío lo hace una persona.
7. **Acuerdos congelados.** Precio, tarifas y pagos pactados se copian al evento y no cambian al cambiar la configuración.
8. **Celular primero.** Poco texto, avisos en la campana, decisiones en ventanas.
9. **Costo cero mientras no haya ingresos.** No se agrega un servicio de pago sin decidirlo antes.

## 3. Parámetros
| Parámetro | Valor | ¿Se configura? |
|---|---|---|
| Anticipo sugerido | 20 % del precio contratado | Editable por evento |
| Plazo para confirmar asistencia | 24 h desde publicar o reiniciar; al vencer solo avisa | No |
| Cambios que reinician la confirmación | Fecha, horario o lugar | No |
| Vigencia de la cotización | 7 días | Por agrupación |
| Enlace de invitación | Un uso, vence a los 7 días | No |
| Contraseña | Solo con correo, mínimo 8 caracteres | No |
| Moneda | MXN, guardada en centavos enteros | No |
| Idioma | Español de México | No |
| Zona horaria | La de la agrupación | Por agrupación |

## 4. Principios técnicos
1. **Una sola aplicación:** Next.js (pantallas y API), TypeScript estricto, PostgreSQL en Supabase, Drizzle.
2. **Capas:** `app/api` recibe y valida; `server/` decide; solo `server/db` toca la base.
3. **Permisos en el servidor.** Cada petición comprueba quién es y su rol en esa agrupación. Ocultar en pantalla no basta.
4. **Validación con Zod** en toda entrada; tipos compartidos en `packages/shared`.
5. **La base cambia solo con migraciones.** Identificadores UUID.
6. **Lo calculable no se guarda** (p. ej. "por finalizar" o el vencimiento de 24 h).
7. **Fechas completas con zona horaria**; un evento puede cruzar la medianoche.
8. **Sin secretos en el código** y sin datos reales fuera de producción.
9. **Preparado para sin conexión:** no se construye aún, pero no se toman decisiones que lo impidan.

## 5. Organización del código
1. **Por módulo:** cada tema vive en `apps/web/features/<módulo>/` con `components/`, `server/` (reglas y consultas) y `api.ts` (llamadas desde las pantallas).
2. **`app/` solo tiene rutas:** cada página o endpoint es delgado y llama a su módulo.
3. **Componentes genéricos** en `components/ui` (sobre shadcn/ui), separados por tipo: `forms`, `actions`, `display`, `overlays` y `navigation`. El marco de la app va en `components/layout`. No conocen eventos ni músicos.
4. **Un componente sube a genérico** cuando lo usa un segundo módulo y no depende del negocio.
5. **Un módulo usa a otro** solo por lo que ese módulo exporta, no por sus archivos internos.
6. **Código en inglés** (archivos, rutas, funciones, tablas). La interfaz y los documentos, en español.
7. **Nombres:** componentes en `PascalCase`, archivos en `kebab-case`, tablas en `snake_case`.

### Glosario de nombres
| Reglas | Código |
|---|---|
| Agrupación | band |
| Formato / alineación | format / lineup |
| Músico de planta / suplente / reemplazo | regular / substitute / replacement |
| Evento / borrador / publicar | event / draft / publish |
| Cotizado, apartado, confirmado, realizado, cancelado | quoted, held, confirmed, completed, cancelled |
| Finalizar (por finalizar) | close (to close) |
| Asistencia | attendance |
| Anticipo / saldo / liquidación | deposit / balance / settlement |
| Sueldo / traslado / logística | rate / travel fee / logistics |
| Cuota por administrar | management fee |
| Caja | fund |
| Cotización / contrato | quote / contract |
| Solicitud para unirse / invitación | join request / invitation |
| Campana | notifications |

## 6. Terminado significa
- Cumple su regla en `reglas-de-negocio.md`.
- Los cálculos de dinero, los cambios de estado y los permisos tienen prueba automática.
- Pasa `pnpm typecheck`, `pnpm lint` y `pnpm build`.
- Se probó en ancho de celular y de computadora.
- Si cambió una regla, el documento quedó actualizado.

## 7. Método de trabajo (SDD)
1. **No se programa sin `spec.md`, `plan.md` y `tasks.md` aprobados**, en `specs/NNN-nombre/`.
2. Cada paso se aprueba antes del siguiente, y la implementación avanza fase por fase.
3. Si cambia algo, se corrige primero la spec o el plan.
4. Las specs citan las reglas de negocio; no las copian.

## 8. Cómo se cambia
- No se programa una regla marcada **[?]**. Una **[P]** se confirma antes de programarla.
- Cambiar este documento requiere una decisión explícita, con fecha y nueva versión.
