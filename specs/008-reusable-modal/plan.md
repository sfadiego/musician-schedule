# 008 — Ventana reutilizable · Plan

**Estado:** aprobado el 2026-12-23 · **Spec aprobada:** 2026-12-23

## Enfoque
Dos piezas genéricas sobre la ventana que ya existe (`overlays/dialog.tsx`), sin dependencias nuevas:

```tsx
<Modal trigger={<Button>Abrir</Button>} title="…" description="…" footer={<>…</>}>contenido</Modal>

<ConfirmDialog trigger={<Button>Borrar</Button>} title="…" description="…" confirmLabel="Sí, borrar" pendingLabel="Borrando…" destructive onConfirm={borrar} />
```

## Archivos
| Archivo | Cambio |
|---|---|
| `components/ui/overlays/modal.tsx` | Nuevo. Props: `trigger`, `title`, `description?`, `footer?`, `children?`, `open?`, `onOpenChange?`, `pending?` |
| `components/ui/overlays/confirm-dialog.tsx` | Nuevo, sobre `Modal`: `confirmLabel`, `pendingLabel?`, `destructive?`, `onConfirm` |
| `components/ui/overlays/dialog.tsx` | Altura máxima y columna (CA-3); poder desactivar "Cerrar" (CA-6) |
| `features/bands/components/restore-messages-dialog.tsx` | Usa `ConfirmDialog` |
| `features/events/components/draft-dialog.tsx` | Usa `Modal` (sus pasos cambian título y botones) |
| `features/bands/components/no-band-notice.tsx` | Usa `Modal`; "Enviar solicitud" pasa al pie y gana estado "Enviando…" |
| `components/ui/README.md` | Anota las dos piezas y que las ventanas se arman con ellas |

## Datos y contratos
Ninguno: no hay tipos de negocio, API ni datos nuevos.

## Decisiones
- **Contenido (CA-3):** el cuerpo es la única parte con desplazamiento; encabezado y pie quedan fijos. Altura máxima: la de la pantalla visible menos el margen. El teclado del celular no se descuenta (no lo hace esa medida); se comprueba cuando haya un formulario largo real.
- **Ocupado (CA-6):** con `pending`, `Modal` cancela cualquier cierre (Escape, fuera, "Cerrar") y desactiva "Cerrar". Los botones del pie los desactiva quien los pone.
- **Cambio de pantalla (CA-8):** las pantallas ocultas conservan su estado, así que `Modal` se cierra al ocultarse (patrón de la guía `preserving-ui-state` de Next.js) y avisa con `onOpenChange(false)`, para que cada quien limpie (CA-7).
- **Abierta o cerrada:** `Modal` lo lleva solo; `open` y `onOpenChange` son opcionales, para quien necesite saberlo.
- **`ConfirmDialog`:** si `onConfirm` falla, se queda abierta y muestra "No pudimos completar la acción. Inténtalo de nuevo."
- **Sin probar en componentes:** `apps/web` no tiene Vitest; se comprueba en el navegador.

## Riesgos
- El desplazamiento interno puede recortar el anillo de foco de los campos: se deja margen dentro del cuerpo.
- Las tres ventanas ya funcionan: la regresión de sus specs (001, 004 y 007) se vuelve a correr.

## Revisión contra la constitution
- [x] Organización por módulo (genéricas en `components/ui`, sin negocio) · [x] Permisos (no aplica) · [x] Dinero y fechas (no aplica) · [x] Seguridad (`memory.md`) · [x] Sin dependencias sin permiso
- **Choque menor:** "no se crean piezas sin uso" (decisión del 2026-12-16). Hoy ninguna ventana usa `destructive` ni `pendingLabel` de `ConfirmDialog`: restablecer no borra, y el borrador confirma dentro de su propia ventana. Los pide CA-9 y los usarán cancelar o borrar un evento (regla 2.3).

### Revisión con `best-practices-react.md`
| Punto | Resultado |
|---|---|
| Prop drilling | Ninguno: el contenido entra por `children` y `footer` |
| `useEffect` | Solo la limpieza para cerrar al ocultarse; no deriva datos |
| Estados redundantes | `Modal`: abierta. `ConfirmDialog`: abierta, ocupado y error |
| Componentes monolíticos | Dos piezas pequeñas; la red sigue en `api.ts` de cada módulo |
| Capas | Las genéricas no llaman a la red ni conocen el negocio |
| Tipado | Sin `any` ni `as` |

## Lo que necesitará del backend
Nada.
