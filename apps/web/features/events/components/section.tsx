import { useId } from "react";

type Props = { title: string; action?: React.ReactNode; children: React.ReactNode };

/** Sección con título y una acción a la derecha. */
export function Section({ title, action, children }: Props) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="mt-6 flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-3">
        <h2 id={id} className="text-lg font-bold">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}
