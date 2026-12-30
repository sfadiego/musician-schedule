# 010 — Varios instrumentos por músico en el alta de evento · Plan

**Estado:** aprobado el 2026-12-29 · **Spec aprobada:** 2026-12-29

## Enfoque
La ficha del músico pasa de un instrumento a una lista (el primero es el principal). El músico marcado en un evento sigue guardando **un** instrumento: el del puesto que ocupa. Las decisiones (en cuál toca, si se ve, qué queda vacante) son funciones puras con pruebas en `packages/shared`; la pantalla solo las usa.

## Archivos
| Archivo | Cambio |
|---|---|
| `packages/shared/src/musicians.ts` | `instrument` → `instruments` en la ficha y en el alta rápida |
| `packages/shared/src/event-draft.ts` y su prueba | `freeInstrument`, `playsInPositions`; `vacantPositions` con músicos de varios instrumentos |
| `apps/web/features/musicians/mock.ts`, `api.ts` | Listas de instrumentos; algunos con dos (CA-18) |
| `apps/web/features/events/hooks/use-event-musicians.ts` | Puesto de cada quien, visibles y ocultos, cambiar instrumento, planta, suplentes y último agregado |
| `components/new-event/musicians-section.tsx` | Solo visibles, buscar en todos sus instrumentos, línea de ocultos y aviso de CA-14 |
| `components/new-event/musician-row.tsx` | Instrumento en el evento y los demás |
| `components/new-event/playing-select.tsx` (nuevo) | Cambiar con cuál toca (`NativeSelect`) |
| `components/new-event/new-musician-dialog.tsx` | `InstrumentPicker` en lugar de la lista de uno |
| `components/new-event/substitute-dialog.tsx` | Primero quienes tocan el puesto |
| `components/new-event/lineup-warnings.tsx` | Sin los de planta ocultos |
| `components/new-event/lineup-editor.tsx` | "Agregar puesto" incluye instrumentos recién creados |

## Datos y contratos
```ts
musicianSchema.instruments: instrumentList.min(1)     // reutiliza el de registro y Perfil (máximo 10)
newMusicianSchema.instruments: instrumentList.min(1, "Elige al menos un instrumento")
eventMusicianSchema.instrument: string                // el puesto que ocupa en este evento

freeInstrument(positions, taken, instruments): string | undefined   // principal si cabe; si no, el primero con lugar
playsInPositions(positions, instruments): boolean                   // sin puestos definidos, siempre
```
"Puesto completo" es `freeInstrument(...) === undefined`.

## Decisiones
- **El suplente guarda el instrumento del puesto que cubre,** aunque no sea suyo. Así el cupo se cuenta leyendo el evento, sin buscar a quién cubre (reemplaza el cálculo actual). A un suplente no se le cambia el instrumento.
- **El puesto de un músico de planta sin marcar** es el primero suyo con lugar; si ninguno, su principal. De él salen "Elegir suplente de …" y el orden de la ventana.
- **Vacantes:** cada de planta sin cubrir aparta un solo lugar, para no avisarlo dos veces.
- **Visibles:** marcados, o con algún instrumento con uno o más puestos. Se calcula al dibujar; no se guarda.
- **Aviso de CA-14:** se recuerda a quién se agregó y el aviso se deduce de si está oculto; desaparece solo al agregar el puesto.
- **Cambiar puestos o formato no mueve a nadie** de instrumento: se avisa "Sobran" y se cambia a mano.
- **Se reutiliza `InstrumentPicker`** (búsqueda, instrumento nuevo, principal con estrella).

## Riesgos
- Los borradores guardados antes no traen la lista completa de un músico agregado al vuelo: al continuarlos, solo conserva el instrumento del evento. Es simulado y se pierde al reiniciar.
- El selector múltiple dentro de una ventana, en celular: la lista puede quedar tapada por el teclado. Se prueba a 390 px; en un celular real queda pendiente.
- Cambiar la ficha rompe los scripts de prueba que escriben un instrumento en "Músico nuevo"; se actualizan.

## Revisión contra la constitution
- [x] Organización por módulo (`events` usa el componente que exporta `musicians`) · [x] Permisos (sin cambios) · [x] Dinero y fechas (el sueldo no cambia) · [x] Seguridad (`memory.md`: datos inventados) · [x] Sin dependencias nuevas
- **Choque a señalar:** el principio 2.1 dice que la app avisa y solo bloquea lo que dejaría datos inválidos. El cupo por puesto (spec 009, CA-31) sí bloquea. Decisión del 2026-12-29: el límite se queda como está (el admin decide subiendo el puesto) y no se cambia la constitution.

## Lo que necesitará del backend
- Varios instrumentos por ficha, con orden.
- Guardar en cada asignación el instrumento del puesto y validar el cupo en el servidor.
- Unir los instrumentos de "Mis datos" con la ficha de cada agrupación.
