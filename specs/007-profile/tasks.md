# 007 — Perfil · Tareas

**Estado:** terminada el 2026-12-23 · **Plan aprobado:** 2026-12-22

Una fase a la vez, con aprobación al terminar cada una. Las pruebas en navegador (T010, T015, T018, T022 y T023) se corren juntas al final, con `/sdd-revision-cel-computer` (decidido el 2026-12-23). Sin commit ni push. Capturas y scripts en `~/.cache/ensamble-qa/007/`. Antes de escribir código, leer `apps/web/AGENTS.md` y las guías de Next.js que apliquen.

## Fase 1 — Datos, cálculos y pruebas (sin cambios visibles)
- [x] T001 Instalar Vitest (dependencia de desarrollo) en `packages/shared` y agregar `pnpm test` en la raíz; actualizar los comandos y el stack en `CLAUDE.md`. Se verifica: `pnpm test` corre. *Hecho:* Vitest 5.1.2; `pnpm test` en la raíz. Al instalarlo quedó roto un enlace de `eslint-module-utils` y `pnpm lint` fallaba; se arregló con `pnpm install --frozen-lockfile`, sin cambiar versiones.
- [x] T002 `packages/shared/src/settings.ts`: esquemas de mis datos, identidad, formatos, cobro, cuota, mensajes, cotización y logotipo; variables de WhatsApp. Exportar desde `index.ts`; reutilizar la validación de nombre y teléfono de `auth.ts`. Cubre: CA-2, CA-6, CA-11, CA-15, CA-19, CA-21 a CA-23. Se verifica: `typecheck`. *Hecho:* `settings.ts`; en `auth.ts` se exportan `requiredText`, `personFields` e `instrumentList` para reutilizarlos.
- [x] T003 En el mismo módulo, funciones puras: pesos a centavos, hora extra sugerida (redondeada al peso) y "configuración completa"; pruebas en `settings.test.ts`, incluidos $10,000 entre 3 horas, medias horas, cuota 0 y por evento sin horas. Cubre: CA-13 a CA-16. Se verifica: `pnpm test`. *Hecho:* `pesosToCents`, `suggestedExtraHourCents`, `isSettingsComplete`; 14 pruebas pasan.
- [x] T004 `features/bands/mock.ts` y `api.ts`: configuración distinta por agrupación, leer y guardar por sección, con textos originales de WhatsApp y condiciones sugeridas; `isBandNameTaken` excluye la propia. Cubre: CA-8, CA-12, CA-23, CA-26. *Hecho:* una agrupación completa (`band-1`) y otra a medias (`band-2`); `saveBandSection` guarda solo una sección.
- [x] T005 `features/auth/mock.ts` y `api.ts`: leer y guardar mis datos, por rol. Cubre: CA-1, CA-8. Se verifica T004 y T005: `typecheck` y `lint`. *Hecho:* `getMyData` y `saveMyData` por rol; la espera simulada pasó a `lib/simulated-delay.ts`.

## Fase 2 — Guardado automático y Mis datos (ambos roles)
- [x] T006 `hooks/use-autosave.ts`: validar, esperar 600 ms (inmediato en casillas y selectores), guardar lo pendiente al salir, estados guardando, guardado, inválido y fallo con reintento; una respuesta vieja no pisa a una nueva. Sin `useEffect` para derivar datos. Cubre: CA-5 a CA-7. *Hecho:* `hooks/use-autosave.ts`, con `saveStatus` en `packages/shared` y `hooks/use-fresh-data.ts` para recargar en cada visita (Next oculta la página en vez de desmontarla).
- [x] T007 `components/ui/display/settings-section.tsx`: título, ancla y estado anunciado ("Guardado", error, "Reintentar"); anotarlo en `components/ui/README.md`. Cubre: CA-5 a CA-7, CA-25. *Hecho:* `settings-section.tsx` y, además, `load-failure.tsx`.
- [x] T008 `features/auth/components/my-data-section.tsx` con `TextField`, `InstrumentPicker` y, para el músico, `StateSelect`. Cubre: CA-1 a CA-3. *Hecho:* `my-data-section.tsx` (carga) y `my-data-form.tsx` (formulario). Ajustes en el selector compartido: Escape con la lista cerrada ya no borra lo elegido y el botón de quitar pasa de 42 a 44 px.
- [x] T009 `app/(app)/profile/page.tsx`: leer la sesión, título "Perfil" y Mis datos; carga y error de carga con reintento. Cubre: CA-4. *Hecho:* `profile/page.tsx`.
- [x] T010 Probar en navegador a 390 y 1280 px con ambos roles: guardar, datos inválidos, salir antes de los 600 ms y volver, fallo forzado (temporal, restaurado) y teclado. *Hecho:* 2026-12-23, 390 y 1280 px con ambos roles: 76 de 78; las 2 fallas son de una comprobación vieja (el administrador ya no ve solo "Mis datos"). Fallo forzado de guardado y de carga incluido en la corrida de fallos (54 de 54).

## Fase 3 — Agrupación, formatos, cobro y cuota (administrador)
- [x] T011 `features/bands/server/switch-band.ts`: acción para abrir otra agrupación sin salir de Perfil. `features/bands/components/band-list-section.tsx`: agrupaciones, formatos, marca de activa, "Abrir" y acceso a `/bands`; las secciones se reinician al cambiar. Cubre: CA-9, CA-10, CA-26. *Hecho:* acción `switchBand` y `band-list-section.tsx`; las secciones se reinician con `key` por agrupación.
- [x] T012 `formats-section.tsx` y `identity-section.tsx` (nombre con `BandNameField` y estado). Cubre: CA-11, CA-12. *Hecho:* `identity-section.tsx` y `formats-section.tsx`; `BandNameField` recibe `ownBandId`.
- [x] T013 `components/ui/forms/segmented-radio.tsx` y `pricing-section.tsx`: por hora o por evento, hora extra automática o escrita. Cubre: CA-13, CA-14. *Hecho:* `segmented-radio.tsx` y `pricing-section.tsx`; la conversión de los campos (`pricingFromDraft`) está en `packages/shared`, con pruebas.
- [x] T014 `fee-section.tsx`, aviso "Listo. Ya puedes dar de alta un evento" solo al completarse, y acceso a "Músicos y sueldos". Cubre: CA-15 a CA-17. *Hecho:* `fee-section.tsx`, `settings-ready-notice.tsx` y acceso a Músicos; lo guardado y el aviso viven en `hooks/use-band-editor.ts`. Sin probar en navegador.
- [x] T015 Probar: cada caso anterior, cambio de agrupación con un guardado pendiente (se guarda en la agrupación correcta) y regresión del registro (nombre repetido). *Hecho:* 73 de 73, con guardado pendiente al cambiar de agrupación; nombre repetido en el registro 4 de 4.

## Fase 4 — Mensajes de WhatsApp
- [x] T016 `messages-section.tsx` y `message-template-field.tsx`: dos plantillas, "Sin precios ni pagos", vista previa y variables en la posición del cursor. Cubre: CA-6, CA-18, CA-19. *Hecho:* `messages-section.tsx`, `message-template-field.tsx` y `hooks/use-message-templates.ts`; rellenar variables e insertar en el cursor están en `packages/shared`, con pruebas. Sin probar en navegador.
- [x] T017 "Restablecer mensajes" con ventana de confirmación. Cubre: CA-20. *Hecho:* `restore-messages-dialog.tsx`. Sin probar en navegador.
- [x] T018 Probar: insertar en medio del texto y con texto seleccionado, plantilla vacía, restablecer y cancelar, teclado. *Hecho:* 74 de 74 con los mensajes, el logotipo y la cotización (con el foco simulado: el Chrome sin ventana no dispara el evento de foco).

## Fase 5 — Logotipo, cotización y accesos rápidos
- [x] T019 `components/ui/forms/file-field.tsx` y `logo-section.tsx`: subir, ver completo, cambiar y quitar; rechazo por formato o peso. Cubre: CA-21, CA-22. *Hecho:* `file-field.tsx`, `logo-section.tsx` y `lib/read-image.ts`, que rechaza archivos que no son imagen aunque se llamen `.png`. Sin probar en navegador.
- [x] T020 `quote-section.tsx`: vigencia y condiciones con contador de 600. Cubre: CA-23. *Hecho:* `quote-section.tsx` y `textarea-field.tsx`. Sin probar en navegador.
- [x] T021 `section-shortcuts.tsx`: accesos rápidos en celular a cada sección; distribución en dos columnas en computadora. Cubre: CA-24, CA-25. *Hecho:* `section-shortcuts.tsx` (solo celular) y rejilla de dos columnas desde 1024 px, con los mensajes a todo lo ancho. Sin probar en navegador.
- [x] T022 Probar: PNG, JPG, otro formato, más de 2 MB, mismo archivo dos veces; accesos; 390 px sin desplazamiento horizontal y áreas de 44 px. *Hecho:* PNG, JPG, GIF, más de 2 MB, PNG falso y mismo archivo dos veces; disposición, accesos, áreas y teclado a 390, 768, 1024 y 1280 px: 41 de 41.

## Fase 6 — Verificación y cierre
- [x] T023 Recorrido completo de CA-1 a CA-26 con build de producción en un puerto aparte (detener solo ese proceso); regresión de registro, entrada y navegación; consola limpia. *Hecho:* CA-1 a CA-26 sobre build de producción (puerto 3947, ya detenido), consola y registro del servidor limpios. Regresión: `reg` 96/99, `p4` 93/93, `p5` 44/44, Agenda 29/29 y 4/4, Inicio 24/24. Las 3 de `reg` son de la prueba: la ventana de unirse abre 4/4 por separado y los "44 px" de `/profile` miden el dibujo, no el área que responde. **Se encontró y corrigió un fallo real:** el tabulador quedaba atrapado en los instrumentos (venía de la spec 001 y afectaba al registro).
- [x] T024 `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`. *Hecho:* 22 de 22 pruebas; `typecheck`, `lint` y `build` en 0.
- [x] T025 Revisión con `best-practices-react.md`: reportar hallazgos antes de cerrar. *Hecho:* sin `any`, `as`, `!`, `fetch` ni `useEffect` para derivar datos (el único limpia el guardado pendiente al salir). Un fallo corregido: faltaba el acceso rápido a "Agrupación" (CA-24). Notas: "Abrir" llama a una acción de servidor desde el componente, como las tarjetas de evento; `centsToText` no tiene prueba porque `apps/web` no tiene Vitest.
- [x] Revisión en celular y computadora con `/sdd-revision-cel-computer 007` (T010, T015, T018, T022 y T023). Va después de T025 y antes de T026. *Hecha el 2026-12-23.*
- [x] T026 Quitar **[Falta]** donde corresponda en `docs/reglas-de-negocio.md` (2.9, anotando que es simulado); actualizar `memory.md`, `specs/README.md` y el estado de la spec; marcar CA; escribir "Cómo probar a mano". *Hecho:* 2026-12-23. Las marcas **[Falta]** de 2.9 se conservan porque se refieren al prototipo; se anotó aparte que la app web ya lo tiene, simulado.

## Cómo probar a mano
Con `pnpm dev`, entra a `/profile`. Sin iniciar sesión eres administrador; para verlo como músico, sal y entra en `/login` con un correo y una contraseña cualesquiera, eligiendo "Músico". Recargar la página devuelve los datos de ejemplo.

1. **Mis datos:** cambia tu nombre y espera a ver "Guardado". Ve a Inicio y vuelve: sigue ahí. Deja el teléfono incompleto: avisa y no lo guarda.
2. **Músico:** solo ves "Mis datos", con estado; no puedes quedarte sin instrumentos.
3. **Cobro:** cambia a "Por evento" con 10000 y 3 horas: la hora extra vacía dice que se cobra $3,333.
4. **Otra agrupación:** abre "Los Norteños del Valle", elige un formato y escribe precio, horas y cuota: aparece "Listo. Ya puedes dar de alta un evento".
5. **Mensajes:** pon el cursor en medio de una plantilla y toca "Lugar". Luego "Restablecer mensajes": cancela una vez y confirma otra.
6. **Logotipo:** sube un PNG o JPG; después intenta con un GIF o un archivo de más de 2 MB: dice por qué y conserva el anterior.
7. **Celular (menos de 768 px):** los accesos de arriba llevan a cada sección. **Teclado:** con Tab se recorre toda la pantalla.

## Pendientes
- Con los datos de prueba no se puede ver en Perfil el aviso de nombre repetido (CA-12): ningún grupo ajeno tiene estado. Se comprueba en el registro, que usa la misma pieza.
- Con el servidor: comprobar en `switchBand` que la persona administra esa agrupación (hoy la sesión simulada solo ignora ids desconocidos).
- Las 16 fallas que dio una regresión de la fase 2 no se repitieron; no se sabe su causa.
- Pruebas de componentes: Vitest solo está en `packages/shared`; probar componentes pide más dependencias en `apps/web` (por decidir).
- Con el servidor: guardado real, permisos por agrupación, almacenamiento del logotipo y mostrar el nombre nuevo en toda la app.
