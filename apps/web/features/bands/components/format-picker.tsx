import { bandFormat, type BandFormat } from "@ensamble/shared";
import { MultiSelect } from "@/components/ui/forms/multi-select";
import { formatLabels } from "../format-labels";

const options = bandFormat.options.map((value) => ({ value, label: formatLabels[value] }));

type Props = { value: BandFormat[]; onChange: (value: BandFormat[]) => void; error?: string };

export function FormatPicker({ value, onChange, error }: Props) {
  return (
    <MultiSelect
      label="Formatos"
      placeholder="Elige uno o varios"
      options={options}
      value={value}
      // En el orden del catálogo, no en el que se eligen
      onChange={(next) => onChange(bandFormat.options.filter((format) => next.includes(format)))}
      error={error}
    />
  );
}
