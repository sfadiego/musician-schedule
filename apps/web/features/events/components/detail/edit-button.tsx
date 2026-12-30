import { PencilIcon } from "lucide-react";
import { Button } from "@/components/ui/actions/button";

export function EditButton({ label, onClick }: { label: string; onClick: (button: HTMLElement) => void }) {
  return (
    <Button type="button" variant="ghost" onClick={(event) => onClick(event.currentTarget)} aria-label={`Editar ${label}`}>
      <PencilIcon />
      Editar
    </Button>
  );
}
