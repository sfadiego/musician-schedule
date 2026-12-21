# 005 — Revisión de componentes · Tareas

**Estado:** terminada el 2026-12-21 · **Plan aprobado:** 2026-12-18

Se trabaja una fase a la vez y se espera aprobación al terminar cada una. Sin commit ni push.

## Fase 0 — Línea base
- [x] T001 Capturas a 390 y 1280 px de login, registro, invitación, Inicio, Agenda (calendario, lista, día) y ventana de borrador, guardadas en `~/.cache/ensamble-qa/before/`. Anotar el árbol de accesibilidad del botón de quitar del chip. (CA-1, CA-9) *Hecho:* 21 capturas en `~/.cache/ensamble-qa/before/` con `shots.mjs`; el botón de quitar tenía `aria-label` nulo.

## Fase 1 — Accesibilidad (CA-1 y CA-3; CA-2 no aplica)
- [x] T002 `sidebar.tsx`: título "Menú" y descripción "Navegación principal". (CA-3)
- [x] T003 `combobox.tsx`: prop `removeLabel` en `ComboboxChip`, puesto como `aria-label` del botón de quitar. (CA-1)
- [x] T004 `instrument-picker.tsx`: pasar `removeLabel` "Quitar {nombre}". (CA-1)
- [x] T005 Comprobar en el navegador el botón de quitar y el menú en celular. *Verificado 2026-12-18:* el botón anuncia "Quitar Guitarra", quita el chip y la consola queda vacía. El menú lateral de celular no se puede abrir desde la interfaz (ninguna pantalla usa `SidebarTrigger`; en celular se usa la barra inferior), así que el cambio de texto se verificó leyendo el código (`sidebar.tsx:200-201`); `typecheck` y `lint` en 0.

## Fase 2 — ButtonLink (CA-4)
- [x] T006 Crear `components/ui/actions/button-link.tsx` (interno con `Link`, externo con `rel`; unión discriminada, sin `as`). *Hecho 2026-12-21:* se separó en `ButtonLink` (interno) y `ExternalButtonLink` (externo), en el mismo archivo. Una bandera `external` obligaba a quitarla con una variable sin uso (aviso de `lint`) o a un `as`; dos componentes tipan limpio.
- [x] T007 Sustituir en `invite/[token]/page.tsx`, `band-search.tsx`, `new-event-button.tsx`, `no-band-notice.tsx`, `draft-dialog.tsx`, `agenda-screen.tsx`, `month-navigator.tsx`, `not-found-screen.tsx`; evaluar `link-toggle.tsx` sin perder `aria-current`. *Hecho:* los 9 archivos usan `ButtonLink` (`link-toggle` incluido, `aria-current` se conserva).
- [x] T008 `grep` de `buttonVariants` fuera de `button.tsx` y `button-link.tsx`: debe quedar vacío. *Verificado:* vacío; `typecheck` y `lint` en 0. Capturas 390 y 1280 px: 18 de 21 idénticas byte a byte; las 3 distintas (`agenda-cal-d`, `agenda-dia-d`, `agenda-dia-m`) solo cambian por la fecha (hoy pasó del 18 al 21: círculo de "hoy" y botón "Nuevo evento" de un día ya pasado, que es regla del código).

## Fase 3 — Resto de piezas y `card` (CA-5 a CA-8)
- [x] T009 Crear `WrapButton` (sin `forwardRef`, `ref` por `props`) y usarlo en `event-link.tsx` y `draft-dialog.tsx`. Probar que el borrador abre su ventana. (CA-5) *Hecho 2026-12-21:* la ventana abre y "Continuar" es enlace a `/events/new?draft=`. El envío del formulario de otra agrupación (`type="submit"`) queda para la regresión de la Fase 4.
- [x] T010 Crear `TextButton` en `text-link.tsx` y usarlo en `account-fields.tsx`. (CA-6) *Hecho:* `textLinkClass` pasó a ser privado (solo lo usan `TextLink` y `TextButton`); en el navegador el botón aparece tras elegir Google y devuelve los campos de correo.
- [x] T011 Confirmar que `DayLink` no repite a `ButtonLink`; crear `day-link.tsx` y usarlo en las dos casillas de `event-month-calendar.tsx`. (CA-7) *Hecho:* `DayLink` no repite a `ButtonLink` (cubre la casilla, sin estilo de botón). 34 enlaces de casilla; día con eventos va a `?day=` y día vacío a `/events/new?date=`.
- [x] T012 Borrar `components/ui/display/card.tsx` y sus menciones en `components/ui/README.md`; documentar las piezas nuevas allí. (CA-8) *Hecho:* `card.tsx` borrado (ya no era importado por nadie) y quitado del README; `typecheck` y `lint` en 0. Capturas: 21 de 21 idénticas a las de la Fase 2; consola vacía.

## Fase 4 — Verificación y cierre (CA-9 a CA-11)
- [x] T013 Capturas "después" y comparación con T001; sin diferencias visibles. (CA-9) *Hecho 2026-12-21:* 21 de 21 capturas idénticas entre la Fase 2 y la 3; frente a las "antes" solo cambia la fecha de "hoy" (18 → 21) en 3 capturas de la Agenda.
- [x] T014 Regresión de las specs 001 a 004 con el arnés y consola de `pnpm dev` sin avisos. (CA-9, CA-11) *Hecho (build de producción en el puerto 3947, ya detenido):* `reg.mjs` 97/99 (las 2 de "ventana de unirse" son las conocidas; `nb.mjs` abre 4/4), `p5.mjs` 44/44, `p4.mjs` 86/88. Las 2 fallas de `p4` ("defecto trae tarjetas": exige 8 o más y hoy, 21, quedan menos eventos próximos que el 18, el mock toma el 17 como referencia) dependen de la fecha, no del código. Consola vacía; 0 errores `⨯` en el log del servidor.
- [x] T015 Auditoría de búsqueda: sin `any`, `as`, `useEffect` ni HTML en crudo nuevo. (CA-10) *Hecho:* sin `any`, `as`, `useEffect`, `useState` ni `forwardRef` en las 4 piezas nuevas; ningún `buttonVariants` ni `w-full text-left` ni casilla armados a mano fuera de sus piezas.
- [x] T016 `pnpm typecheck`, `pnpm lint`, `pnpm build`. *Hecho:* los tres en 0, sin avisos.
- [x] T017 Revisión con `best-practices-react.md` del código escrito (regla permanente, ver memoria): reportar hallazgos antes de cerrar. (CA-10) *Hecho:* sin hallazgos en lo escrito (las piezas son hojas sin estado, efectos ni red; los `as React.CSSProperties` de `sidebar.tsx` son de shadcn y ya estaban).
- [x] T018 Actualizar `memory.md` (secciones 4 y 6), `specs/README.md`, marcar CA y anotar "Cómo probar a mano" y pendientes (Vitest).

## Cómo probar a mano
1. Registro como músico: elegir un instrumento y, con un lector de pantalla o el inspector, comprobar que el botón de la X dice "Quitar {instrumento}".
2. Registro: elegir "Continuar con Google" y tocar "Usar correo y contraseña"; deben volver los campos.
3. Agenda en lista, tocar un borrador: abre la ventana; "Continuar" lleva a `/events/new?draft=…`.
4. Agenda en calendario: tocar un día con eventos (lleva a `?day=`) y un día vacío futuro (lleva a nuevo evento).
5. Invitación y "No encontramos esta página": los botones se ven y funcionan como antes.

## Pendientes
- Vitest (sin instalar): probar `ButtonLink`, `WrapButton`, `TextButton` y `DayLink` cuando exista.
- El menú lateral de celular (`Sheet` del `sidebar`) no se puede abrir desde la interfaz: ninguna pantalla usa `SidebarTrigger`. Decidir si se quita o se usa.
- Las piezas de shadcn sin uso (`sidebar`, `combobox`, `field`, `sheet`, `dialog`, `popover`, `input-group`) se conservan a propósito.
- Los scripts `p4.mjs` y `reg.mjs` dependen de la fecha del día; conviene fijarla en el arnés.
