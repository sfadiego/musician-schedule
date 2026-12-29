Componentes genéricos sobre shadcn/ui: no conocen eventos ni músicos (eso va en `features/`).

| Carpeta | Contenido |
|---|---|
| `forms/` | input, label, textarea, native-select, checkbox, field, input-group, combobox, text-field (propio: etiqueta, campo y error enlazados), checkbox-field (propio: casilla con etiqueta), editable-field (propio: valor calculado que se puede escribir a mano), segmented-radio (propio: una de pocas opciones en una fila), textarea-field (propio: como text-field, con ayuda), file-field (propio: botón para elegir un archivo, con ayuda y error), switch (propio: interruptor con etiqueta), creatable-select (propio: elegir uno con buscador o agregar lo escrito, con una opción fija al final), multi-select (propio: elegir varios de una lista con buscador; recibe `options`, `value` y `onChange`) |
| `actions/` | button, button-link (enlace con aspecto de botón; `ExternalButtonLink` para otro sitio), wrap-button (botón que envuelve una tarjeta o bloque), chip-button (ficha pequeña que se toca), copy-button (copia un texto y avisa) |
| `display/` | badge, separator, skeleton, progress-bar (propio: cuánto va de un total), month-calendar (cuadrícula del mes con `renderDay`), disclosure (bloque plegable), settings-section (sección de ajustes: título y, si se guarda sola, estado y "Reintentar"), load-failure (no cargó, con "Reintentar"), load-more-list (lista con botón "Cargar más"; recibe elementos ya dibujados y una función que pide el siguiente bloque; su estado está en `hooks/use-load-more.ts`) |
| `overlays/` | modal (propio: toda ventana se arma con ella; se le pasan título, contenido y botones), confirm-dialog (propio: pregunta antes de una acción), dialog (base de las dos), popover, sheet, tooltip |
| `navigation/` | sidebar, month-navigator (mes con anterior, "Hoy" y siguiente), link-toggle (alternar vistas con enlaces) |

`pnpm dlx shadcn@latest add <nombre>` (desde `apps/web`) deja el archivo suelto aquí: muévelo a su carpeta y actualiza sus imports.

El tema está en `app/globals.css`. Los enlaces con aspecto de botón y los botones que envuelven un bloque se escriben con `ButtonLink` y `WrapButton`, nunca con `buttonVariants` o clases a mano. Ajustes sobre shadcn: `button`, `input` y `native-select` son más altos (celular), `buttonVariants` ya resuelve los conflictos de clases (así un enlace con aspecto de botón conserva su borde),
`badge` tiene `success`, `warning` y `neutral`, el botón de quitar del `combobox` y la casilla `checkbox` tienen un área táctil de 44 px, sus opciones miden al menos 44 px, el botón de cerrar de `dialog` mide 44 px y dice "Cerrar", y `--input` (borde de los campos) es `#7a889d` para llegar a 3:1 de contraste.

`sidebar`: el panel móvil solo se dibuja abierto. Sin eso, en celular falla la hidratación. Revisarlo si se vuelve a generar con `shadcn add`.
