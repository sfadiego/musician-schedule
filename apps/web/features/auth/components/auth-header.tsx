/** Título de las pantallas de entrada, con subtítulo opcional. */
export function AuthHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-6 flex flex-col gap-2 text-center">
      <h1 className="text-3xl font-extrabold text-balance">{title}</h1>
      {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
    </header>
  );
}
