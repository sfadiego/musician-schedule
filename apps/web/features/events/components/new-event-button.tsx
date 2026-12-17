import Link from "next/link";
import { PlusIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/actions/button";

export function NewEventButton() {
  return (
    <Link href="/events/new" className={buttonVariants()}>
      <PlusIcon />
      Nuevo evento
    </Link>
  );
}
