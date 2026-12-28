import { CircleAlertIcon, CircleCheckIcon } from "lucide-react";
import { setupStep, type SetupStep } from "@ensamble/shared";
import { ButtonLink } from "@/components/ui/actions/button-link";
import { ProgressBar } from "@/components/ui/display/progress-bar";
import { cn } from "@/lib/utils";

const labels: Record<SetupStep, { pending: string; done: string }> = {
  [setupStep.enum.format]: { pending: "Elige el formato de la agrupación", done: "Formato de la agrupación elegido" },
  [setupStep.enum.pricing]: { pending: "Guarda el precio de cobro", done: "Precio de cobro guardado" },
  [setupStep.enum.rates]: { pending: "Registra el sueldo de cada músico", done: "Sueldo de cada músico registrado" },
  [setupStep.enum.regulars]: { pending: "Marca quién es de planta", done: "Músicos de planta marcados" },
};

/** Sin configuración no hay alta de eventos (reglas 2.6). */
export function MissingSetup({ steps }: { steps: SetupStep[] }) {
  const total = setupStep.options.length;
  const ready = total - steps.length;

  return (
    <section aria-labelledby="missing-setup" className="grid grid-cols-12 gap-3 rounded-2xl border bg-card p-4">
      <h2 id="missing-setup" className="col-span-12 text-lg font-bold">
        Antes de dar de alta un evento
      </h2>
      <div className="col-span-12 flex flex-col gap-1">
        <p className="text-sm font-semibold">
          {ready} de {total} pasos listos
        </p>
        <ProgressBar label="Configuración lista" value={ready} max={total} />
      </div>
      <ul className="col-span-12 grid grid-cols-12 gap-3">
        {setupStep.options.map((step) => {
          const done = !steps.includes(step);
          const Icon = done ? CircleCheckIcon : CircleAlertIcon;
          return (
            <li key={step} className={cn("col-span-12 flex items-center gap-2 rounded-lg p-3", done ? "bg-success-muted text-success" : "bg-muted")}>
              <Icon className={cn("size-4 shrink-0", !done && "text-warning")} aria-hidden="true" />
              {done ? labels[step].done : labels[step].pending}
            </li>
          );
        })}
      </ul>
      <div className="col-span-12 flex justify-end">
        <ButtonLink href="/profile" className="w-full md:w-auto">
          Ir a Perfil
        </ButtonLink>
      </div>
    </section>
  );
}
