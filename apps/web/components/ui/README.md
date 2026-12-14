Componentes genéricos sobre shadcn/ui: no conocen eventos ni músicos (eso va en `features/`).

| Carpeta | Contenido |
|---|---|
| `forms/` | input, label, textarea, native-select, checkbox |
| `actions/` | button |
| `display/` | card, badge, separator, skeleton |
| `overlays/` | dialog, popover, sheet, tooltip |
| `navigation/` | sidebar |

`pnpm dlx shadcn@latest add <nombre>` (desde `apps/web`) deja el archivo suelto aquí: muévelo a su carpeta y actualiza sus imports.

El tema está en `app/globals.css`. Ajustes sobre shadcn: `button`, `input` y `native-select` son más altos (celular),
y `badge` tiene `success`, `warning` y `neutral`.
