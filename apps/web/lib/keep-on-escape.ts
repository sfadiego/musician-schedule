type ChangeDetails = { reason: string; cancel: () => void; allowPropagation: () => void };

/**
 * Para los buscadores (`Combobox`): con la lista cerrada, Escape borraría lo elegido. Devuelve `true` si el cambio
 * era ese; ya queda cancelado y la tecla sigue hacia la ventana.
 */
export function keptOnEscape({ reason, cancel, allowPropagation }: ChangeDetails) {
  if (reason !== "escape-key") return false;
  cancel();
  allowPropagation();
  return true;
}
