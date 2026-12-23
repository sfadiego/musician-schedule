# 008 — Ventana reutilizable · Tareas

**Estado:** terminada el 2026-12-23 · **Plan aprobado:** 2026-12-23

## Fase 1 — Las dos piezas
- [x] T001 `overlays/dialog.tsx`: altura máxima de la pantalla visible, en columna; poder desactivar "Cerrar". CA-3, CA-6. *Verificar:* typecheck. *Hecho el 2026-12-23.*
- [x] T002 `overlays/modal.tsx`: `trigger`, `title`, `description`, `footer`, `children`, `open`, `onOpenChange`, `pending`; cuerpo con desplazamiento sin recortar el foco; no se cierra si está ocupada; se cierra al ocultarse la pantalla. CA-1 a CA-8. *Verificar:* typecheck y lint. *Hecho el 2026-12-23.*
- [x] T003 `overlays/confirm-dialog.tsx` sobre `Modal`: `confirmLabel`, `pendingLabel`, `destructive`, `onConfirm` y mensaje si falla. CA-6, CA-7, CA-9. *Verificar:* typecheck y lint. *Hecho el 2026-12-23.*
- [x] T004 Cierre de fase: `pnpm test`, `typecheck`, `lint`, `build`; auditar con `best-practices-react.md`. *Hecho el 2026-12-23.*

## Fase 2 — Las tres ventanas
- [x] T005 `restore-messages-dialog.tsx` usa `ConfirmDialog`. CA-10. *Hecho el 2026-12-23.*
- [x] T006 `draft-dialog.tsx` usa `Modal`; no se puede cerrar mientras elimina. CA-6, CA-7, CA-10. *Hecho el 2026-12-23.*
- [x] T007 `no-band-notice.tsx` usa `Modal`; "Enviar solicitud" al pie, con "Enviando…". CA-2, CA-6, CA-10. *Hecho el 2026-12-23.*
- [x] T008 `components/ui/README.md`: las dos piezas y que las ventanas se arman con ellas. *Hecho el 2026-12-23.*
- [x] T009 Cierre de fase: `pnpm test`, `typecheck`, `lint`, `build`; auditar los componentes tocados. *Hecho el 2026-12-23.*

## Revisión final (`/sdd-revision-cel-computer 008`)
- [x] T010 390 × 667 y 1280 px: las tres ventanas, con contenido largo, fallos y tardanza forzados (temporales), teclado, foco, cambio de pantalla y 44 px. CA-1 a CA-11. *Hecho:* 2026-12-23. Ventanas reales a 390 × 667 y 1280 px: 114/114. Contenido largo, botón rojo, tardanza y fallo forzados con código temporal, ya retirado: 54/54.
- [x] T011 Regresión de las specs 001, 004 y 007. *Hecho:* 2026-12-23. Spec 007: 73/73, 74/74, 41/41, 4/4 y 76/78 (las 2 son una comprobación vieja). Specs 001 y 004: `reg` 96/99 (las mismas 3 de la prueba que en la spec 007; la ventana de unirse abre 4/4 aparte), `p4` 93/93, `p5` 44/44, Agenda 29/29 y 4/4, Inicio 24/24.

## Cierre
- [x] T012 Marcar CA, "Cómo probar a mano", `specs/README.md`, estado de la spec y `memory.md`. *Hecho el 2026-12-23.*

## Cómo probar a mano
Con `pnpm dev`. Las tres ventanas se cierran con la X, con Escape y tocando fuera.

1. **Restablecer mensajes:** en `/profile`, cambia un mensaje de WhatsApp y toca "Restablecer mensajes". "Cancelar" lo deja igual; "Restablecer" vuelve al original.
2. **Borrador:** en Agenda, toca "XV años". "Eliminar" pide confirmar; "Sí, eliminar" avisa que es simulado. "Continuar" lleva al alta y, al volver, la ventana está cerrada.
3. **Unirse:** en `/register`, regístrate como músico sin elegir agrupación. En "Unirme a una agrupación", busca, envía; al reabrir empieza en blanco.
4. **Cambio de pantalla:** abre una ventana, usa "atrás" y "adelante" del navegador: ya no está.

## Usarlas
`Modal` recibe `title`, `description`, `footer`, `trigger` y el contenido como `children`; `ConfirmDialog`, `confirmLabel`, `pendingLabel`, `destructive` y `onConfirm`.

## Notas
- CA-3, CA-6 y CA-9 no tienen hoy una ventana real que los ejercite (contenido largo, botón rojo): se prueban con cambios temporales que se quitan después.
