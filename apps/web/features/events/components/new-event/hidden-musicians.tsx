import type { Musician } from "@ensamble/shared";
import { Button } from "@/components/ui/actions/button";
import { Modal } from "@/components/ui/overlays/modal";

/** Cuántos no salen en la lista y, en una ventana informativa, quiénes son. */
export function HiddenMusicians({ musicians }: { musicians: Musician[] }) {
  const count = musicians.length;
  if (!count) return null;
  return (
    <div className="flex flex-wrap items-center gap-x-2 text-sm">
      <p className="text-muted-foreground">{count === 1 ? "1 músico oculto porque sus instrumentos no tienen puesto." : `${count} músicos ocultos porque sus instrumentos no tienen puesto.`}</p>
      <Modal
        title="Músicos ocultos"
        description="Sus instrumentos no tienen puesto en este evento."
        trigger={
          <Button type="button" variant="link" className="px-0">
            Ver quiénes son
          </Button>
        }
      >
        <ul className="flex flex-col divide-y">
          {musicians.map((musician) => (
            <li key={musician.id} className="py-2 text-sm">
              <p className="font-semibold wrap-anywhere">{musician.name}</p>
              <p className="text-muted-foreground">{musician.instruments.join(", ")}</p>
            </li>
          ))}
        </ul>
      </Modal>
    </div>
  );
}
