import { salaryCents, type EventMusician, type Musician } from "@ensamble/shared";
import { Badge } from "@/components/ui/display/badge";
import { SettingsSection } from "@/components/ui/display/settings-section";
import { formatMoney } from "@/lib/format";

type Props = {
  musicians: EventMusician[];
  /** Fichas de la agrupación: dicen quién no está registrado y a quién cubre cada suplente */
  catalog: Musician[];
  hours: number;
  /** Puestos sin cubrir, como "Trompeta (2)" */
  vacancies: string[];
  action?: React.ReactNode;
};

export function MusiciansSummary({ musicians, catalog, hours, vacancies, action }: Props) {
  const total = musicians.reduce((sum, { pay }) => sum + salaryCents(pay, hours), 0);
  const find = (id?: string) => catalog.find((item) => item.id === id);

  return (
    <SettingsSection id="musicos" title="Músicos" action={action}>
      {vacancies.length > 0 && <p className="rounded-xl bg-warning-muted p-3 text-sm font-semibold text-warning">Puestos sin cubrir: {vacancies.join(", ")}</p>}
      {musicians.length === 0 ? (
        <p className="text-sm text-muted-foreground">Todavía no hay músicos.</p>
      ) : (
        <ul className="flex flex-col divide-y">
          {musicians.map((musician) => {
            const covered = find(musician.covers);
            return (
              <li key={musician.id} className="flex items-start justify-between gap-3 py-2 text-sm">
                <div className="min-w-0">
                  <p className="font-semibold wrap-anywhere">{musician.name}</p>
                  <p className="flex flex-wrap items-center gap-1.5 text-muted-foreground">
                    {musician.instrument}
                    {covered && <Badge variant="outline">Cubre a {covered.name}</Badge>}
                    {find(musician.id)?.isRegistered === false && <Badge variant="warning">Sin registrar</Badge>}
                  </p>
                </div>
                <p className="shrink-0 tabular-nums">{formatMoney(salaryCents(musician.pay, hours))}</p>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-auto flex justify-between gap-3 border-t pt-3 font-bold">
        <span>
          Total músicos
          <span className="block text-sm font-normal text-muted-foreground">
            Total por {hours} {hours === 1 ? "hora" : "horas"} de evento
          </span>
        </span>
        <span className="tabular-nums">{formatMoney(total)}</span>
      </p>
    </SettingsSection>
  );
}
