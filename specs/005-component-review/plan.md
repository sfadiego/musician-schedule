# 005 — Revisión de componentes · Plan

**Estado:** terminado el 2026-12-21 (aprobado el 2026-12-18) · **Spec aprobada:** 2026-12-18

## Enfoque
Refactor sin cambios visibles: se agregan piezas pequeñas, se sustituyen los usos a mano y se verifica que las pantallas queden iguales. Sin dependencias nuevas, sin datos ni rutas nuevas.

### Piezas nuevas
| Pieza | Dónde | Qué hace | Sustituye (CA) |
|---|---|---|---|
| `ButtonLink` y `ExternalButtonLink` | `components/ui/actions/button-link.tsx` | Enlace con aspecto de botón (el segundo, a otro sitio; se separaron en dos piezas para tipar sin `as`). Recibe `href`, `variant`, `size`, `className` y `children`; usa `Link` para rutas internas y `<a>` con `rel="noopener noreferrer"` cuando se le indica `external`. Se tipa como unión discriminada (`external: true` exige `href: string`), sin aserciones | CA-4: `invite/[token]`, `band-search`, `new-event-button`, `no-band-notice`, `draft-dialog`, `agenda-screen`, `month-navigator`, `not-found-screen`; `link-toggle` solo si encaja sin romper `aria-current` |
| `WrapButton` | `components/ui/actions/wrap-button.tsx` | `<button type="button">` que envuelve un bloque: ancho completo, texto a la izquierda, anillo de foco. Sin `forwardRef`: en React 19 `ref` viaja en `props` (`React.ComponentProps<"button">`), así sirve para `DialogTrigger render` | CA-5: `event-link`, `draft-dialog` |
| `TextButton` | `features/auth/components/text-link.tsx` (junto a `TextLink`, mismo `textLinkClass`) | Botón con aspecto de enlace | CA-6: `account-fields` |
| `DayLink` | `features/events/components/day-link.tsx` | Enlace de casilla del calendario con foco y hover (antes de crearlo se confirma que no repita lo que ya hace `ButtonLink`) | CA-7: `event-month-calendar` |

### Accesibilidad
- **CA-1:** el botón de quitar se dibuja dentro de `ComboboxChip` (no existe como pieza aparte). `ComboboxChip` suma el prop `removeLabel`, que se pone como `aria-label` del botón interno; `InstrumentPicker` pasa `removeLabel={`Quitar ${name}`}`. Un solo nivel, sin texto fijo en la pieza genérica.
- **CA-2:** no aplica. `InstrumentPicker` solo usa `ComboboxChips` y `ComboboxChipsInput`; `ComboboxClear` y `ComboboxTrigger` no se dibujan en ninguna pantalla y se dejan sin cambios.
- **CA-3:** `sidebar.tsx`: "Menú" y "Navegación principal".

### Piezas sin uso
- **CA-8:** se borra `components/ui/display/card.tsx` y se quita cualquier mención en `components/ui/README.md`.

### Cumplimiento de `best-practices-react.md`
Sin estado, sin `useEffect`, sin `any` ni `as`; los props se tipan con `ComponentProps` y `VariantProps`. Ninguna pieza nueva pasa datos más de un nivel.

## Fases
| Fase | Archivos |
|---|---|
| 1. Accesibilidad (CA-1 a CA-3) | `sidebar.tsx`, `combobox.tsx`, `instrument-picker.tsx` |
| 2. `ButtonLink` y sus usos (CA-4) | `actions/button-link.tsx` y los 8 archivos de la tabla |
| 3. `WrapButton`, `TextButton`, `DayLink` y borrar `card` (CA-5 a CA-8) | `actions/wrap-button.tsx`, `text-link.tsx`, `account-fields.tsx`, `event-link.tsx`, `draft-dialog.tsx`, `day-link.tsx`, `event-month-calendar.tsx`, `card.tsx`, `README.md` |
| 4. Verificación y cierre (CA-9 a CA-11) | `specs/005…/tasks.md`, `memory.md`, `components/ui/README.md` |

## Verificación
- Capturas a 390 y 1280 px **antes** de empezar (login, registro, invitación, Inicio, Agenda con calendario, lista y día, borrador) y **después**; se comparan.
- Árbol de accesibilidad del botón de quitar del chip.
- Regresión de las specs 001 a 004 con el arnés de `~/.cache/ensamble-qa/` y consola de `pnpm dev` sin avisos.
- `pnpm typecheck`, `pnpm lint` y `pnpm build`.

## Riesgos
- `DialogTrigger render={<WrapButton/>}` exige que la pieza reenvíe `props` (incluido `ref`); si no, el botón deja de abrir la ventana. Se prueba el borrador.
- `Link` con `buttonVariants` ya aplica estilos al hover; `ButtonLink` no debe cambiar el orden de clases (se compara con capturas).
- Sin Vitest: no hay pruebas automáticas de estas piezas; queda anotado.
