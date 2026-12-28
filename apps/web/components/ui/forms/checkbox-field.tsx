import { useId } from "react";
import { Checkbox } from "@/components/ui/forms/checkbox";
import { Field, FieldLabel } from "@/components/ui/forms/field";

type Props = { label: string; checked: boolean; onChange: (checked: boolean) => void; disabled?: boolean };

/** Casilla con su etiqueta; toda la fila (44 px) la marca. */
export function CheckboxField({ label, checked, onChange, disabled }: Props) {
  const id = useId();
  return (
    <Field orientation="horizontal" className="min-h-11 items-center">
      <Checkbox id={id} checked={checked} onCheckedChange={onChange} disabled={disabled} />
      <FieldLabel htmlFor={id} className="grow py-3">
        {label}
      </FieldLabel>
    </Field>
  );
}
