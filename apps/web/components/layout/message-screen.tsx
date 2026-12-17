type Props = {
  title: string;
  description: string;
  /** `h1` cuando es toda la pantalla; `h2` si la pantalla ya tiene título */
  heading: "h1" | "h2";
  /** `status` hace que el lector de pantalla anuncie el mensaje al aparecer */
  role?: "status";
  children: React.ReactNode;
};

/** Mensaje centrado con sus acciones (error, no encontrada, sin agrupación, solicitud enviada). */
export function MessageScreen({ title, description, heading: Heading, role, children }: Props) {
  return (
    <section role={role} className="mx-auto flex max-w-xs flex-col items-center gap-4 py-12 text-center">
      <Heading className="text-xl font-semibold text-balance">{title}</Heading>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className="flex w-full flex-col gap-2">{children}</div>
    </section>
  );
}
