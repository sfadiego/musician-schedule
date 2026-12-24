import { useId } from "react";
import { bandFormat, type BandFormat } from "@ensamble/shared";
import { Checkbox } from "@/components/ui/forms/checkbox";
import { Field, FieldError, FieldLabel } from "@/components/ui/forms/field";
import { formatLabels } from "../format-labels";

type Props = { value: BandFormat[]; onChange: (value: BandFormat[]) => void; error?: string };

export function FormatCheckboxes({ value, onChange, error }: Props) {
  const id = useId();

  function toggle(format: BandFormat, checked: boolean) {
    // En el orden del catálogo, no en el que se marcan
    onChange(bandFormat.options.filter((option) => (option === format ? checked : value.includes(option))));
  }

  return (
    <>
      <div role="group" aria-label="Formatos" className="grid grid-cols-2 gap-x-4">
        {bandFormat.options.map((format) => (
          <Field key={format} orientation="horizontal">
            <Checkbox id={`${id}-${format}`} checked={value.includes(format)} onCheckedChange={(checked) => toggle(format, checked)} aria-invalid={!!error} />
            <FieldLabel htmlFor={`${id}-${format}`} className="min-h-11 flex-1 items-center">
              {formatLabels[format]}
            </FieldLabel>
          </Field>
        ))}
      </div>
      <FieldError>{error}</FieldError>
    </>
  );
}
