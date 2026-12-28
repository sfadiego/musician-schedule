# 009 — Alta de evento · Plan

**Estado:** aprobado el 2026-12-28 · **Spec aprobada:** 2026-12-28

## Enfoque
Un formulario de cliente en `/events/new`. Los cálculos son funciones puras en `packages/shared`, con pruebas. La configuración, los músicos y los clientes viven en el navegador (como Perfil). **Los eventos se guardan en la memoria del servidor**, con acciones de servidor, porque la Agenda e Inicio se dibujan ahí y de otro modo el borrador nunca aparecería.

**Cambio aprobado en la spec (CA-26):** "lo creado se pierde al recargar" pasa a "los eventos se pierden al reiniciar el servidor; clientes y músicos nuevos, al recargar".

## Archivos

**`packages/shared/src`**
| Archivo | Contenido |
|---|---|
| `event-draft.ts` (+ prueba) | Esquemas del borrador; precio, anticipo, sueldos, desglose, horario ocupado y choque, faltantes, vacantes |
| `musicians.ts` | Esquemas de músico y de músico nuevo |
| `time-zone.ts` (+ prueba) | De fecha y hora de la agrupación a instante con zona |
| `events.ts` | `untimed` opcional en el resumen: borrador sin horario |

**`apps/web/features`**
| Archivo | Contenido |
|---|---|
| `events/draft-api.ts` | Lo que llama el formulario: cargar, guardar y músicos ocupados |
| `events/server/drafts.ts` | Acciones de servidor; comprueban que sea administrador y validan |
| `events/server/draft-store.ts` | Detalle de los borradores en memoria; los agrega a la Agenda y a Próximos |
| `events/clients-mock.ts`, `clients-api.ts` | Clientes con su confianza |
| `events/mock.ts` | Qué músicos tiene cada evento de prueba, para los choques |
| `events/components/event-card.tsx` | Sin hora cuando es `untimed` |
| `events/components/new-event/` | `event-form` (con su contexto), una sección por archivo (cliente, horario, ropa, cobro, desglose, músicos), `progress-header`, `missing-setup`, ventanas de cliente, músico y suplente, `musician-row` |
| `events/hooks/` | `use-event-form`, `use-leave-guard` |
| `musicians/mock.ts`, `api.ts` | Músicos de la agrupación: instrumento, pago, de planta, registrado |
| `bands/mock.ts`, `api.ts` | Alineación base de cada formato |

**Otros:** `app/(app)/events/new/page.tsx` (solo lee sesión, `date` y `draft`); `use-dialog-form` pasa de `features/bands/hooks` a `apps/web/hooks`, porque lo usará un segundo módulo.

## Datos y contratos
- **Borrador:** solo `date` es obligatorio. Cliente, confianza, factura, tipo, llegada, inicio, lugar, formato, ropa, horas, precio, anticipo, si ya pagó, logística, otros, puestos y músicos (con instrumento, puesto que cubre y **sueldo copiado**). Dinero en centavos.
- **Publicable:** otra revisión aparte devuelve la lista de faltantes; la usan la barra de progreso y "Continuar", y el servidor la repite.
- **Precio y anticipo:** se calculan mientras no se escriban a mano; escritos, ya no se pisan.
- **Acciones:** `saveDraft(borrador) → { id, month }`, `getDraft(id)`, `getBusyMusicians(horario, idExcluido)`. Guardar dos veces actualiza el mismo borrador. El choque se marca en el servidor.

## Decisiones
- (Fase 3) El resumen del evento lleva `day` (fecha de llegada, si difiere de la de inicio) además de `untimed`.
- (Fase 3) `saveDraft(agrupación, borrador, cobro)` recibe la configuración de cobro porque vive en el navegador; `getDraft` devuelve también la agrupación, y `getBusyMusicians` la recibe.
- (Fase 3) Guardar llama a `revalidatePath` en Agenda e Inicio.
- Se reutiliza `Modal`, `TextField`, `TextareaField`, `NativeSelect`, `ChipButton` (sugerencias de clientes, como en el prototipo; en vez del `Combobox` previsto), `Checkbox`, `Badge`, `ButtonLink` y `formatMoney`.
- El tipo es un campo de texto con las sugerencias del navegador (`datalist`).
- No se copia el campo "Precio por hora" del prototipo: la spec pide ajustar el precio final.
- El estado del formulario va en un contexto, para no pasar datos sección por sección.
- **Salir sin guardar:** aviso del navegador al cerrar o recargar, y ventana propia al tocar un enlace de la app.
- Las pruebas son de `shared`; las pantallas se prueban en el navegador.

## Riesgos
- **Es la pantalla más grande hasta ahora:** se hará por fases que se puedan probar.
- **El botón "Atrás" del navegador** no avisa de cambios sin guardar: Next.js no permite detenerlo de forma fiable. CA-28 queda cubierto en lo demás.
- La memoria del servidor se comparte entre quienes lo usen; solo sirve para la simulación.
- Los eventos de prueba tienen fechas de diciembre de 2026: los choques solo se ven en ellas.
- Hay que leer la guía de Next.js sobre acciones de servidor y revalidación antes de programar.

## Revisión contra la constitution
- [x] Organización por módulo: la pantalla usa `draft-api.ts`, no `server/` directamente
- [x] Permisos: las acciones comprueban el rol en el servidor
- [x] Dinero y fechas: centavos enteros y fechas con zona
- [x] Seguridad (`memory.md`): datos inventados; no se borra nada
- [x] Sin dependencias nuevas

Sin choques. Único desvío: acciones de servidor en lugar de `/api`, como ya hace "Cargar más".

## Revisión `best-practices-react`
Previsto: sin efectos para datos derivados (precio, anticipo, desglose y faltantes se calculan al dibujar), contexto en vez de pasar propiedades y componentes por sección. Se revisa de nuevo al cerrar.

## Lo que necesitará del backend
Tablas de eventos, clientes, músicos, puestos y asistencia; endpoints bajo `/api/bands/[bandId]/`; choques entre agrupaciones sin revelar detalles.
