import Link from "next/link";
import { PlusIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/actions/button";

/** Lleva al alta de evento. Con `date` (AAAA-MM-DD) la fecha ya va puesta. */
export function NewEventButton({ date }: { date?: string }) {
  return (
    <Link href={date ? `/events/new?date=${date}` : "/events/new"} className={buttonVariants()}>
      <PlusIcon />
      Nuevo evento
    </Link>
  );
}
