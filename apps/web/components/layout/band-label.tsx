/** Nombre de la agrupación activa, arriba del menú lateral. */
export function BandLabel({ name }: { name: string }) {
  return (
    <p className="border-b pb-3">
      <span className="block text-xs text-muted-foreground">Agrupación</span>
      <span className="block truncate text-sm font-bold">{name}</span>
    </p>
  );
}
