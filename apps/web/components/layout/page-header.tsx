type Props = { title: string; eyebrow?: string; actions?: React.ReactNode };

/** Título de página con sus acciones a la derecha (campana, botón principal). */
export function PageHeader({ title, eyebrow, actions }: Props) {
  return (
    <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && <p className="text-sm text-muted-foreground">{eyebrow}</p>}
        <h1 className="text-2xl font-extrabold md:text-3xl">{title}</h1>
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
