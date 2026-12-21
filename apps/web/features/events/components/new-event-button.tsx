import { PlusIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/actions/button-link";

/** Lleva al alta de evento. Con `date` (AAAA-MM-DD) la fecha ya va puesta. */
export function NewEventButton({ date }: { date?: string }) {
  return (
    <ButtonLink href={date ? `/events/new?date=${date}` : "/events/new"}>
      <PlusIcon />
      Nuevo evento
    </ButtonLink>
  );
}
